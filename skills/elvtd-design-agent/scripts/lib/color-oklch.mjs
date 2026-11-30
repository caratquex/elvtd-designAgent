/**
 * Color parsing and exact OKLCH lightness computation (sRGB -> Linear sRGB -> OKLab L).
 * Zero external dependencies.
 */

const NAMED_COLORS = {
  black: '#000000',
  white: '#ffffff',
  red: '#ff0000',
  green: '#008000',
  blue: '#0000ff',
  yellow: '#ffff00',
  cyan: '#00ffff',
  aqua: '#00ffff',
  magenta: '#ff00ff',
  fuchsia: '#ff00ff',
  gray: '#808080',
  grey: '#808080',
  silver: '#c0c0c0',
  navy: '#000080',
  teal: '#008080',
  purple: '#800080',
  orange: '#ffa500',
  pink: '#ffc0cb',
  indigo: '#4b0082',
  violet: '#ee82ee',
};

// Standard Tailwind CSS palette hexes for static utility gradient analysis
const TW_PALETTE = {
  slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617' },
  gray: { 50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5db', 400: '#9ca3af', 500: '#6b7280', 600: '#4b5563', 700: '#374151', 800: '#1f2937', 900: '#111827', 950: '#030712' },
  zinc: { 50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8', 400: '#a1a1aa', 500: '#71717a', 600: '#52525b', 700: '#3f3f46', 800: '#27272a', 900: '#18181b', 950: '#09090b' },
  neutral: { 50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4', 400: '#a3a3a3', 500: '#737373', 600: '#525252', 700: '#404040', 800: '#262626', 900: '#171717', 950: '#0a0a0a' },
  stone: { 50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a8a29e', 500: '#78716c', 600: '#57534e', 700: '#44403c', 800: '#292524', 900: '#1c1917', 950: '#0c0a09' },
  red: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a' },
  orange: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12', 950: '#431407' },
  amber: { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f', 950: '#451a03' },
  yellow: { 50: '#fefce8', 100: '#fef9c3', 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308', 600: '#ca8a04', 700: '#a16207', 800: '#854d0e', 900: '#713f12', 950: '#422006' },
  lime: { 50: '#f7fee7', 100: '#ecfccb', 200: '#d9f99d', 300: '#bef264', 400: '#a3e635', 500: '#84cc16', 600: '#65a30d', 700: '#4d7c0f', 800: '#3f6212', 900: '#365314', 950: '#1a2e05' },
  green: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e', 600: '#16a34a', 700: '#15803d', 800: '#166534', 900: '#14532d', 950: '#052e16' },
  emerald: { 50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b', 950: '#022c22' },
  teal: { 50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a', 950: '#042f2e' },
  cyan: { 50: '#ecfeff', 100: '#cffafe', 200: '#a5f3fc', 300: '#67e8f9', 400: '#22d3ee', 500: '#06b6d4', 600: '#0891b2', 700: '#0e7490', 800: '#155e75', 900: '#164e63', 950: '#083344' },
  sky: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e', 950: '#082f49' },
  blue: { 50: '#eff6ff', 100: '#dbeafe', 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6', 600: '#2563eb', 700: '#1d4ed8', 800: '#1e40af', 900: '#1e3a8a', 950: '#172554' },
  indigo: { 50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81', 950: '#1e1b4b' },
  violet: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95', 950: '#2e1065' },
  purple: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87', 950: '#3b0764' },
  fuchsia: { 50: '#fdf4ff', 100: '#fae8ff', 200: '#f5d0fe', 300: '#f0abfc', 400: '#e879f9', 500: '#d946ef', 600: '#c026d3', 700: '#a21caf', 800: '#86198f', 900: '#701a75', 950: '#4a044e' },
  pink: { 50: '#fdf2f8', 100: '#fce7f3', 200: '#fbcfe8', 300: '#f9a8d4', 400: '#f472b6', 500: '#ec4899', 600: '#db2777', 700: '#be185d', 800: '#9d174d', 900: '#831843', 950: '#500724' },
  rose: { 50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337', 950: '#4c0519' },
};

function srgbToLinear(c) {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/**
 * Converts 0..1 sRGB channels to OKLab Lightness L (0..1).
 */
export function rgbToOklchLightness(r, g, b) {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);

  const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
  const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
  const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  return 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
}

function hslToRgb(hDeg, sPct, lPct) {
  const h = ((hDeg % 360) + 360) % 360;
  const s = Math.max(0, Math.min(100, sPct)) / 100;
  const l = Math.max(0, Math.min(100, lPct)) / 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r1 = 0, g1 = 0, b1 = 0;
  if (h < 60) [r1, g1, b1] = [c, x, 0];
  else if (h < 120) [r1, g1, b1] = [x, c, 0];
  else if (h < 180) [r1, g1, b1] = [0, c, x];
  else if (h < 240) [r1, g1, b1] = [0, x, c];
  else if (h < 300) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  return [r1 + m, g1 + m, b1 + m];
}

function parseHex(hex) {
  const clean = hex.slice(1).trim();
  if (clean.length === 3 || clean.length === 4) {
    const r = parseInt(clean[0] + clean[0], 16) / 255;
    const g = parseInt(clean[1] + clean[1], 16) / 255;
    const b = parseInt(clean[2] + clean[2], 16) / 255;
    const a = clean.length === 4 ? parseInt(clean[3] + clean[3], 16) / 255 : 1;
    return { r, g, b, a };
  }
  if (clean.length === 6 || clean.length === 8) {
    const r = parseInt(clean.slice(0, 2), 16) / 255;
    const g = parseInt(clean.slice(2, 4), 16) / 255;
    const b = parseInt(clean.slice(4, 6), 16) / 255;
    const a = clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1;
    return { r, g, b, a };
  }
  return null;
}

/**
 * Parses a CSS color string or Tailwind color token and returns its OKLCH Lightness (0..1) and alpha, or null.
 */
export function parseColorLightness(token, cssVars = new Map(), depth = 0) {
  if (!token || depth > 5) return null;
  let s = token.trim();
  if (!s) return null;

  // Strip trailing stop percentages like "50%" or "20% 80%"
  s = s.replace(/\s+\d+(\.\d+)?%(\s+\d+(\.\d+)?%)?$/i, '').trim();

  // Resolve CSS var(--name, fallback)
  const varMatch = s.match(/^var\(\s*(--[a-z0-9-_]+)\s*(?:,\s*([^)]+))?\)$/i);
  if (varMatch) {
    const resolved = cssVars.get(varMatch[1]);
    if (resolved) return parseColorLightness(resolved, cssVars, depth + 1);
    if (varMatch[2]) return parseColorLightness(varMatch[2], cssVars, depth + 1);
    return null;
  }

  const lower = s.toLowerCase();
  if (lower === 'transparent') return null;
  if (NAMED_COLORS[lower]) {
    return parseColorLightness(NAMED_COLORS[lower], cssVars, depth + 1);
  }

  if (lower.startsWith('#')) {
    const rgb = parseHex(lower);
    if (!rgb || rgb.a < 0.05) return null;
    return { L: rgbToOklchLightness(rgb.r, rgb.g, rgb.b), a: rgb.a, source: s };
  }

  const oklchMatch = lower.match(/^oklch\(\s*([\d.]+)(%?)/);
  if (oklchMatch) {
    let L = parseFloat(oklchMatch[1]);
    if (oklchMatch[2] === '%') L /= 100;
    const alphaMatch = lower.match(/\/\s*([\d.]+)(%?)\s*\)$/);
    let a = 1;
    if (alphaMatch) {
      a = parseFloat(alphaMatch[1]);
      if (alphaMatch[2] === '%') a /= 100;
    }
    if (a < 0.05) return null;
    return { L: Math.max(0, Math.min(1, L)), a, source: s };
  }

  const oklabMatch = lower.match(/^oklab\(\s*([\d.]+)(%?)/);
  if (oklabMatch) {
    let L = parseFloat(oklabMatch[1]);
    if (oklabMatch[2] === '%') L /= 100;
    return { L: Math.max(0, Math.min(1, L)), a: 1, source: s };
  }

  const rgbMatch = lower.match(/^rgba?\(\s*([\d.]+%?)\s*[,\s]\s*([\d.]+%?)\s*[,\s]\s*([\d.]+%?)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
  if (rgbMatch) {
    const ch = (v) => (v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v) / 255);
    let a = 1;
    if (rgbMatch[4]) {
      a = rgbMatch[4].endsWith('%') ? parseFloat(rgbMatch[4]) / 100 : parseFloat(rgbMatch[4]);
    }
    if (a < 0.05) return null;
    return { L: rgbToOklchLightness(ch(rgbMatch[1]), ch(rgbMatch[2]), ch(rgbMatch[3])), a, source: s };
  }

  const hslMatch = lower.match(/^hsla?\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)%\s*[,\s]\s*([\d.]+)%(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
  if (hslMatch) {
    let a = 1;
    if (hslMatch[4]) {
      a = hslMatch[4].endsWith('%') ? parseFloat(hslMatch[4]) / 100 : parseFloat(hslMatch[4]);
    }
    if (a < 0.05) return null;
    const [r, g, b] = hslToRgb(parseFloat(hslMatch[1]), parseFloat(hslMatch[2]), parseFloat(hslMatch[3]));
    return { L: rgbToOklchLightness(r, g, b), a, source: s };
  }

  return null;
}

/**
 * Resolves a Tailwind gradient stop token like `from-blue-500`, `to-pink-500/80`, `from-[#3b82f6]`, `via-white`.
 */
export function parseTailwindStopLightness(twToken, cssVars = new Map()) {
  const clean = twToken.trim().replace(/^(from|via|to)-/, '');
  const withoutOpacity = clean.split('/')[0];

  // Arbitrary hex/color syntax: [#3b82f6] or [oklch(...)]
  const bracket = withoutOpacity.match(/^\[(.+)\]$/);
  if (bracket) {
    const inner = bracket[1].replace(/_/g, ' ');
    return parseColorLightness(inner, cssVars);
  }

  if (withoutOpacity === 'black') return parseColorLightness('#000000', cssVars);
  if (withoutOpacity === 'white') return parseColorLightness('#ffffff', cssVars);
  if (withoutOpacity === 'transparent' || withoutOpacity === 'current') return null;

  const paletteMatch = withoutOpacity.match(/^([a-z]+)-(\d{2,3})$/);
  if (paletteMatch) {
    const [, colorName, shade] = paletteMatch;
    const hex = TW_PALETTE[colorName]?.[Number(shade)];
    if (hex) return parseColorLightness(hex, cssVars);
  }

  // Try matching a CSS variable like `--color-primary` or `--primary`
  const varExact = cssVars.get(`--${withoutOpacity}`) || cssVars.get(`--color-${withoutOpacity}`);
  if (varExact) return parseColorLightness(varExact, cssVars);

  return null;
}

/**
 * Collects CSS custom properties `--foo: value;` across CSS/style text.
 */
export function collectCssVariables(allText) {
  const map = new Map();
  const re = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}\n]+);/g;
  let m;
  while ((m = re.exec(allText)) !== null) {
    map.set(m[1].trim(), m[2].trim());
  }
  return map;
}

/**
 * Splits CSS function arguments at top-level commas (preserving nested parens).
 */
export function splitTopLevelCommas(str) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (ch === ',' && depth === 0) {
      parts.push(str.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(str.slice(start).trim());
  return parts;
}

/**
 * Extracts balanced CSS gradient calls (linear-gradient, radial-gradient, conic-gradient, repeating-*).
 */
export function extractCssGradients(text) {
  const results = [];
  const fnRe = /(?:repeating-)?(?:linear|radial|conic)-gradient\s*\(/gi;
  let m;
  while ((m = fnRe.exec(text)) !== null) {
    const startIdx = m.index;
    const openParenIdx = text.indexOf('(', startIdx);
    let depth = 1;
    let idx = openParenIdx + 1;
    while (idx < text.length && depth > 0) {
      if (text[idx] === '(') depth++;
      else if (text[idx] === ')') depth--;
      idx++;
    }
    if (depth === 0) {
      const fullCall = text.slice(startIdx, idx);
      const inner = text.slice(openParenIdx + 1, idx - 1);
      results.push({ fullCall, inner, offset: startIdx });
    }
  }
  return results;
}
