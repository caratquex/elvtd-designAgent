import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { runTypographyCheck } from '../skills/elvtd-design-agent/scripts/check-typography.mjs';
import { runGradientCheck } from '../skills/elvtd-design-agent/scripts/check-gradients.mjs';
import { runSlopCheck } from '../skills/elvtd-design-agent/scripts/check-slop.mjs';
import { runAllChecks } from '../skills/elvtd-design-agent/scripts/check-all.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const QUERY_SCRIPT = path.resolve(__dirname, '../skills/elvtd-design-agent/scripts/query-data.mjs');

function makeTempDir(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

test('check-typography fails on banned default fonts and <4 weights, honors DESIGN.md override', () => {
  const dir = makeTempDir('elvtd-typo-');
  try {
    // 1. Banned fonts + <4 weights
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Instrument+Serif&display=swap" rel="stylesheet">`
    );
    fs.writeFileSync(
      path.join(dir, 'styles.css'),
      `body { font-family: 'Inter', sans-serif; } h1 { font-family: 'Instrument Serif', serif; }`
    );

    const failReport = runTypographyCheck(dir);
    assert.equal(failReport.passed, false);
    assert.ok(failReport.issues.some((i) => i.rule === 'banned-default-font' && i.font === 'Inter'));
    assert.ok(failReport.issues.some((i) => i.rule === 'banned-default-font' && i.font === 'Instrument Serif'));
    assert.ok(failReport.issues.some((i) => i.rule === 'insufficient-main-weights'));

    // 2. Explicit DESIGN.md overrides + 4 weights for Inter
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:wght@500;700&display=swap" rel="stylesheet">`
    );
    fs.writeFileSync(path.join(dir, 'styles.css'), `body { font-family: 'Inter', sans-serif; }`);
    fs.writeFileSync(
      path.join(dir, 'DESIGN.md'),
      `# DESIGN.md\n## Overrides\n- allow-font: Inter\n`
    );

    const overridePass = runTypographyCheck(dir);
    assert.equal(overridePass.passed, true, JSON.stringify(overridePass.issues));

    // 3. Clean valid 4-weight Main + Display pairing without overrides
    fs.rmSync(path.join(dir, 'DESIGN.md'));
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      `<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Hedvig+Letters+Serif:opsz@12..24&display=swap" rel="stylesheet">`
    );
    fs.writeFileSync(
      path.join(dir, 'styles.css'),
      `body { font-family: 'Plus Jakarta Sans', sans-serif; } h1 { font-family: 'Hedvig Letters Serif', serif; }`
    );
    const cleanPass = runTypographyCheck(dir);
    assert.equal(cleanPass.passed, true, JSON.stringify(cleanPass.issues));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('check-gradients rejects flat CSS & Tailwind gradients, passes strong OKLCH ΔL, honors DESIGN.md override', () => {
  const dir = makeTempDir('elvtd-grad-');
  try {
    // Flat blue (#3b82f6) to pink (#ec4899) -> nearly identical perceptual lightness
    fs.writeFileSync(
      path.join(dir, 'app.css'),
      `.bad { background: linear-gradient(135deg, #3b82f6, #ec4899); }\n.good { background: linear-gradient(135deg, #0f172a, #e0f2fe); }`
    );
    fs.writeFileSync(
      path.join(dir, 'Hero.tsx'),
      `<div className="bg-gradient-to-r from-blue-500 to-pink-500">flat</div>\n<div className="bg-linear-to-b from-slate-950 to-sky-100">rich</div>`
    );

    const failReport = runGradientCheck(dir);
    assert.equal(failReport.passed, false);
    assert.equal(failReport.errorCount, 2, JSON.stringify(failReport.issues));

    // Override flat gradients in DESIGN.md
    fs.writeFileSync(
      path.join(dir, 'DESIGN.md'),
      `# DESIGN.md\n## Overrides\n- allow-flat-gradient: all\n`
    );
    const overrideReport = runGradientCheck(dir);
    assert.equal(overrideReport.passed, true);

    // Clean only high-contrast gradients without override
    fs.rmSync(path.join(dir, 'DESIGN.md'));
    fs.writeFileSync(path.join(dir, 'app.css'), `.good { background: linear-gradient(135deg, #0f172a, #e0f2fe); }`);
    fs.writeFileSync(path.join(dir, 'Hero.tsx'), `<div className="bg-linear-to-b from-slate-950 to-sky-100">rich</div>`);
    const cleanReport = runGradientCheck(dir);
    assert.equal(cleanReport.passed, true, JSON.stringify(cleanReport.issues));
    assert.equal(cleanReport.checkedCount, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('check-slop detects cliche copy, eyebrow pills, 2023/2025/2026 slop tells, and consecutive Page Rhythm repetition', () => {
  const dir = makeTempDir('elvtd-slop-');
  try {
    fs.writeFileSync(
      path.join(dir, 'Page.tsx'),
      `export function BadPage() {
        return (
          <div>
            <section data-rhythm="supporting" data-layout="2-column">
              <span className="rounded-full">POWERED BY AI</span>
              <h1 className="bg-clip-text text-transparent from-purple-500 to-pink-500">
                Build faster with intelligent workflows
              </h1>
            </section>
            <section data-rhythm="supporting" data-layout="2-column">
              <p>Duplicate rhythm block</p>
            </section>
            <section className="bg-yellow-300 border-2 border-black shadow-[4px_4px_0px_#000]">
              <p>No credit card. No BS.</p>
            </section>
          </div>
        );
      }`
    );

    const failReport = runSlopCheck(dir);
    assert.equal(failReport.passed, false);
    assert.ok(failReport.issues.some((i) => i.rule === 'cliche-build-faster'));
    assert.ok(failReport.issues.some((i) => i.rule === 'redundant-eyebrow-pill'));
    assert.ok(failReport.issues.some((i) => i.rule === 'slop-2023-neon-saas'));
    assert.ok(failReport.issues.some((i) => i.rule === 'slop-2026-brutalist-yellow'));
    assert.ok(failReport.issues.some((i) => i.rule === 'rhythm-consecutive-duplicate'));

    // Clean Page Rhythm page passes
    fs.writeFileSync(
      path.join(dir, 'Page.tsx'),
      `export function CleanPage() {
        return (
          <div>
            <section data-rhythm="opening" data-layout="split-screen"><h1>Design Precision</h1></section>
            <section data-rhythm="contrast-break" data-layout="ticker-strip"><p>Audited systems</p></section>
            <section data-rhythm="focal" data-layout="bento"><p>Live workspace</p></section>
            <section data-rhythm="closer" data-layout="centered"><p>Start exploring</p></section>
          </div>
        );
      }`
    );
    const passReport = runSlopCheck(dir);
    assert.equal(passReport.passed, true, JSON.stringify(passReport.issues));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('check-all combines validators and query-data searches fonts and rhythms', () => {
  const dir = makeTempDir('elvtd-all-');
  try {
    fs.writeFileSync(
      path.join(dir, 'index.html'),
      `<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fraunces:wght@500;700&display=swap" rel="stylesheet">`
    );
    fs.writeFileSync(
      path.join(dir, 'Landing.tsx'),
      `<main>
        <section data-rhythm="opening" data-layout="centered" className="bg-linear-to-b from-stone-950 to-stone-100"><h1>Editorial Focus</h1></section>
        <section data-rhythm="contrast-break" data-layout="ticker-strip"><p>Clarity metrics</p></section>
        <section data-rhythm="focal" data-layout="split-screen"><p>Interactive canvas</p></section>
        <section data-rhythm="closer" data-layout="centered"><p>Try prototype</p></section>
      </main>`
    );

    const combined = runAllChecks(dir);
    assert.equal(combined.passed, true, JSON.stringify(combined));
    assert.equal(combined.errorCount, 0);

    const rawOut = execFileSync('node', [QUERY_SCRIPT, '--fonts', 'editorial', '--rhythm', 'saas', '--json'], {
      encoding: 'utf8',
    });
    const parsed = JSON.parse(rawOut);
    assert.ok(parsed.fonts.length >= 1);
    assert.ok(parsed.cadences.length >= 1);
    assert.ok(parsed.roles.opening);
    assert.ok(parsed.roles['contrast-break']);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
