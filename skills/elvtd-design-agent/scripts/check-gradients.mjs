#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  collectSourceFiles,
  lineAtOffset,
  stripCommentsPreserveLines,
  parseCliArgs,
  relPath,
} from './lib/scan.mjs';
import { parseDesignMd } from './lib/design-md.mjs';
import {
  collectCssVariables,
  extractCssGradients,
  splitTopLevelCommas,
  parseColorLightness,
  parseTailwindStopLightness,
} from './lib/color-oklch.mjs';

function isDirectionOrPositionArg(arg) {
  const lower = arg.trim().toLowerCase();
  return (
    /^-?\d+(\.\d+)?(deg|rad|grad|turn)$/.test(lower) ||
    lower.startsWith('to ') ||
    lower.startsWith('at ') ||
    lower.startsWith('circle') ||
    lower.startsWith('ellipse') ||
    lower.startsWith('closest-') ||
    lower.startsWith('farthest-') ||
    lower.startsWith('from ') ||
    /^in\s+(oklab|oklch|srgb|hsl|hwb|lab|lch)/.test(lower)
  );
}

function isGradientOverridden(designMd, rel, line, snippet) {
  if (designMd.allowAllFlatGradients) return true;
  const lowerSnippet = snippet.toLowerCase();
  for (const ov of designMd.allowFlatGradients) {
    if (
      rel.toLowerCase().includes(ov) ||
      `${rel}:${line}`.toLowerCase() === ov ||
      lowerSnippet.includes(ov)
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Runs OKLCH lightness value-transition check on CSS and Tailwind gradients.
 */
export function runGradientCheck(targetDir, options = {}) {
  const absTarget = path.resolve(targetDir);
  const minDelta = Number(options.minDelta ?? 0.18);
  const warnDelta = Number(options.warnDelta ?? 0.25);
  const designMd = parseDesignMd(absTarget, options.designMdPath || null);
  const files = collectSourceFiles(absTarget);

  // First pass: collect CSS variables across all files
  let allText = '';
  const fileEntries = [];
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const raw = fs.readFileSync(file, 'utf8');
    const clean = stripCommentsPreserveLines(raw, ext);
    allText += '\n' + clean;
    fileEntries.push({ file, ext, clean, rel: relPath(absTarget, file) });
  }
  const cssVars = collectCssVariables(allText);

  const gradients = [];
  const issues = [];

  for (const entry of fileEntries) {
    const { clean, rel } = entry;

    // 1. CSS functional gradients (linear-gradient, radial-gradient, conic-gradient)
    const cssGrads = extractCssGradients(clean);
    for (const grad of cssGrads) {
      const line = lineAtOffset(clean, grad.offset);
      const args = splitTopLevelCommas(grad.inner);
      const stops = [];

      for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (i === 0 && isDirectionOrPositionArg(arg)) continue;
        // Handle multi-position color stop: "red 10% 30%" -> extract first token or functional color
        const parsed = parseColorLightness(arg, cssVars);
        if (parsed) stops.push(parsed);
      }

      if (stops.length < 2) continue;
      const Ls = stops.map((s) => s.L);
      const minL = Math.min(...Ls);
      const maxL = Math.max(...Ls);
      const deltaL = Number((maxL - minL).toFixed(3));

      const record = {
        type: 'css',
        file: rel,
        line,
        deltaL,
        minL: Number(minL.toFixed(3)),
        maxL: Number(maxL.toFixed(3)),
        stops: stops.map((s) => `${s.source} (L=${s.L.toFixed(2)})`),
        snippet: grad.fullCall.slice(0, 120),
      };
      gradients.push(record);

      if (isGradientOverridden(designMd, rel, line, grad.fullCall)) continue;

      if (deltaL < minDelta) {
        issues.push({
          severity: 'error',
          rule: 'flat-gradient-value',
          file: rel,
          line,
          deltaL,
          message: `Flat-value gradient (OKLCH ΔL = ${deltaL.toFixed(2)} < ${minDelta.toFixed(2)}): [${record.stops.join(' -> ')}]. Colors sit at nearly identical brightness and flatten to uniform gray in B&W. Increase light-to-dark value contrast.`,
        });
      } else if (deltaL < warnDelta) {
        issues.push({
          severity: 'warn',
          rule: 'low-gradient-value-spread',
          file: rel,
          line,
          deltaL,
          message: `Low value contrast gradient (OKLCH ΔL = ${deltaL.toFixed(2)} < ${warnDelta.toFixed(2)}): [${record.stops.join(' -> ')}]. Consider widening light-to-dark transition.`,
        });
      }
    }

    // 2. Tailwind gradient utility clusters (v3 bg-gradient-to-* & v4 bg-linear-to-* / bg-radial / bg-conic)
    // Match within individual class/className attribute strings (or fallback to single line) so adjacent elements don't bleed together.
    const twBgRe = /\bbg-(?:gradient-to-[a-z]{1,2}|linear-to-[a-z]{1,2}|radial|conic)\b/g;
    const attrMatches = [];
    const attrRe = /(?:class|className)\s*=\s*(?:"([^"]*)"|'([^']*)'|\{`([^`]*)`\})/gs;
    let am;
    while ((am = attrRe.exec(clean)) !== null) {
      const val = am[1] ?? am[2] ?? am[3] ?? '';
      if (twBgRe.test(val)) {
        attrMatches.push({ text: val, line: lineAtOffset(clean, am.index) });
      }
      twBgRe.lastIndex = 0;
    }

    // Fallback: line-by-line scan for dynamic helpers like clsx(...) or cn(...) not caught by static attribute regex
    if (attrMatches.length === 0) {
      const lines = clean.split(/\r?\n/);
      for (let idx = 0; idx < lines.length; idx++) {
        if (twBgRe.test(lines[idx])) {
          attrMatches.push({ text: lines[idx], line: idx + 1 });
        }
        twBgRe.lastIndex = 0;
      }
    }

    for (const chunk of attrMatches) {
      const stopTokens = chunk.text.match(/\b(?:from|via|to)-(?:\[[^\]]+\]|[a-z]+-\d{2,3}(?:\/\d+)?|black|white|[a-z-]+)\b/g);
      if (!stopTokens || stopTokens.length < 2) continue;

      const stops = [];
      for (const tok of stopTokens) {
        if (/^(?:from|via|to)-\d+%$/.test(tok)) continue;
        const parsed = parseTailwindStopLightness(tok, cssVars);
        if (parsed) stops.push({ ...parsed, token: tok });
      }
      if (stops.length < 2) continue;

      const Ls = stops.map((s) => s.L);
      const minL = Math.min(...Ls);
      const maxL = Math.max(...Ls);
      const deltaL = Number((maxL - minL).toFixed(3));
      const lineNum = chunk.line;

      const record = {
        type: 'tailwind',
        file: rel,
        line: lineNum,
        deltaL,
        minL: Number(minL.toFixed(3)),
        maxL: Number(maxL.toFixed(3)),
        stops: stops.map((s) => `${s.token} (L=${s.L.toFixed(2)})`),
        snippet: stopTokens.join(' '),
      };
      gradients.push(record);

      if (isGradientOverridden(designMd, rel, lineNum, chunk.text)) continue;

      if (deltaL < minDelta) {
        issues.push({
          severity: 'error',
          rule: 'flat-gradient-value',
          file: rel,
          line: lineNum,
          deltaL,
          message: `Flat-value Tailwind gradient (OKLCH ΔL = ${deltaL.toFixed(2)} < ${minDelta.toFixed(2)}): [${record.stops.join(' -> ')}]. Adjust shades so stops have clear light-to-dark value separation.`,
        });
      } else if (deltaL < warnDelta) {
        issues.push({
          severity: 'warn',
          rule: 'low-gradient-value-spread',
          file: rel,
          line: lineNum,
          deltaL,
          message: `Low value contrast Tailwind gradient (OKLCH ΔL = ${deltaL.toFixed(2)} < ${warnDelta.toFixed(2)}): [${record.stops.join(' -> ')}].`,
        });
      }
    }
  }

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warn');

  return {
    validator: 'gradients',
    target: absTarget,
    designMdPath: designMd.path,
    passed: errors.length === 0,
    errorCount: errors.length,
    warningCount: warnings.length,
    checkedCount: gradients.length,
    gradients,
    issues,
  };
}

function isCliEntry() {
  if (!process.argv[1]) return false;
  return pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
}

if (isCliEntry()) {
  const { flags, positional } = parseCliArgs(process.argv.slice(2));
  const targetDir = positional[0] || process.cwd();
  const report = runGradientCheck(targetDir, {
    designMdPath: typeof flags['design-md'] === 'string' ? flags['design-md'] : null,
    minDelta: flags['min-delta'] ? Number(flags['min-delta']) : undefined,
    warnDelta: flags['warn-delta'] ? Number(flags['warn-delta']) : undefined,
  });

  if (flags.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`[gradients] ${report.passed ? 'PASS' : 'FAIL'} — checked ${report.checkedCount} gradient(s), ${report.errorCount} error(s), ${report.warningCount} warning(s)`);
    for (const iss of report.issues) {
      console.log(`  ${iss.severity.toUpperCase()} ${iss.file}:${iss.line} — ${iss.message}`);
    }
  }

  process.exit(report.passed ? 0 : 1);
}
