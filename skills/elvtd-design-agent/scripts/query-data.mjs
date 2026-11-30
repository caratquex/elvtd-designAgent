#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseCliArgs } from './lib/scan.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FONTS_PATH = path.resolve(__dirname, '../data/fonts.json');
const RHYTHM_PATH = path.resolve(__dirname, '../data/rhythm-patterns.json');

const fontsData = JSON.parse(fs.readFileSync(FONTS_PATH, 'utf8'));
const rhythmData = JSON.parse(fs.readFileSync(RHYTHM_PATH, 'utf8'));

function scoreMatch(item, query) {
  if (!query) return 1;
  const q = query.toLowerCase();
  const hay = JSON.stringify(item).toLowerCase();
  if (hay.includes(q)) return 10;
  const terms = q.split(/\s+/).filter(Boolean);
  let score = 0;
  for (const t of terms) {
    if (hay.includes(t)) score += 3;
  }
  return score;
}

const { flags } = parseCliArgs(process.argv.slice(2));

if (flags.banned) {
  if (flags.json) {
    console.log(JSON.stringify(fontsData.bannedDefaults, null, 2));
  } else {
    console.log('Banned default fonts (unless explicitly overridden in DESIGN.md):');
    for (const b of fontsData.bannedDefaults) {
      console.log(`  - ${b.family}: ${b.reason}`);
    }
  }
  process.exit(0);
}

if (flags.list || (!flags.fonts && !flags.rhythm)) {
  const summary = {
    bannedDefaults: fontsData.bannedDefaults.map((b) => b.family),
    fontPairings: fontsData.pairings.map((p) => ({
      id: p.id,
      mood: p.mood,
      main: `${p.main.family} [${p.main.weights.join(',')}]`,
      display: p.display.family,
      accent: p.optionalAccent?.family || null,
    })),
    pageRhythmRoles: Object.keys(rhythmData.roles),
    pageRhythmCadences: rhythmData.cadences.map((c) => ({
      id: c.id,
      name: c.name,
      steps: c.sequence.length,
    })),
  };

  if (flags.json) {
    console.log(JSON.stringify(summary, null, 2));
  } else {
    console.log('Font Pairings:');
    for (const p of summary.fontPairings) {
      console.log(`  - ${p.id} (${p.mood}): Main=${p.main} | Display=${p.display}${p.accent ? ` | Accent=${p.accent}` : ''}`);
    }
    console.log('\nPage Rhythm Cadences:');
    for (const c of summary.pageRhythmCadences) {
      console.log(`  - ${c.id}: ${c.name} (${c.steps} sections)`);
    }
  }
  process.exit(0);
}

const result = {};

if (flags.fonts) {
  const q = typeof flags.fonts === 'string' ? flags.fonts : '';
  const matches = fontsData.pairings
    .map((p) => ({ item: p, score: scoreMatch(p, q) }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((m) => m.item);
  result.fonts = matches;
}

if (flags.rhythm) {
  const q = typeof flags.rhythm === 'string' ? flags.rhythm : '';
  const matches = rhythmData.cadences
    .map((c) => ({ item: c, score: scoreMatch(c, q) }))
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((m) => m.item);
  result.cadences = matches;
  result.roles = rhythmData.roles;
  result.layoutArchetypes = rhythmData.layoutArchetypes;
}

if (flags.json) {
  console.log(JSON.stringify(result, null, 2));
} else {
  if (result.fonts) {
    console.log(`Matching Font Pairings (${result.fonts.length}):`);
    for (const p of result.fonts) {
      console.log(`\n  [${p.id}] mood=${p.mood}`);
      console.log(`    Main: ${p.main.family} (${p.main.weights.join(', ')})`);
      console.log(`    Display: ${p.display.family} — ${p.display.roleNote}`);
      if (p.optionalAccent) {
        console.log(`    Accent: ${p.optionalAccent.family} — ${p.optionalAccent.roleNote}`);
      }
      console.log(`    Google Fonts: https://fonts.googleapis.com/css2?family=${p.main.googleFontsQuery}&family=${p.display.googleFontsQuery}&display=swap`);
    }
  }
  if (result.cadences) {
    console.log(`\nMatching Page Rhythm Cadences (${result.cadences.length}):`);
    for (const c of result.cadences) {
      console.log(`\n  [${c.id}] ${c.name}`);
      c.sequence.forEach((step, idx) => {
        console.log(`    ${idx + 1}. role=${step.role} | layout=${step.layout} — ${step.notes}`);
      });
    }
  }
}
