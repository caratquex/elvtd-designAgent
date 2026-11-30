#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const SKILLS_SRC_DIR = path.join(REPO_ROOT, 'skills');
const SNIPPET_PATH = path.join(SKILLS_SRC_DIR, 'elvtd-design-agent', 'templates', 'AGENTS-snippet.md');

const MARKER_START = '<!-- ELVTD-DESIGN-AGENT:START -->';
const MARKER_END = '<!-- ELVTD-DESIGN-AGENT:END -->';

const ALL_AGENTS = ['antigravity', 'claude', 'cursor', 'codex'];

function parseArgs(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const tok = argv[i];
    if (!tok.startsWith('--')) continue;
    const eq = tok.indexOf('=');
    if (eq !== -1) {
      flags[tok.slice(2, eq)] = tok.slice(eq + 1);
      continue;
    }
    const key = tok.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      flags[key] = next;
      i++;
    } else {
      flags[key] = true;
    }
  }
  return flags;
}

function parseAgents(raw) {
  if (!raw || raw === 'all') return new Set(ALL_AGENTS);
  const items = String(raw)
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const selected = new Set();
  for (const item of items) {
    if (item === 'all') return new Set(ALL_AGENTS);
    if (!ALL_AGENTS.includes(item)) {
      throw new Error(`Unknown agent '${item}'. Supported: ${ALL_AGENTS.join(', ')}, all`);
    }
    selected.add(item);
  }
  return selected.size > 0 ? selected : new Set(ALL_AGENTS);
}

function copyDirClean(src, dest, dryRun) {
  if (dryRun) return;
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}

function upsertMarkedBlock(filePath, blockContent, dryRun) {
  const existing = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
  const trimmedBlock = blockContent.trim();
  const blockRe = new RegExp(
    `${MARKER_START.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${MARKER_END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`,
    'm'
  );

  let next;
  if (blockRe.test(existing)) {
    next = existing.replace(blockRe, trimmedBlock);
  } else if (existing.trim().length > 0) {
    next = existing.replace(/\s*$/, '') + '\n\n' + trimmedBlock + '\n';
  } else {
    next = trimmedBlock + '\n';
  }

  if (!dryRun) {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, next, 'utf8');
  }
}

function removeMarkedBlock(filePath, dryRun) {
  if (!fs.existsSync(filePath)) return false;
  const existing = fs.readFileSync(filePath, 'utf8');
  const blockRe = new RegExp(
    `\\n?${MARKER_START.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${MARKER_END.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\n?`,
    'm'
  );
  if (!blockRe.test(existing)) return false;

  const updated = existing.replace(blockRe, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (!dryRun) {
    if (updated.length === 0) {
      fs.rmSync(filePath, { force: true });
    } else {
      fs.writeFileSync(filePath, updated + '\n', 'utf8');
    }
  }
  return true;
}

function buildCursorRule(snippetBody) {
  const cleanBody = snippetBody
    .replace(MARKER_START, '')
    .replace(MARKER_END, '')
    .trim();

  return `---
description: ELVTD Design Agent workflow for interactive web apps, landing pages, anti-slop audits, and Figma MCP sync.
globs:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.html"
  - "**/*.css"
  - "DESIGN.md"
alwaysApply: false
---

${cleanBody}

Read \`.agents/skills/elvtd-design-agent/SKILL.md\` before generating UI or landing pages.
`;
}

function runExternalSkillsInstall(targetDir, agents, dryRun) {
  const agentMap = {
    antigravity: 'antigravity',
    claude: 'claude-code',
    cursor: 'cursor',
    codex: 'codex',
  };
  const externalAgents = [...agents].map((a) => agentMap[a]).filter(Boolean);
  const packages = [
    { source: 'pbakaus/impeccable', skill: 'impeccable' },
    { source: 'vercel-labs/agent-skills', skill: 'web-design-guidelines' },
  ];

  const results = [];
  for (const pkg of packages) {
    const args = [
      '-y',
      'skills',
      'add',
      pkg.source,
      '-s',
      pkg.skill,
      '-a',
      ...externalAgents,
      '-y',
      '--copy',
    ];
    if (dryRun) {
      results.push({ ...pkg, status: 'dry-run', command: `npx ${args.join(' ')}` });
      continue;
    }

    const res = spawnSync('npx', args, {
      cwd: targetDir,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
    results.push({ ...pkg, status: res.status === 0 ? 'installed' : 'warn-failed', exitCode: res.status });
  }
  return results;
}

/**
 * Installs or uninstalls the ELVTD Design Agent pack into a target repository.
 */
export function runInstaller(options = {}) {
  const targetDir = path.resolve(options.targetDir || process.cwd());
  const agents = parseAgents(options.agents || 'all');
  const includeAssetForge = options.includeAssetForge ?? true;
  const skipExternal = Boolean(options.skipExternal);
  const dryRun = Boolean(options.dryRun);
  const uninstall = Boolean(options.uninstall);
  const force = Boolean(options.force);

  if (targetDir === REPO_ROOT && !force && !dryRun) {
    throw new Error(
      `Refusing to install directly into the source repository (${REPO_ROOT}). Pass --target <other-project-dir> (or --force to override).`
    );
  }

  const actions = [];

  if (uninstall) {
    const dirsToRemove = [
      path.join(targetDir, '.agents', 'skills', 'elvtd-design-agent'),
      path.join(targetDir, '.agents', 'skills', 'elvtd-asset-forge'),
      path.join(targetDir, '.claude', 'skills', 'elvtd-design-agent'),
      path.join(targetDir, '.claude', 'skills', 'elvtd-asset-forge'),
      path.join(targetDir, '.cursor', 'rules', 'elvtd-design-agent.mdc'),
    ];
    for (const p of dirsToRemove) {
      if (fs.existsSync(p)) {
        actions.push(`remove ${path.relative(targetDir, p)}`);
        if (!dryRun) fs.rmSync(p, { recursive: true, force: true });
      }
    }

    const claudeAgentsDir = path.join(targetDir, '.claude', 'agents');
    if (fs.existsSync(claudeAgentsDir)) {
      for (const file of fs.readdirSync(claudeAgentsDir)) {
        if (file.startsWith('elvtd-') && file.endsWith('.md')) {
          const full = path.join(claudeAgentsDir, file);
          actions.push(`remove ${path.relative(targetDir, full)}`);
          if (!dryRun) fs.rmSync(full, { force: true });
        }
      }
    }

    if (removeMarkedBlock(path.join(targetDir, 'AGENTS.md'), dryRun)) {
      actions.push('strip ELVTD block from AGENTS.md');
    }
    if (removeMarkedBlock(path.join(targetDir, 'CLAUDE.md'), dryRun)) {
      actions.push('strip ELVTD block from CLAUDE.md');
    }

    return { mode: 'uninstall', targetDir, agents: [...agents], dryRun, actions, external: [] };
  }

  if (!dryRun) fs.mkdirSync(targetDir, { recursive: true });

  const snippet = fs.readFileSync(SNIPPET_PATH, 'utf8');
  const needsDotAgents = agents.has('antigravity') || agents.has('codex') || agents.has('cursor');

  if (needsDotAgents) {
    const destMain = path.join(targetDir, '.agents', 'skills', 'elvtd-design-agent');
    copyDirClean(path.join(SKILLS_SRC_DIR, 'elvtd-design-agent'), destMain, dryRun);
    actions.push('install .agents/skills/elvtd-design-agent');

    if (includeAssetForge) {
      const destForge = path.join(targetDir, '.agents', 'skills', 'elvtd-asset-forge');
      copyDirClean(path.join(SKILLS_SRC_DIR, 'elvtd-asset-forge'), destForge, dryRun);
      actions.push('install .agents/skills/elvtd-asset-forge');
    }
  }

  if (agents.has('antigravity') || agents.has('codex')) {
    upsertMarkedBlock(path.join(targetDir, 'AGENTS.md'), snippet, dryRun);
    actions.push('upsert AGENTS.md');
  }

  if (agents.has('claude')) {
    const destMain = path.join(targetDir, '.claude', 'skills', 'elvtd-design-agent');
    copyDirClean(path.join(SKILLS_SRC_DIR, 'elvtd-design-agent'), destMain, dryRun);
    actions.push('install .claude/skills/elvtd-design-agent');

    if (includeAssetForge) {
      const destForge = path.join(targetDir, '.claude', 'skills', 'elvtd-asset-forge');
      copyDirClean(path.join(SKILLS_SRC_DIR, 'elvtd-asset-forge'), destForge, dryRun);
      actions.push('install .claude/skills/elvtd-asset-forge');
    }

    const srcAgentsDir = path.join(SKILLS_SRC_DIR, 'elvtd-design-agent', 'agents');
    const destAgentsDir = path.join(targetDir, '.claude', 'agents');
    if (!dryRun) fs.mkdirSync(destAgentsDir, { recursive: true });
    for (const file of fs.readdirSync(srcAgentsDir)) {
      if (!file.endsWith('.md')) continue;
      if (!includeAssetForge && file === 'elvtd-asset-smith.md') continue;
      if (!dryRun) {
        fs.copyFileSync(path.join(srcAgentsDir, file), path.join(destAgentsDir, file));
      }
      actions.push(`install .claude/agents/${file}`);
    }

    upsertMarkedBlock(path.join(targetDir, 'CLAUDE.md'), snippet, dryRun);
    actions.push('upsert CLAUDE.md');
  }

  if (agents.has('cursor')) {
    const cursorRulePath = path.join(targetDir, '.cursor', 'rules', 'elvtd-design-agent.mdc');
    if (!dryRun) {
      fs.mkdirSync(path.dirname(cursorRulePath), { recursive: true });
      fs.writeFileSync(cursorRulePath, buildCursorRule(snippet), 'utf8');
    }
    actions.push('write .cursor/rules/elvtd-design-agent.mdc');
  }

  const external = skipExternal ? [] : runExternalSkillsInstall(targetDir, agents, dryRun);

  return {
    mode: 'install',
    targetDir,
    agents: [...agents],
    includeAssetForge,
    dryRun,
    actions,
    external,
  };
}

function printHelp() {
  console.log(`elvtd-design-agent installer

Usage:
  node bin/install.mjs --target <dir> [options]

Options:
  --target <dir>      Target repository directory (default: cwd)
  --agents <list>     Comma-separated: all, antigravity, claude, cursor, codex (default: all)
  --no-asset-forge    Skip installing the optional elvtd-asset-forge skill
  --skip-external     Skip installing companion skills (impeccable, web-design-guidelines)
  --dry-run           Print planned changes without modifying disk
  --uninstall         Remove ELVTD skills, rules, agents, and marker blocks cleanly
  --force             Allow installing even if target equals source repo
  --help              Show this help`);
}

function isCliEntry() {
  if (!process.argv[1]) return false;
  return pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
}

if (isCliEntry()) {
  const flags = parseArgs(process.argv.slice(2));
  if (flags.help) {
    printHelp();
    process.exit(0);
  }

  const res = runInstaller({
    targetDir: typeof flags.target === 'string' ? flags.target : process.cwd(),
    agents: typeof flags.agents === 'string' ? flags.agents : 'all',
    includeAssetForge: !flags['no-asset-forge'],
    skipExternal: Boolean(flags['skip-external']),
    dryRun: Boolean(flags['dry-run']),
    uninstall: Boolean(flags.uninstall),
    force: Boolean(flags.force),
  });

  console.log(`[elvtd-design-agent] ${res.mode} (${res.dryRun ? 'dry-run' : 'applied'}) -> ${res.targetDir}`);
  for (const a of res.actions) console.log(`  - ${a}`);
  for (const ext of res.external) console.log(`  - external ${ext.source}#${ext.skill}: ${ext.status}`);
}
