#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  collectSourceFiles,
  lineAtOffset,
  stripCommentsPreserveLines,
  parseCliArgs,
  relPath,
} from './lib/scan.mjs';
import { parseDesignMd } from './lib/design-md.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FONTS_DATA = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../data/fonts.json'), 'utf8')
);

const SYSTEM_FONTS = new Set([
  'sans-serif',
  'serif',
  'monospace',
  'system-ui',
  '-apple-system',
  'blinkmacsystemfont',
  'segoe ui',
  'roboto',
  'helvetica',
  'helvetica neue',
  'arial',
  'ui-sans-serif',
  'ui-serif',
  'ui-monospace',
  'inherit',
  'initial',
  'unset',
  'var',
]);

function normalizeFontName(raw) {
  return raw
    .replace(/['"`]/g, '')
    .replace(/\+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function expandWeightSpec(spec) {
  const weights = new Set();
  if (!spec) return weights;

  // Handle variable range like 300..800 or 100 900
  const rangeMatch = spec.match(/\b([1-9]00)\s*(?:\.\.|-|\s)\s*([1-9]00)\b/);
  if (rangeMatch) {
    const start = Number(rangeMatch[1]);
    const end = Number(rangeMatch[2]);
    for (let w = start; w <= end; w += 100) {
      weights.add(w);
    }
    return weights;
  }

  // Handle Google Fonts multi-axis tuples like 0,400;0,500;0,600;0,700 or 400;500;600;700
  const tokens = spec.split(/[;,\s]+/);
  for (const tok of tokens) {
    const wMatch = tok.match(/\b([1-9]00)\b/);
    if (wMatch) weights.add(Number(wMatch[1]));
  }
  return weights;
}

function addFontWeight(fontMap, name, weightsSet) {
  const clean = normalizeFontName(name);
  if (!clean) return;
  const lower = clean.toLowerCase();
  if (SYSTEM_FONTS.has(lower) || lower.startsWith('var(')) return;

  if (!fontMap.has(lower)) {
    fontMap.set(lower, { family: clean, weights: new Set(), sources: [] });
  }
  const entry = fontMap.get(lower);
  for (const w of weightsSet) entry.weights.add(w);
}

/**
 * Runs deterministic typography audit on targetDir.
 */
export function runTypographyCheck(targetDir, options = {}) {
  const absTarget = path.resolve(targetDir);
  const designMd = parseDesignMd(absTarget, options.designMdPath || null);
  const files = collectSourceFiles(absTarget);

  const bannedMap = new Map(
    FONTS_DATA.bannedDefaults.map((b) => [b.family.toLowerCase(), b])
  );

  const issues = [];
  const loadedFonts = new Map();

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const raw = fs.readFileSync(file, 'utf8');
    const clean = stripCommentsPreserveLines(raw, ext);
    const rel = relPath(absTarget, file);

    // 1. Google Fonts URLs (supports multiple family= parameters)
    const gfUrlRe = /https?:\/\/fonts\.googleapis\.com\/css2?\?[^"'`\s)>]+/gi;
    let gfMatch;
    while ((gfMatch = gfUrlRe.exec(clean)) !== null) {
      const urlStr = gfMatch[0].replace(/&amp;/g, '&');
      const line = lineAtOffset(clean, gfMatch.index);
      const familyRe = /family=([^&:]+)(?::([^&]+))?/gi;
      let fm;
      while ((fm = familyRe.exec(urlStr)) !== null) {
        const fam = decodeURIComponent(fm[1]).replace(/\+/g, ' ').trim();
        const axisSpec = fm[2] || '';
        const weights = expandWeightSpec(axisSpec);
        if (weights.size === 0) weights.add(400);
        addFontWeight(loadedFonts, fam, weights);
        loadedFonts.get(fam.toLowerCase())?.sources.push(`${rel}:${line}`);

        const banned = bannedMap.get(fam.toLowerCase());
        if (banned && !designMd.allowFonts.has(fam.toLowerCase())) {
          issues.push({
            severity: 'error',
            rule: 'banned-default-font',
            file: rel,
            line,
            font: fam,
            message: `Banned default font '${fam}' loaded via Google Fonts. ${banned.reason} (Override in DESIGN.md with '- allow-font: ${fam}' if client-mandated.)`,
          });
        }
      }
    }

    // 2. @font-face declarations
    const fontFaceRe = /@font-face\s*\{([^}]+)\}/gi;
    let ffMatch;
    while ((ffMatch = fontFaceRe.exec(clean)) !== null) {
      const body = ffMatch[1];
      const line = lineAtOffset(clean, ffMatch.index);
      const famM = body.match(/font-family\s*:\s*(['"`]?)([^;'"`]+)\1/i);
      if (!famM) continue;
      const fam = normalizeFontName(famM[2]);
      const wtM = body.match(/font-weight\s*:\s*([^;]+)/i);
      const weights = expandWeightSpec(wtM ? wtM[1] : '400');
      if (weights.size === 0) weights.add(400);
      addFontWeight(loadedFonts, fam, weights);
      loadedFonts.get(fam.toLowerCase())?.sources.push(`${rel}:${line}`);

      const banned = bannedMap.get(fam.toLowerCase());
      if (banned && !designMd.allowFonts.has(fam.toLowerCase())) {
        issues.push({
          severity: 'error',
          rule: 'banned-default-font',
          file: rel,
          line,
          font: fam,
          message: `Banned default font '${fam}' declared in @font-face. ${banned.reason}`,
        });
      }
    }

    // 3. @fontsource imports & next/font/google or geist imports
    const fontsourceRe = /@fontsource(?:-variable)?\/([a-z0-9-]+)(?:\/([1-9]00)(?:\.css)?)?/gi;
    let fsMatch;
    while ((fsMatch = fontsourceRe.exec(clean)) !== null) {
      const isVariable = fsMatch[0].includes('-variable');
      const slug = fsMatch[1].replace(/-/g, ' ');
      const line = lineAtOffset(clean, fsMatch.index);
      const weights = isVariable
        ? new Set([400, 500, 600, 700])
        : new Set([Number(fsMatch[2] || 400)]);
      addFontWeight(loadedFonts, slug, weights);
      loadedFonts.get(slug.toLowerCase())?.sources.push(`${rel}:${line}`);

      const banned = bannedMap.get(slug.toLowerCase());
      if (banned && !designMd.allowFonts.has(slug.toLowerCase())) {
        issues.push({
          severity: 'error',
          rule: 'banned-default-font',
          file: rel,
          line,
          font: slug,
          message: `Banned default font '${slug}' imported via @fontsource. ${banned.reason}`,
        });
      }
    }

    const geistPkgRe = /(?:from\s+['"]geist\/font|import\s+['"]geist\/font|next\/font\/google[^;]*\b(?:Inter|Geist|Instrument_Serif)\b)/g;
    let gMatch;
    while ((gMatch = geistPkgRe.exec(clean)) !== null) {
      const line = lineAtOffset(clean, gMatch.index);
      const matchedName = gMatch[0].includes('geist/font')
        ? 'Geist'
        : (gMatch[0].match(/\b(Inter|Geist|Instrument_Serif)\b/)?.[1] || '').replace(/_/g, ' ');
      if (matchedName && !designMd.allowFonts.has(matchedName.toLowerCase())) {
        issues.push({
          severity: 'error',
          rule: 'banned-default-font',
          file: rel,
          line,
          font: matchedName,
          message: `Banned default font '${matchedName}' imported in code.`,
        });
      }
    }

    // 4. CSS font-family / --font-* custom properties / Tailwind arbitrary font-[...]
    const cssFontRe = /(?:font-family|--font-[a-z0-9-]+)\s*:\s*([^;{}\n]+)/gi;
    let cfMatch;
    while ((cfMatch = cssFontRe.exec(clean)) !== null) {
      const line = lineAtOffset(clean, cfMatch.index);
      const parts = cfMatch[1].split(',');
      for (const part of parts) {
        const fam = normalizeFontName(part);
        const lower = fam.toLowerCase();
        if (!fam || SYSTEM_FONTS.has(lower)) continue;
        const banned = bannedMap.get(lower);
        if (banned && !designMd.allowFonts.has(lower)) {
          issues.push({
            severity: 'error',
            rule: 'banned-default-font',
            file: rel,
            line,
            font: fam,
            message: `Banned default font '${fam}' referenced in CSS (${cfMatch[0].split(':')[0].trim()}). ${banned.reason}`,
          });
        }
      }
    }

    const twFontRe = /\bfont-\[(?:'|")?([A-Za-z0-9_\s-]+)(?:'|")?\]/g;
    let twMatch;
    while ((twMatch = twFontRe.exec(clean)) !== null) {
      const fam = normalizeFontName(twMatch[1].replace(/_/g, ' '));
      const lower = fam.toLowerCase();
      const banned = bannedMap.get(lower);
      if (banned && !designMd.allowFonts.has(lower)) {
        issues.push({
          severity: 'error',
          rule: 'banned-default-font',
          file: rel,
          line: lineAtOffset(clean, twMatch.index),
          font: fam,
          message: `Banned default font '${fam}' used in Tailwind utility '${twMatch[0]}'.`,
        });
      }
    }
  }

  // Incorporate DESIGN.md declared typography if not already detected in CSS/HTML
  if (designMd.declaredMainFont) {
    const mainLower = designMd.declaredMainFont.toLowerCase();
    const banned = bannedMap.get(mainLower);
    if (banned && !designMd.allowFonts.has(mainLower)) {
      issues.push({
        severity: 'error',
        rule: 'banned-default-font',
        file: path.relative(absTarget, designMd.path).replace(/\\/g, '/'),
        line: 1,
        font: designMd.declaredMainFont,
        message: `Banned default font '${designMd.declaredMainFont}' declared in DESIGN.md without override.`,
      });
    }
    if (!loadedFonts.has(mainLower) && designMd.declaredMainWeights.length > 0) {
      addFontWeight(loadedFonts, designMd.declaredMainFont, new Set(designMd.declaredMainWeights));
    }
  }
  if (designMd.declaredDisplayFont) {
    const dispLower = designMd.declaredDisplayFont.toLowerCase();
    const banned = bannedMap.get(dispLower);
    if (banned && !designMd.allowFonts.has(dispLower)) {
      issues.push({
        severity: 'error',
        rule: 'banned-default-font',
        file: path.relative(absTarget, designMd.path).replace(/\\/g, '/'),
        line: 1,
        font: designMd.declaredDisplayFont,
        message: `Banned default font '${designMd.declaredDisplayFont}' declared in DESIGN.md without override.`,
      });
    }
    if (!loadedFonts.has(dispLower)) {
      addFontWeight(loadedFonts, designMd.declaredDisplayFont, new Set([400]));
    }
  }

  // Deduplicate exact file:line:font errors
  const dedupedIssues = [];
  const seenKey = new Set();
  for (const iss of issues) {
    const k = `${iss.rule}:${iss.file}:${iss.line}:${iss.font || ''}`;
    if (!seenKey.has(k)) {
      seenKey.add(k);
      dedupedIssues.push(iss);
    }
  }

  // 5. Verify Main typeface has >= 4 weights & check Display + Main pairing
  const fontList = [...loadedFonts.values()];
  if (fontList.length > 0) {
    // Identify primary/main font: match DESIGN.md declaredMainFont, or pick the non-mono font with most weights (or first font)
    let mainEntry = null;
    if (designMd.declaredMainFont) {
      mainEntry = loadedFonts.get(designMd.declaredMainFont.toLowerCase()) || null;
    }
    if (!mainEntry) {
      const nonMono = fontList.filter((f) => !/mono|code/i.test(f.family));
      const pool = nonMono.length > 0 ? nonMono : fontList;
      mainEntry = [...pool].sort((a, b) => b.weights.size - a.weights.size)[0];
    }

    if (mainEntry && mainEntry.weights.size < 4) {
      dedupedIssues.push({
        severity: 'error',
        rule: 'insufficient-main-weights',
        file: mainEntry.sources[0]?.split(':')[0] || 'typography',
        line: Number(mainEntry.sources[0]?.split(':')[1] || 1),
        font: mainEntry.family,
        message: `Main typeface '${mainEntry.family}' only loads ${mainEntry.weights.size} weight(s) [${[...mainEntry.weights].sort((a, b) => a - b).join(', ')}]; ELVTD standard requires at least 4 weights (e.g., 400, 500, 600, 700).`,
      });
    }

    if (fontList.length === 1 && !designMd.allowSingleTypeface) {
      dedupedIssues.push({
        severity: 'warn',
        rule: 'single-typeface-only',
        file: mainEntry?.sources[0]?.split(':')[0] || 'typography',
        line: Number(mainEntry?.sources[0]?.split(':')[1] || 1),
        font: mainEntry?.family,
        message: `Only 1 font family loaded ('${mainEntry?.family}'). Pair a dedicated Display typeface alongside the Main typeface, or set '- allow-single-typeface: true' in DESIGN.md.`,
      });
    }
  }

  const errors = dedupedIssues.filter((i) => i.severity === 'error');
  const warnings = dedupedIssues.filter((i) => i.severity === 'warn');

  return {
    validator: 'typography',
    target: absTarget,
    designMdPath: designMd.path,
    passed: errors.length === 0,
    errorCount: errors.length,
    warningCount: warnings.length,
    loadedFonts: fontList.map((f) => ({
      family: f.family,
      weights: [...f.weights].sort((a, b) => a - b),
    })),
    issues: dedupedIssues,
  };
}

function isCliEntry() {
  if (!process.argv[1]) return false;
  return pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
}

if (isCliEntry()) {
  const { flags, positional } = parseCliArgs(process.argv.slice(2));
  const targetDir = positional[0] || process.cwd();
  const report = runTypographyCheck(targetDir, {
    designMdPath: typeof flags['design-md'] === 'string' ? flags['design-md'] : null,
  });

  if (flags.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`[typography] ${report.passed ? 'PASS' : 'FAIL'} — ${report.errorCount} error(s), ${report.warningCount} warning(s)`);
    if (report.loadedFonts.length > 0) {
      for (const f of report.loadedFonts) {
        console.log(`  font: ${f.family} [${f.weights.join(', ')}]`);
      }
    }
    for (const iss of report.issues) {
      console.log(`  ${iss.severity.toUpperCase()} ${iss.file}:${iss.line} — ${iss.message}`);
    }
  }

  process.exit(report.passed ? 0 : 1);
}
