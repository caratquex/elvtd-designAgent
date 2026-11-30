import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { scaffoldSandbox } from '../skills/elvtd-design-agent/scripts/scaffold-sandbox.mjs';
import { runAllChecks } from '../skills/elvtd-design-agent/scripts/check-all.mjs';

test('scaffoldSandbox creates a clean Vite+React+TW4 sandbox that passes all deterministic validators', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'elvtd-sandbox-'));
  try {
    const res = scaffoldSandbox({
      targetDir: dir,
      uiKit: 'daisyui',
      projectName: 'Acme Studio',
    });

    assert.equal(res.mode, 'scaffolded');
    assert.equal(fs.existsSync(path.join(dir, 'package.json')), true);
    assert.equal(fs.existsSync(path.join(dir, 'DESIGN.md')), true);
    assert.equal(fs.existsSync(path.join(dir, '.design-agent', 'brief.json')), true);
    assert.equal(fs.existsSync(path.join(dir, 'src', 'App.tsx')), true);
    assert.equal(fs.existsSync(path.join(dir, 'src', 'components', 'DevBar.tsx')), true);
    assert.equal(fs.existsSync(path.join(dir, 'src', 'routes', 'Wireframe.tsx')), true);
    assert.equal(fs.existsSync(path.join(dir, 'src', 'directions', 'dir-a', 'DirA.tsx')), true);
    assert.equal(fs.existsSync(path.join(dir, 'src', 'directions', 'dir-b', 'DirB.tsx')), true);
    assert.equal(fs.existsSync(path.join(dir, 'src', 'directions', 'dir-c', 'DirC.tsx')), true);
    assert.equal(fs.existsSync(path.join(dir, 'src', 'routes', 'UiKit.tsx')), true);

    const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    assert.equal(pkg.name, 'acme-studio');
    assert.ok(pkg.devDependencies.daisyui);

    // Critical self-check: scaffolded template must pass all validators out of the box!
    const check = runAllChecks(dir);
    assert.equal(check.passed, true, JSON.stringify(check, null, 2));
    assert.equal(check.errorCount, 0);

    // Second run attaches non-destructively without clobbering existing package.json
    const second = scaffoldSandbox({ targetDir: dir, uiKit: 'shadcn' });
    assert.equal(second.mode, 'attached');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
