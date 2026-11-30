import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';

import { runGrayscaleAudit } from '../skills/elvtd-design-agent/scripts/grayscale-audit.mjs';

test('grayscale-audit captures Color + Grayscale PNGs and flags flat-value sections via headless CDP', async () => {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'elvtd-cdp-test-'));

  const html = `<!doctype html>
  <html>
    <head>
      <style>
        body { margin: 0; font-family: system-ui, sans-serif; }
        #rich {
          height: 360px;
          padding: 32px;
          background: linear-gradient(135deg, #090d16 0%, #f8fafc 100%);
          color: #111827;
        }
        #flat {
          height: 360px;
          padding: 32px;
          /* Blue (#3b82f6) to Pink (#ec4899) sits at virtually identical gray brightness */
          background: linear-gradient(90deg, #4f7df3 0%, #db5ba5 100%);
          color: #4f7df3;
        }
      </style>
    </head>
    <body>
      <section id="rich" data-rhythm="opening" data-layout="centered">
        <h1>High Contrast Value Hierarchy</h1>
      </section>
      <section id="flat" data-rhythm="focal" data-layout="split-screen">
        <span>Flat Value Section</span>
      </section>
    </body>
  </html>`;

  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const report = await runGrayscaleAudit({
      url: `http://127.0.0.1:${port}/`,
      outDir,
      name: 'demo',
      viewport: 'desktop',
      minRange: 0.22,
    });

    const desktop = report.viewports.desktop;
    assert.ok(desktop, 'desktop viewport report present');

    for (const filePath of [desktop.files.color, desktop.files.grayscale, desktop.files.compare]) {
      assert.equal(fs.existsSync(filePath), true, `Missing output PNG: ${filePath}`);
      const header = fs.readFileSync(filePath).subarray(0, 4);
      // PNG magic bytes: 89 50 4E 47
      assert.deepEqual([...header], [0x89, 0x50, 0x4e, 0x47], `Invalid PNG header in ${filePath}`);
    }

    assert.equal(fs.existsSync(report.auditJsonPath), true);
    assert.equal(desktop.sections.length, 2);

    const richSec = desktop.sections.find((s) => s.id === 'rich');
    const flatSec = desktop.sections.find((s) => s.id === 'flat');
    assert.ok(richSec && flatSec);
    assert.equal(richSec.flatWarning, false, `Expected rich section to pass, got range=${richSec.dynamicRange}`);
    assert.equal(flatSec.flatWarning, true, `Expected flat section to warn, got range=${flatSec.dynamicRange}`);
    assert.equal(report.passed, false);
  } finally {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(outDir, { recursive: true, force: true });
  }
});
