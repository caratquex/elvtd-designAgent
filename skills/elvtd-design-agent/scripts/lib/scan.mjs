import fs from 'node:fs';
import path from 'node:path';

export const DEFAULT_IGNORE_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
  '.nuxt',
  '.vite',
  '.design-agent',
  '.agents',
  '.claude',
  '.cursor',
  'coverage',
  'tmp',
]);

export const DEFAULT_IGNORE_FILES = new Set([
  'DevBar.tsx',
  'DevBar.jsx',
]);

export const CODE_EXTENSIONS = new Set([
  '.html',
  '.htm',
  '.css',
  '.scss',
  '.tsx',
  '.jsx',
  '.ts',
  '.js',
  '.mjs',
  '.vue',
  '.svelte',
  '.astro',
]);

/**
 * Recursively collects source files under rootDir while skipping build/vendor/agent directories.
 */
export function collectSourceFiles(rootDir, extensions = CODE_EXTENSIONS) {
  const absRoot = path.resolve(rootDir);
  if (!fs.existsSync(absRoot)) return [];

  const stat = fs.statSync(absRoot);
  if (stat.isFile()) {
    return extensions.has(path.extname(absRoot).toLowerCase()) ? [absRoot] : [];
  }

  const results = [];
  const stack = [absRoot];

  while (stack.length > 0) {
    const current = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      continue;
    }

    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!DEFAULT_IGNORE_DIRS.has(entry.name)) {
          stack.push(path.join(current, entry.name));
        }
        continue;
      }
      if (!entry.isFile()) continue;
      if (DEFAULT_IGNORE_FILES.has(entry.name)) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (extensions.has(ext)) {
        results.push(path.join(current, entry.name));
      }
    }
  }

  return results;
}

/**
 * Computes 1-based line number for a character offset in text.
 */
export function lineAtOffset(text, offset) {
  let line = 1;
  for (let i = 0; i < offset && i < text.length; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

/**
 * Strips block and line comments from CSS/JS-like content while preserving newlines for line accuracy.
 */
export function stripCommentsPreserveLines(text, ext) {
  let out = text;
  if (ext === '.html' || ext === '.htm' || ext === '.vue' || ext === '.svelte') {
    out = out.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, ' '));
  }
  // Remove /* ... */ block comments
  out = out.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' '));
  return out;
}

/**
 * Parses standard CLI arguments (`--flag value`, `--bool-flag`, and positional args).
 */
export function parseCliArgs(argv) {
  const flags = {};
  const positional = [];

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) {
      positional.push(token);
      continue;
    }
    const eqIndex = token.indexOf('=');
    if (eqIndex !== -1) {
      const key = token.slice(2, eqIndex);
      flags[key] = token.slice(eqIndex + 1);
      continue;
    }
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith('--')) {
      flags[key] = next;
      i++;
    } else {
      flags[key] = true;
    }
  }

  return { flags, positional };
}

/**
 * Converts absolute path to forward-slash path relative to rootDir.
 */
export function relPath(rootDir, filePath) {
  return path.relative(path.resolve(rootDir), filePath).replace(/\\/g, '/');
}
