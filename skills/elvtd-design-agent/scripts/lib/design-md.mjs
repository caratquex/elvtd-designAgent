import fs from 'node:fs';
import path from 'node:path';

/**
 * Locates DESIGN.md starting at targetDir and walking up to 4 parent directories.
 */
export function findDesignMd(targetDir, explicitPath = null) {
  if (explicitPath) {
    const resolved = path.resolve(explicitPath);
    return fs.existsSync(resolved) ? resolved : null;
  }

  let dir = path.resolve(targetDir);
  if (fs.existsSync(dir) && fs.statSync(dir).isFile()) {
    dir = path.dirname(dir);
  }

  for (let depth = 0; depth < 5; depth++) {
    const candidate = path.join(dir, 'DESIGN.md');
    if (fs.existsSync(candidate)) return candidate;
    const altCandidate = path.join(dir, '.design-agent', 'DESIGN.md');
    if (fs.existsSync(altCandidate)) return altCandidate;

    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

/**
 * Parses DESIGN.md for explicit `## Overrides` rules and declared typography/UI-kit metadata.
 */
export function parseDesignMd(targetDir, explicitPath = null) {
  const filePath = findDesignMd(targetDir, explicitPath);
  const empty = {
    path: null,
    exists: false,
    allowFonts: new Set(),
    allowFlatGradients: new Set(),
    allowAllFlatGradients: false,
    allowSlopRules: new Set(),
    allowSingleTypeface: false,
    declaredMainFont: null,
    declaredDisplayFont: null,
    declaredMainWeights: [],
    declaredUiKit: null,
  };

  if (!filePath) return empty;

  const raw = fs.readFileSync(filePath, 'utf8');
  const result = { ...empty, path: filePath, exists: true };

  // Strip HTML comments before parsing overrides so example comments don't trigger overrides.
  const withoutHtmlComments = raw.replace(/<!--[\s\S]*?-->/g, '');

  const overridesMatch = withoutHtmlComments.match(/^##\s+Overrides\b[^\n]*\r?\n([\s\S]*?)(?=^##\s+|(?![\s\S]))/im);
  if (overridesMatch) {
    const block = overridesMatch[1];
    const lines = block.split(/\r?\n/);
    for (const line of lines) {
      const bullet = line.match(/^\s*[-*]\s*([a-z0-9-]+)\s*:\s*(.+?)\s*$/i);
      if (!bullet) continue;
      const key = bullet[1].toLowerCase();
      const val = bullet[2].replace(/^['"`]|['"`]$/g, '').trim();
      if (!val || val.toLowerCase() === 'none') continue;

      if (key === 'allow-font') {
        for (const item of val.split(',')) {
          const clean = item.trim().toLowerCase();
          if (clean) result.allowFonts.add(clean);
        }
      } else if (key === 'allow-flat-gradient') {
        for (const item of val.split(',')) {
          const clean = item.trim().toLowerCase();
          if (clean === 'all' || clean === '*' || clean === 'true') {
            result.allowAllFlatGradients = true;
          } else if (clean) {
            result.allowFlatGradients.add(clean);
          }
        }
      } else if (key === 'allow-slop-rule') {
        for (const item of val.split(',')) {
          const clean = item.trim().toLowerCase();
          if (clean) result.allowSlopRules.add(clean);
        }
      } else if (key === 'allow-single-typeface') {
        if (val.toLowerCase() === 'true' || val.toLowerCase() === 'yes') {
          result.allowSingleTypeface = true;
        }
      }
    }
  }

  // Optional typography metadata extraction
  const mainMatch = withoutHtmlComments.match(/Main Typeface\s*[:|]\s*`?([^`\n|]+)`?/i);
  if (mainMatch) result.declaredMainFont = mainMatch[1].trim();

  const displayMatch = withoutHtmlComments.match(/Display Typeface\s*[:|]\s*`?([^`\n|]+)`?/i);
  if (displayMatch) result.declaredDisplayFont = displayMatch[1].trim();

  const weightsMatch = withoutHtmlComments.match(/Main Weights\s*[:|]\s*([^\n]+)/i);
  if (weightsMatch) {
    const nums = weightsMatch[1].match(/\b[1-9]00\b/g) || [];
    result.declaredMainWeights = [...new Set(nums.map(Number))];
  }

  const kitMatch = withoutHtmlComments.match(/UI_KIT\s*[:|=]\s*`?([^`\n|]+)`?/i);
  if (kitMatch) result.declaredUiKit = kitMatch[1].trim();

  return result;
}
