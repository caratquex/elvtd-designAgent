#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { parseCliArgs } from './lib/scan.mjs';

const DEFAULT_BROWSER_CANDIDATES =
  process.platform === 'win32'
    ? [
        'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
        'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
        'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      ]
    : process.platform === 'darwin'
    ? [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      ]
    : [
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
        '/usr/bin/microsoft-edge',
      ];

/**
 * Finds an installed Chromium-based browser executable.
 */
export function findBrowserExecutable(explicitPath = null) {
  if (explicitPath) {
    if (fs.existsSync(explicitPath)) return explicitPath;
    throw new Error(`Specified browser not found: ${explicitPath}`);
  }
  for (const candidate of DEFAULT_BROWSER_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error(
    `No Chromium-based browser found. Pass --browser <path>. Checked:\n${DEFAULT_BROWSER_CANDIDATES.join('\n')}`
  );
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.eventListeners = new Map();
  }

  async connect(timeoutMs = 10000) {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('CDP WebSocket connect timeout')), timeoutMs);
      this.ws.addEventListener('open', () => {
        clearTimeout(timer);
        resolve();
      });
      this.ws.addEventListener('error', (err) => {
        clearTimeout(timer);
        reject(new Error(`CDP WebSocket error: ${err?.message || 'connection failed'}`));
      });
    });

    this.ws.addEventListener('message', (evt) => {
      let msg;
      try {
        msg = JSON.parse(typeof evt.data === 'string' ? evt.data : String(evt.data));
      } catch {
        return;
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject, timer } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        clearTimeout(timer);
        if (msg.error) {
          reject(new Error(`CDP error (${msg.error.code}): ${msg.error.message}`));
        } else {
          resolve(msg.result);
        }
        return;
      }
      if (msg.method && this.eventListeners.has(msg.method)) {
        const listeners = [...this.eventListeners.get(msg.method)];
        for (const fn of listeners) fn(msg.params);
      }
    });
  }

  send(method, params = {}, timeoutMs = 30000) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP command timed out: ${method}`));
      }, timeoutMs);
      this.pending.set(id, { resolve, reject, timer });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  waitForEvent(method, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        off();
        reject(new Error(`Timed out waiting for CDP event: ${method}`));
      }, timeoutMs);
      const handler = (params) => {
        clearTimeout(timer);
        off();
        resolve(params);
      };
      const off = () => {
        const set = this.eventListeners.get(method);
        if (set) set.delete(handler);
      };
      if (!this.eventListeners.has(method)) {
        this.eventListeners.set(method, new Set());
      }
      this.eventListeners.get(method).add(handler);
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      // ignore
    }
  }
}

async function launchHeadlessBrowser(browserPath) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'elvtd-cdp-'));
  const args = [
    '--headless=new',
    '--remote-debugging-port=0',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-background-networking',
    '--hide-scrollbars',
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ];

  const proc = spawn(browserPath, args, {
    stdio: ['ignore', 'ignore', 'pipe'],
    windowsHide: true,
  });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderrBuf = '';
    const timer = setTimeout(() => {
      reject(new Error(`Browser failed to emit DevTools endpoint within 15s.\nStderr:\n${stderrBuf}`));
    }, 15000);

    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString('utf8');
      const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1].trim());
      }
    });

    proc.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Browser exited early with code ${code}.\nStderr:\n${stderrBuf}`));
    });
  });

  const parsed = new URL(wsUrl);
  const baseHttp = `http://127.0.0.1:${parsed.port}`;

  // Wait briefly for a page target to appear
  let pageWsUrl = null;
  for (let attempt = 0; attempt < 20; attempt++) {
    const res = await fetch(`${baseHttp}/json/list`);
    const targets = await res.json();
    const pageTarget = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
    if (pageTarget) {
      pageWsUrl = pageTarget.webSocketDebuggerUrl;
      break;
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  if (!pageWsUrl) {
    throw new Error('Could not acquire CDP page target WebSocket URL.');
  }

  return { proc, userDataDir, pageWsUrl };
}

async function cleanupBrowser(proc, userDataDir) {
  if (proc && !proc.killed) {
    try {
      proc.kill('SIGKILL');
    } catch {
      try {
        proc.kill();
      } catch {
        // ignore
      }
    }
  }
  await new Promise((r) => setTimeout(r, 250));
  for (let i = 0; i < 3; i++) {
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
}

function appendCleanQuery(rawUrl, keepDevbar) {
  if (keepDevbar) return rawUrl;
  const u = new URL(rawUrl);
  if (!u.searchParams.has('clean')) {
    u.searchParams.set('clean', '1');
  }
  return u.toString();
}

/**
 * In-browser canvas processor: converts base64 color PNG -> grayscale PNG, side-by-side comparison PNG,
 * and computes overall + per-section perceptual luminance percentiles & dynamic range.
 */
function browserAnalyzePngScript(colorBase64, sections, minRange) {
  return `(async () => {
    const minRange = ${JSON.stringify(minRange)};
    const sections = ${JSON.stringify(sections)};
    const img = new Image();
    img.src = 'data:image/png;base64,' + ${JSON.stringify(colorBase64)};
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = () => reject(new Error('Failed to decode screenshot PNG in canvas'));
    });

    const w = img.width;
    const h = img.height;

    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = w;
    srcCanvas.height = h;
    const sctx = srcCanvas.getContext('2d', { willReadFrequently: true });
    sctx.drawImage(img, 0, 0);
    const imgData = sctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    const grayCanvas = document.createElement('canvas');
    grayCanvas.width = w;
    grayCanvas.height = h;
    const gctx = grayCanvas.getContext('2d');
    const grayData = gctx.createImageData(w, h);
    const gd = grayData.data;

    const toLinear = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    const toSrgb = (c) => (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);

    // Sample row luminance histograms (256-bin quantized for fast exact percentiles)
    const rowHists = new Array(h);
    const globalHist = new Uint32Array(256);

    for (let y = 0; y < h; y++) {
      const rh = new Uint32Array(256);
      rowHists[y] = rh;
      const rowOffset = y * w * 4;
      for (let x = 0; x < w; x++) {
        const idx = rowOffset + x * 4;
        const r = data[idx] / 255;
        const g = data[idx + 1] / 255;
        const b = data[idx + 2] / 255;
        const yLin = 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
        const ySrgb = Math.max(0, Math.min(1, toSrgb(yLin)));
        const byteVal = Math.round(ySrgb * 255);

        gd[idx] = byteVal;
        gd[idx + 1] = byteVal;
        gd[idx + 2] = byteVal;
        gd[idx + 3] = data[idx + 3];

        rh[byteVal]++;
        globalHist[byteVal]++;
      }
    }

    gctx.putImageData(grayData, 0, 0);

    function computeStats(hist, totalPixels) {
      if (totalPixels === 0) {
        return { p5: 0, p50: 0, p95: 0, dynamicRange: 0, mean: 0, stdDev: 0, flatWarning: true };
      }
      const p5Target = totalPixels * 0.05;
      const p50Target = totalPixels * 0.50;
      const p95Target = totalPixels * 0.95;

      let cum = 0;
      let p5 = 0, p50 = 0, p95 = 0;
      let p5Set = false, p50Set = false, p95Set = false;
      let sum = 0;

      for (let bin = 0; bin < 256; bin++) {
        const count = hist[bin];
        if (count === 0) continue;
        sum += (bin / 255) * count;
        cum += count;
        if (!p5Set && cum >= p5Target) { p5 = bin / 255; p5Set = true; }
        if (!p50Set && cum >= p50Target) { p50 = bin / 255; p50Set = true; }
        if (!p95Set && cum >= p95Target) { p95 = bin / 255; p95Set = true; }
      }

      const mean = sum / totalPixels;
      let varSum = 0;
      for (let bin = 0; bin < 256; bin++) {
        const count = hist[bin];
        if (count === 0) continue;
        const diff = bin / 255 - mean;
        varSum += diff * diff * count;
      }
      const stdDev = Math.sqrt(varSum / totalPixels);
      const dynamicRange = Math.max(0, p95 - p5);

      return {
        p5: Number(p5.toFixed(3)),
        p50: Number(p50.toFixed(3)),
        p95: Number(p95.toFixed(3)),
        dynamicRange: Number(dynamicRange.toFixed(3)),
        mean: Number(mean.toFixed(3)),
        stdDev: Number(stdDev.toFixed(3)),
        flatWarning: dynamicRange < minRange,
      };
    }

    const overall = computeStats(globalHist, w * h);
    const sectionStats = sections.map((sec) => {
      const yStart = Math.max(0, Math.floor(sec.top));
      const yEnd = Math.min(h, Math.ceil(sec.top + sec.height));
      const hist = new Uint32Array(256);
      let count = 0;
      for (let y = yStart; y < yEnd; y++) {
        const rh = rowHists[y];
        for (let bin = 0; bin < 256; bin++) {
          hist[bin] += rh[bin];
        }
        count += w;
      }
      return {
        ...sec,
        ...computeStats(hist, count),
      };
    });

    // Side-by-side comparison sheet: COLOR | GRAYSCALE
    const gap = 24;
    const headerH = 44;
    const cmpCanvas = document.createElement('canvas');
    cmpCanvas.width = w * 2 + gap;
    cmpCanvas.height = h + headerH;
    const cctx = cmpCanvas.getContext('2d');
    cctx.fillStyle = '#0f172a';
    cctx.fillRect(0, 0, cmpCanvas.width, cmpCanvas.height);

    cctx.fillStyle = '#f8fafc';
    cctx.font = 'bold 16px system-ui, sans-serif';
    cctx.fillText('COLOR', 16, 28);
    cctx.fillText('GRAYSCALE (VALUE CHECK)  |  p5=' + overall.p5 + '  p95=' + overall.p95 + '  range=' + overall.dynamicRange, w + gap + 16, 28);

    cctx.drawImage(srcCanvas, 0, headerH);
    cctx.drawImage(grayCanvas, w + gap, headerH);

    const grayBase64 = grayCanvas.toDataURL('image/png').split(',')[1];
    const compareBase64 = cmpCanvas.toDataURL('image/png').split(',')[1];

    return {
      width: w,
      height: h,
      overall,
      sections: sectionStats,
      grayBase64,
      compareBase64,
    };
  })()`;
}

/**
 * Runs headless Edge/Chrome CDP grayscale value audit on a live HTTP URL.
 */
export async function runGrayscaleAudit({
  url,
  outDir,
  name = 'audit',
  viewport = 'desktop',
  browser = null,
  minRange = 0.22,
  keepDevbar = false,
}) {
  const browserPath = findBrowserExecutable(browser);
  const absOut = path.resolve(outDir);
  fs.mkdirSync(absOut, { recursive: true });

  const viewports =
    viewport === 'both'
      ? [
          { key: 'desktop', width: 1440, height: 900, mobile: false },
          { key: 'mobile', width: 390, height: 844, mobile: true },
        ]
      : viewport === 'mobile'
      ? [{ key: 'mobile', width: 390, height: 844, mobile: true }]
      : [{ key: 'desktop', width: 1440, height: 900, mobile: false }];

  const targetUrl = appendCleanQuery(url, keepDevbar);
  const { proc, userDataDir, pageWsUrl } = await launchHeadlessBrowser(browserPath);
  const cdp = new CdpClient(pageWsUrl);

  const results = {};

  try {
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    for (const vp of viewports) {
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.mobile,
      });

      const loadPromise = cdp.waitForEvent('Page.loadEventFired', 20000).catch(() => null);
      await cdp.send('Page.navigate', { url: targetUrl });
      await loadPromise;

      // Wait for fonts & layout settle
      await cdp.send('Runtime.evaluate', {
        expression: `(async () => {
          if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
          }
          await new Promise(r => setTimeout(r, 250));
        })()`,
        awaitPromise: true,
      });

      const metricsEval = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          const scrollH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, ${vp.height});
          const captureH = Math.min(scrollH, 10000);
          const els = Array.from(document.querySelectorAll('section, [data-rhythm]'));
          const sections = els.map((el, idx) => {
            const rect = el.getBoundingClientRect();
            const top = rect.top + window.scrollY;
            return {
              index: idx,
              id: el.id || null,
              rhythm: el.getAttribute('data-rhythm') || null,
              layout: el.getAttribute('data-layout') || null,
              top: Math.max(0, Math.round(top)),
              height: Math.max(0, Math.round(rect.height)),
            };
          }).filter(s => s.height > 0 && s.top < captureH);
          return { captureHeight: captureH, fullHeight: scrollH, sections };
        })()`,
        returnByValue: true,
      });

      const { captureHeight, fullHeight, sections } = metricsEval.result.value;

      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: true,
        clip: {
          x: 0,
          y: 0,
          width: vp.width,
          height: captureHeight,
          scale: 1,
        },
      });

      const colorBuffer = Buffer.from(shot.data, 'base64');

      // Reset to about:blank so target page CSP cannot block data-URI canvas processing
      const blankLoad = cdp.waitForEvent('Page.loadEventFired', 5000).catch(() => null);
      await cdp.send('Page.navigate', { url: 'about:blank' });
      await blankLoad;

      const analyzed = await cdp.send(
        'Runtime.evaluate',
        {
          expression: browserAnalyzePngScript(shot.data, sections, minRange),
          awaitPromise: true,
          returnByValue: true,
        },
        60000
      );

      const { width, height, overall, sections: sectionStats, grayBase64, compareBase64 } =
        analyzed.result.value;

      const colorPath = path.join(absOut, `${name}-${vp.key}-color.png`);
      const grayPath = path.join(absOut, `${name}-${vp.key}-grayscale.png`);
      const comparePath = path.join(absOut, `${name}-${vp.key}-compare.png`);

      fs.writeFileSync(colorPath, colorBuffer);
      fs.writeFileSync(grayPath, Buffer.from(grayBase64, 'base64'));
      fs.writeFileSync(comparePath, Buffer.from(compareBase64, 'base64'));

      results[vp.key] = {
        viewport: vp,
        dimensions: { width, height, fullHeight },
        overall,
        sections: sectionStats,
        files: {
          color: colorPath,
          grayscale: grayPath,
          compare: comparePath,
        },
      };
    }
  } finally {
    cdp.close();
    await cleanupBrowser(proc, userDataDir);
  }

  const flatSections = [];
  let hasFlatOverall = false;
  for (const [vpKey, vpData] of Object.entries(results)) {
    if (vpData.overall.flatWarning) hasFlatOverall = true;
    for (const sec of vpData.sections) {
      if (sec.flatWarning) {
        flatSections.push({ viewport: vpKey, ...sec });
      }
    }
  }

  const auditReport = {
    url: targetUrl,
    name,
    minRange,
    passed: !hasFlatOverall && flatSections.length === 0,
    hasFlatOverall,
    flatSections,
    viewports: results,
  };

  const jsonPath = path.join(absOut, `${name}-audit.json`);
  fs.writeFileSync(jsonPath, JSON.stringify(auditReport, null, 2));
  auditReport.auditJsonPath = jsonPath;

  return auditReport;
}

function isCliEntry() {
  if (!process.argv[1]) return false;
  return pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
}

if (isCliEntry()) {
  const { flags } = parseCliArgs(process.argv.slice(2));
  if (!flags.url || !flags.out) {
    console.error('Usage: node grayscale-audit.mjs --url <http-url> --out <output-dir> [--name <slug>] [--viewport desktop|mobile|both] [--browser <path>] [--min-range 0.22]');
    process.exit(2);
  }

  const report = await runGrayscaleAudit({
    url: String(flags.url),
    outDir: String(flags.out),
    name: typeof flags.name === 'string' ? flags.name : 'audit',
    viewport: typeof flags.viewport === 'string' ? flags.viewport : 'desktop',
    browser: typeof flags.browser === 'string' ? flags.browser : null,
    minRange: flags['min-range'] ? Number(flags['min-range']) : 0.22,
    keepDevbar: Boolean(flags['keep-devbar']),
  });

  if (flags.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`[grayscale-audit] ${report.passed ? 'PASS' : 'WARN (Flat tonal range detected)'}`);
    for (const [vpKey, vp] of Object.entries(report.viewports)) {
      console.log(`  [${vpKey}] overall p5=${vp.overall.p5} p50=${vp.overall.p50} p95=${vp.overall.p95} range=${vp.overall.dynamicRange} -> ${vp.files.compare}`);
      for (const s of vp.sections) {
        const tag = s.flatWarning ? 'FLAT!' : 'OK';
        console.log(`    section #${s.index} (${s.id || s.rhythm || 'unnamed'}): range=${s.dynamicRange} [${tag}]`);
      }
    }
    console.log(`  Report JSON: ${report.auditJsonPath}`);
  }
}
