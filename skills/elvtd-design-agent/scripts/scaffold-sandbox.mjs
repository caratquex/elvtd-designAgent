#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseCliArgs } from './lib/scan.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.resolve(__dirname, '../templates');
const SANDBOX_TEMPLATE_DIR = path.join(TEMPLATES_DIR, 'sandbox');

function copyDirRecursive(srcDir, destDir, overwrite = false) {
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  fs.mkdirSync(destDir, { recursive: true });
  const written = [];

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      written.push(...copyDirRecursive(srcPath, destPath, overwrite));
    } else if (entry.isFile()) {
      if (!fs.existsSync(destPath) || overwrite) {
        fs.copyFileSync(srcPath, destPath);
        written.push(destPath);
      }
    }
  }
  return written;
}

function slugifyPackageName(name) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'elvtd-prototype'
  );
}

/**
 * Scaffolds the shared Vite + React + Tailwind v4 sandbox into an empty folder,
 * or non-destructively attaches .design-agent/ + DESIGN.md into an existing app repo.
 */
export function scaffoldSandbox({
  targetDir,
  uiKit = 'shadcn',
  projectName = null,
  force = false,
}) {
  const absTarget = path.resolve(targetDir);
  fs.mkdirSync(absTarget, { recursive: true });

  const pkgPath = path.join(absTarget, 'package.json');
  const hasExistingApp = fs.existsSync(pkgPath) && !force;
  const resolvedName = projectName || path.basename(absTarget);

  const created = [];

  if (!hasExistingApp) {
    const copied = copyDirRecursive(SANDBOX_TEMPLATE_DIR, absTarget, force);
    created.push(...copied);

    // Customize package.json name and optional daisyui dep
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      pkg.name = slugifyPackageName(resolvedName);
      if (uiKit === 'daisyui') {
        pkg.devDependencies = pkg.devDependencies || {};
        pkg.devDependencies.daisyui = '^5.0.0';
      }
      fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    }
  }

  // Always ensure DESIGN.md and .design-agent/brief.json exist (unless already present)
  const designMdDest = path.join(absTarget, 'DESIGN.md');
  if (!fs.existsSync(designMdDest) || force) {
    let md = fs.readFileSync(path.join(TEMPLATES_DIR, 'DESIGN.md'), 'utf8');
    md = md.replace(/\{\{PROJECT_NAME\}\}/g, resolvedName).replace(/\{\{UI_KIT\}\}/g, uiKit);
    fs.writeFileSync(designMdDest, md);
    created.push(designMdDest);
  }

  const metaDir = path.join(absTarget, '.design-agent');
  fs.mkdirSync(metaDir, { recursive: true });
  const briefDest = path.join(metaDir, 'brief.json');
  if (!fs.existsSync(briefDest) || force) {
    let brief = fs.readFileSync(path.join(TEMPLATES_DIR, 'brief.json'), 'utf8');
    brief = brief.replace(/\{\{PROJECT_NAME\}\}/g, resolvedName);
    fs.writeFileSync(briefDest, brief);
    created.push(briefDest);
  }

  return {
    mode: hasExistingApp ? 'attached' : 'scaffolded',
    target: absTarget,
    uiKit,
    projectName: resolvedName,
    createdCount: created.length,
    created,
  };
}

function isCliEntry() {
  if (!process.argv[1]) return false;
  return pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;
}

if (isCliEntry()) {
  const { flags } = parseCliArgs(process.argv.slice(2));
  const targetDir = typeof flags.target === 'string' ? flags.target : process.cwd();
  const res = scaffoldSandbox({
    targetDir,
    uiKit: typeof flags['ui-kit'] === 'string' ? flags['ui-kit'] : 'shadcn',
    projectName: typeof flags['project-name'] === 'string' ? flags['project-name'] : null,
    force: Boolean(flags.force),
  });

  if (flags.json) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(`[scaffold-sandbox] mode=${res.mode} target=${res.target} uiKit=${res.uiKit} files=${res.createdCount}`);
    if (res.mode === 'scaffolded') {
      console.log('Next steps:\n  npm install\n  npm run dev');
      if (res.uiKit === 'shadcn') {
        console.log('  (Optional) npx shadcn@latest init');
      }
    } else {
      console.log('Existing package.json detected — added DESIGN.md and .design-agent/brief.json non-destructively.');
      console.log('Add exploration routes (/wireframe, /dir-a, /dir-b, /dir-c, /ui-kit) inside your existing router without modifying production routes.');
    }
  }
}
