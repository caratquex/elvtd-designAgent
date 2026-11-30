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
const SLOP_DATA = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, '../data/slop-patterns.json'), 'utf8')
);

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Runs deterministic anti-slop & Page Rhythm repetition checks on targetDir.
 */
export function runSlopCheck(targetDir, options = {}) {
  const absTarget = path.resolve(targetDir);
  const designMd = parseDesignMd(absTarget, options.designMdPath || null);
  const files = collectSourceFiles(absTarget);

  const issues = [];

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const raw = fs.readFileSync(file, 'utf8');
    const clean = stripCommentsPreserveLines(raw, ext);
    const rel = relPath(absTarget, file);

    // 1. Cliché AI copy checks
    for (const item of SLOP_DATA.clicheCopy) {
      if (designMd.allowSlopRules.has(item.id.toLowerCase())) continue;
      const re = new RegExp(item.pattern, 'gi');
      let m;
      while ((m = re.exec(clean)) !== null) {
        issues.push({
          severity: 'error',
          rule: item.id,
          file: rel,
          line: lineAtOffset(clean, m.index),
          message: item.message,
        });
      }
    }

    // 2. Redundant pill / eyebrow chrome
    if (!designMd.allowSlopRules.has('redundant-eyebrow-pill')) {
      for (const label of SLOP_DATA.redundantPillLabels) {
        // Match inside tags (> ... <) or badge/pill markup
        const re = new RegExp(`>[^<\\n]{0,30}\\b${escapeRegex(label)}\\b[^<\\n]{0,30}<`, 'gi');
        let m;
        while ((m = re.exec(clean)) !== null) {
          issues.push({
            severity: 'error',
            rule: 'redundant-eyebrow-pill',
            file: rel,
            line: lineAtOffset(clean, m.index),
            message: `Redundant eyebrow/pill label detected ('${label}'). Let the layout and primary typography explain the product.`,
          });
        }
      }
    }

    // 3. 2023 / 2025 / 2026 visual era slop signatures
    for (const era of SLOP_DATA.eraSignatures) {
      if (designMd.allowSlopRules.has(era.id.toLowerCase())) continue;
      for (const chk of era.checks) {
        if (chk.type !== 'regex') continue;
        const re = new RegExp(chk.pattern, 'gi');
        let m;
        while ((m = re.exec(clean)) !== null) {
          issues.push({
            severity: 'error',
            rule: era.id,
            file: rel,
            line: lineAtOffset(clean, m.index),
            message: chk.message,
          });
        }
      }
    }

    // 4. Page Rhythm consecutive repetition checks across <section data-rhythm="..." data-layout="...">
    const sectionRe = /<section\b([^>]*)>/gi;
    const sections = [];
    let sm;
    while ((sm = sectionRe.exec(clean)) !== null) {
      const attrs = sm[1];
      const rhythmMatch = attrs.match(/\bdata-rhythm\s*=\s*['"]([^'"]+)['"]/i);
      const layoutMatch = attrs.match(/\bdata-layout\s*=\s*['"]([^'"]+)['"]/i);
      if (rhythmMatch || layoutMatch) {
        sections.push({
          line: lineAtOffset(clean, sm.index),
          rhythm: rhythmMatch ? rhythmMatch[1].toLowerCase() : null,
          layout: layoutMatch ? layoutMatch[1].toLowerCase() : null,
        });
      }
    }

    if (sections.length >= 2) {
      for (let i = 1; i < sections.length; i++) {
        const prev = sections[i - 1];
        const curr = sections[i];
        if (
          prev.rhythm &&
          curr.rhythm &&
          prev.layout &&
          curr.layout &&
          prev.rhythm === curr.rhythm &&
          prev.layout === curr.layout &&
          !designMd.allowSlopRules.has('rhythm-consecutive-duplicate')
        ) {
          issues.push({
            severity: 'error',
            rule: 'rhythm-consecutive-duplicate',
            file: rel,
            line: curr.line,
            message: `Consecutive Page Rhythm duplication: two adjacent <section> elements both use role='${curr.rhythm}' and layout='${curr.layout}'. Vary layout archetype or insert a 'contrast-break'.`,
          });
        } else if (
          prev.layout &&
          curr.layout &&
          prev.layout === curr.layout &&
          !designMd.allowSlopRules.has('rhythm-consecutive-layout')
        ) {
          issues.push({
            severity: 'warn',
            rule: 'rhythm-consecutive-layout',
            file: rel,
            line: curr.line,
            message: `Adjacent sections share layout='${curr.layout}'. Varying archetypes improves visual cadence.`,
          });
        }
      }

      if (
        sections.length >= 4 &&
        !sections.some((s) => s.rhythm === 'contrast-break') &&
        !designMd.allowSlopRules.has('rhythm-missing-contrast-break')
      ) {
        issues.push({
          severity: 'warn',
          rule: 'rhythm-missing-contrast-break',
          file: rel,
          line: sections[0].line,
          message: `Page has ${sections.length} Page Rhythm sections with zero 'contrast-break' pauses. Add a tonal/scale contrast break to avoid visual fatigue.`,
        });
      }
    }
  }

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warn');

  return {
    validator: 'slop',
    target: absTarget,
    designMdPath: designMd.path,
    passed: errors.length === 0,
    errorCount: errors.length,
    warningCount: warnings.length,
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
  const report = runSlopCheck(targetDir, {
    designMdPath: typeof flags['design-md'] === 'string' ? flags['design-md'] : null,
  });

  if (flags.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`[slop] ${report.passed ? 'PASS' : 'FAIL'} — ${report.errorCount} error(s), ${report.warningCount} warning(s)`);
    for (const iss of report.issues) {
      console.log(`  ${iss.severity.toUpperCase()} ${iss.file}:${iss.line} [${iss.rule}] — ${iss.message}`);
    }
  }

  process.exit(report.passed ? 0 : 1);
}
