#!/usr/bin/env node
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseCliArgs } from './lib/scan.mjs';
import { runTypographyCheck } from './check-typography.mjs';
import { runGradientCheck } from './check-gradients.mjs';
import { runSlopCheck } from './check-slop.mjs';

/**
 * Runs all deterministic ELVTD validators (typography, gradients, anti-slop) in one pass.
 */
export function runAllChecks(targetDir, options = {}) {
  const absTarget = path.resolve(targetDir);
  const typography = runTypographyCheck(absTarget, options);
  const gradients = runGradientCheck(absTarget, options);
  const slop = runSlopCheck(absTarget, options);

  const errorCount = typography.errorCount + gradients.errorCount + slop.errorCount;
  const warningCount = typography.warningCount + gradients.warningCount + slop.warningCount;
  const passed = typography.passed && gradients.passed && slop.passed;

  return {
    target: absTarget,
    designMdPath: typography.designMdPath || gradients.designMdPath || slop.designMdPath,
    passed,
    errorCount,
    warningCount,
    validators: {
      typography,
      gradients,
      slop,
    },
  };
}

function isCliEntry() {
  if (!process.argv[1]) return false;
  return pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
}

if (isCliEntry()) {
  const { flags, positional } = parseCliArgs(process.argv.slice(2));
  const targetDir = positional[0] || process.cwd();
  const report = runAllChecks(targetDir, {
    designMdPath: typeof flags['design-md'] === 'string' ? flags['design-md'] : null,
  });

  if (flags.json) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`=== ELVTD Pre-Review Validators (${report.passed ? 'PASS' : 'FAIL'}) ===`);
    console.log(`Target: ${report.target}`);
    if (report.designMdPath) {
      console.log(`DESIGN.md: ${report.designMdPath}`);
    }
    for (const v of Object.values(report.validators)) {
      console.log(`\n[${v.validator}] ${v.passed ? 'PASS' : 'FAIL'} (${v.errorCount} error(s), ${v.warningCount} warning(s))`);
      for (const iss of v.issues) {
        console.log(`  ${iss.severity.toUpperCase()} ${iss.file}:${iss.line} — ${iss.message}`);
      }
    }
    console.log(`\nSummary: ${report.errorCount} error(s), ${report.warningCount} warning(s)`);
  }

  process.exit(report.passed ? 0 : 1);
}
