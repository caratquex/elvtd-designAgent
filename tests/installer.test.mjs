import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { runInstaller } from '../bin/install.mjs';

test('installer sets up all agent targets idempotently and uninstalls cleanly preserving user AGENTS.md', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'elvtd-install-'));
  try {
    const existingAgents = '# Existing Repo Rules\n\nKeep TypeScript strict.\n';
    fs.writeFileSync(path.join(dir, 'AGENTS.md'), existingAgents, 'utf8');

    const first = runInstaller({
      targetDir: dir,
      agents: 'all',
      skipExternal: true,
    });
    assert.equal(first.mode, 'install');

    // Verify .agents/skills, .claude/skills, .claude/agents, .cursor/rules, AGENTS.md, CLAUDE.md
    assert.equal(fs.existsSync(path.join(dir, '.agents', 'skills', 'elvtd-design-agent', 'SKILL.md')), true);
    assert.equal(fs.existsSync(path.join(dir, '.agents', 'skills', 'elvtd-asset-forge', 'SKILL.md')), true);
    assert.equal(fs.existsSync(path.join(dir, '.claude', 'skills', 'elvtd-design-agent', 'SKILL.md')), true);
    assert.equal(fs.existsSync(path.join(dir, '.claude', 'agents', 'elvtd-direction-builder.md')), true);
    assert.equal(fs.existsSync(path.join(dir, '.claude', 'agents', 'elvtd-design-critic.md')), true);
    assert.equal(fs.existsSync(path.join(dir, '.cursor', 'rules', 'elvtd-design-agent.mdc')), true);
    assert.equal(fs.existsSync(path.join(dir, 'CLAUDE.md')), true);

    const agentsContent = fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8');
    assert.ok(agentsContent.includes('Keep TypeScript strict.'));
    assert.ok(agentsContent.includes('<!-- ELVTD-DESIGN-AGENT:START -->'));

    // Re-run installer to confirm idempotency (only one marker block)
    runInstaller({ targetDir: dir, agents: 'all', skipExternal: true });
    const afterReinstall = fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8');
    const occurrences = afterReinstall.match(/<!-- ELVTD-DESIGN-AGENT:START -->/g) || [];
    assert.equal(occurrences.length, 1);

    // Uninstall cleans ELVTD artifacts while preserving original user content
    const un = runInstaller({ targetDir: dir, agents: 'all', uninstall: true });
    assert.equal(un.mode, 'uninstall');
    assert.equal(fs.existsSync(path.join(dir, '.agents', 'skills', 'elvtd-design-agent')), false);
    assert.equal(fs.existsSync(path.join(dir, '.claude', 'skills', 'elvtd-design-agent')), false);
    assert.equal(fs.existsSync(path.join(dir, '.claude', 'agents', 'elvtd-direction-builder.md')), false);
    assert.equal(fs.existsSync(path.join(dir, '.cursor', 'rules', 'elvtd-design-agent.mdc')), false);
    assert.equal(fs.existsSync(path.join(dir, 'CLAUDE.md')), false);

    const restoredAgents = fs.readFileSync(path.join(dir, 'AGENTS.md'), 'utf8');
    assert.equal(restoredAgents.trim(), '# Existing Repo Rules\n\nKeep TypeScript strict.');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
