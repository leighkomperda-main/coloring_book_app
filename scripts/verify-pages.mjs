import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUILTIN_PAGES, CATEGORIES } from '../src/pages/index.js';
import { generateIdeaSvg, IDEA_PRESETS } from '../src/parent/ideaGenerator.js';
import { AI_PROVIDERS, GEMINI_MODELS, buildColoringPrompt, sanitizeAiSvg } from '../src/parent/aiGenerator.js';
import { PATTERN_DEFS } from '../src/engine/assets.js';
import { PalmGuard, isPalmContact, isStylusEraser } from '../src/engine/palmGuard.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const pagesDir = path.join(rootDir, 'public', 'pages');

let errors = 0;
const ids = new Set();
const catCounts = {};
let detailedCount = 0;
let pngCount = 0;
let svgCount = 0;

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

for (const page of BUILTIN_PAGES) {
  if (!page.id || ids.has(page.id)) {
    console.error(`Duplicate or missing id: ${page.id}`);
    errors++;
  }
  ids.add(page.id);
  catCounts[page.category] = (catCounts[page.category] || 0) + 1;
  if (page.detailed) detailedCount++;

  if (!page.title) {
    console.error(`Missing title on ${page.id}`);
    errors++;
    continue;
  }

  if (page.dataUrl) {
    pngCount++;
    const rel = page.dataUrl.replace(/^\.\//, '');
    const fullPath = path.join(rootDir, 'public', rel);
    if (!fs.existsSync(fullPath)) {
      console.error(`Missing PNG file for ${page.id}: ${fullPath}`);
      errors++;
      continue;
    }
    const buf = fs.readFileSync(fullPath);
    if (buf.length < 5000 || buf.length > 300 * 1024) {
      console.error(`PNG size out of bounds for ${page.id}: ${buf.length} bytes`);
      errors++;
    }
    if (!buf.subarray(0, 8).equals(PNG_SIG)) {
      console.error(`Invalid PNG signature for ${page.id}`);
      errors++;
    } else {
      const width = buf.readUInt32BE(16);
      const height = buf.readUInt32BE(20);
      if (width !== 1200 || height !== 840) {
        console.error(`Bad PNG dimensions for ${page.id}: ${width}x${height} (expected 1200x840)`);
        errors++;
      }
    }
    continue;
  }

  if (!page.svg) {
    console.error(`Missing svg and dataUrl on ${page.id}`);
    errors++;
    continue;
  }
  svgCount++;
  if (!page.svg.includes('viewBox="0 0 1200 840"')) {
    console.error(`Bad viewBox on ${page.id}`);
    errors++;
  }
  if (/\bNaN\b|\bundefined\b/.test(page.svg)) {
    console.error(`Found NaN or undefined in ${page.id}`);
    errors++;
  }
  if (!page.svg.trim().startsWith('<svg') || !page.svg.trim().endsWith('</svg>')) {
    console.error(`Malformed SVG wrapper on ${page.id}`);
    errors++;
  }
  if (page.category !== 'custom' && page.svg.length < 1800) {
    console.error(`Themed SVG looks too sparse on ${page.id}: ${page.svg.length} chars`);
    errors++;
  }
  for (const tag of ['g', 'svg']) {
    const opens = (page.svg.match(new RegExp(`<${tag}(\\s|>)`, 'g')) || []).length;
    const closes = (page.svg.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (opens !== closes) {
      console.error(`Unbalanced <${tag}> in ${page.id}: open=${opens}, close=${closes}`);
      errors++;
    }
  }
}

// Verify offline Magic Idea Maker presets
const ideaPrompts = [
  ...IDEA_PRESETS.map((p) => p.prompt),
  'a space kitty flying a rocket to the moon with stars',
  'a puppy and a bunny in a sunny garden with flowers and music'
];
for (let i = 0; i < ideaPrompts.length; i++) {
  const res = generateIdeaSvg({ prompt: ideaPrompts[i], detail: i % 2 === 0 ? 'detailed' : 'simple', seed: i + 1 });
  if (!res.svg.includes('viewBox="0 0 1200 840"') || /\bNaN\b|\bundefined\b/.test(res.svg)) {
    console.error(`Invalid idea SVG for prompt: ${ideaPrompts[i]}`);
    errors++;
  }
}

// Verify AI generator helpers & sanitizer
if (AI_PROVIDERS.length < 4 || GEMINI_MODELS.length < 3) {
  console.error('Expected AI_PROVIDERS (>=4) and GEMINI_MODELS (>=3)');
  errors++;
}
const promptCheck = buildColoringPrompt('a corgi astronaut on Saturn', 'detailed');
if (!promptCheck.includes('NO shading') || !promptCheck.includes('corgi astronaut')) {
  console.error('buildColoringPrompt missing expected rules or subject');
  errors++;
}
const dirtySvg = '<svg viewBox="0 0 1200 840" onload="alert(1)"><script>alert(2)</script><circle cx="600" cy="420" r="100" onclick="bad()"/></svg>';
const cleanSvg = sanitizeAiSvg(dirtySvg);
if (/<script|onload=|onclick=/i.test(cleanSvg)) {
  console.error('sanitizeAiSvg failed to strip unsafe script/handlers!');
  errors++;
}

// Verify all 44 seamless procedural patterns exist with unique IDs and explicit case handlers
const assetsSrc = fs.readFileSync(path.join(rootDir, 'src', 'engine', 'assets.js'), 'utf8');
const patternIds = new Set();
for (const pat of PATTERN_DEFS) {
  if (!pat.id || patternIds.has(pat.id)) {
    console.error(`Duplicate or missing pattern id: ${pat.id}`);
    errors++;
  }
  patternIds.add(pat.id);
  if (!pat.name || !pat.previewColor) {
    console.error(`Missing name or previewColor on pattern ${pat.id}`);
    errors++;
  }
  if (!assetsSrc.includes(`case '${pat.id}':`)) {
    console.error(`Pattern ${pat.id} is missing an explicit switch case in src/engine/assets.js`);
    errors++;
  }
}
if (PATTERN_DEFS.length !== 44) {
  console.error(`Expected 44 patterns, got ${PATTERN_DEFS.length}`);
  errors++;
}

// Verify PalmGuard unit tests (Smart Auto + Pen-Only Lock + stylus eraser)
const assertPalm = (cond, msg) => {
  if (!cond) {
    console.error(`PalmGuard check failed: ${msg}`);
    errors++;
  }
};
assertPalm(isPalmContact({ pointerType: 'touch', width: 48, height: 44 }) === true, 'large touch should be palm');
assertPalm(isPalmContact({ pointerType: 'touch', width: 14, height: 14 }) === false, 'normal finger should not be palm');
assertPalm(isPalmContact({ pointerType: 'touch', width: 1, height: 1 }) === false, 'uncalibrated 1x1 touch should not be palm');
assertPalm(isPalmContact({ pointerType: 'pen', width: 80, height: 80 }) === false, 'pen should never be palm');
assertPalm(isPalmContact({ pointerType: 'mouse', width: 80, height: 80 }) === false, 'mouse should never be palm');
assertPalm(isStylusEraser({ pointerType: 'pen', button: 5, buttons: 0 }) === true, 'pen button 5 should be eraser');
assertPalm(isStylusEraser({ pointerType: 'pen', button: 0, buttons: 32 }) === true, 'pen buttons&32 should be eraser');
assertPalm(isStylusEraser({ pointerType: 'pen', button: 0, buttons: 1 }) === false, 'normal pen tip should not be eraser');

{
  const g = new PalmGuard('smart');
  assertPalm(g.evaluateDown({ pointerId: 1, pointerType: 'touch', width: 52, height: 48 }, null, 100).allow === false, 'smart rejects palm down');
  g.onUpOrCancel({ pointerId: 1, pointerType: 'touch' }, 120);
  assertPalm(g.evaluateDown({ pointerId: 2, pointerType: 'touch', width: 14, height: 14 }, null, 200).allow === true, 'smart allows normal finger');
  g.onUpOrCancel({ pointerId: 2, pointerType: 'touch' }, 250);
  // Pen hover triggers cooldown
  g.onHoverMove({ pointerType: 'pen' }, 500);
  assertPalm(g.evaluateDown({ pointerId: 3, pointerType: 'touch', width: 12, height: 12 }, null, 900).allow === false, 'smart blocks touch during pen cooldown');
  g.onUpOrCancel({ pointerId: 3, pointerType: 'touch' }, 920);
  assertPalm(g.evaluateDown({ pointerId: 4, pointerType: 'touch', width: 12, height: 12 }, null, 3100).allow === true, 'smart allows touch after cooldown expires');
  g.onUpOrCancel({ pointerId: 4, pointerType: 'touch' }, 3120);
  // Pen preemption within 350ms
  const activeTouch = { pointerId: 5, pointerType: 'touch', startTime: 4000 };
  const preemptDec = g.evaluateDown({ pointerId: 6, pointerType: 'pen', width: 1, height: 1 }, activeTouch, 4120);
  assertPalm(preemptDec.allow === true && preemptDec.preemptTouch === true, 'pen preempts recent accidental touch');
  g.onUpOrCancel({ pointerId: 6, pointerType: 'pen' }, 4200);
  // Touch blooming to palm during move
  const g2 = new PalmGuard('smart');
  g2.evaluateDown({ pointerId: 10, pointerType: 'touch', width: 14, height: 14 }, null, 100);
  const bloomDec = g2.evaluateMove(
    { pointerId: 10, pointerType: 'touch', width: 52, height: 48 },
    { pointerId: 10, pointerType: 'touch', startTime: 100 },
    180
  );
  assertPalm(bloomDec.cancelAsPalm === true, 'blooming touch cancels as palm');
  // 3-finger hand rest cluster cancels recent touch
  const g3 = new PalmGuard('smart');
  g3.evaluateDown({ pointerId: 1, pointerType: 'touch', width: 14, height: 14 }, null, 100);
  g3.evaluateDown({ pointerId: 2, pointerType: 'touch', width: 14, height: 14 }, { pointerId: 1, pointerType: 'touch', startTime: 100 }, 120);
  const clusterDec = g3.evaluateDown({ pointerId: 3, pointerType: 'touch', width: 14, height: 14 }, { pointerId: 1, pointerType: 'touch', startTime: 100 }, 140);
  assertPalm(clusterDec.allow === false && clusterDec.cancelActiveTouch === true, '3-finger cluster rejects and cancels recent touch');
  // Pen-Only mode
  const gp = new PalmGuard('pen-only');
  assertPalm(gp.evaluateDown({ pointerId: 1, pointerType: 'mouse' }, null, 100).allow === true, 'pen-only allows mouse');
  assertPalm(gp.evaluateDown({ pointerId: 2, pointerType: 'pen' }, null, 110).allow === true, 'pen-only allows pen');
  gp.onUpOrCancel({ pointerId: 2, pointerType: 'pen' }, 120);
  const b1 = gp.evaluateDown({ pointerId: 3, pointerType: 'touch', width: 12, height: 12 }, null, 200);
  gp.onUpOrCancel({ pointerId: 3, pointerType: 'touch' }, 210);
  const b2 = gp.evaluateDown({ pointerId: 4, pointerType: 'touch', width: 12, height: 12 }, null, 400);
  gp.onUpOrCancel({ pointerId: 4, pointerType: 'touch' }, 410);
  const b3 = gp.evaluateDown({ pointerId: 5, pointerType: 'touch', width: 12, height: 12 }, null, 600);
  assertPalm(!b1.allow && !b1.notifyPenOnly && !b2.allow && !b2.notifyPenOnly && !b3.allow && b3.notifyPenOnly, 'pen-only blocks touch and notifies on 3rd tap');
}

console.log(`Total built-in pages: ${BUILTIN_PAGES.length} (PNG: ${pngCount}, SVG: ${svgCount}, detailed: ${detailedCount})`);
console.log(`Patterns verified: ${PATTERN_DEFS.length}`);
console.log(`PalmGuard unit tests: PASSED`);
console.log(`Categories (${CATEGORIES.length}):`, catCounts);
console.log(`Magic Idea Maker prompts verified: ${ideaPrompts.length} + AI helpers OK`);
console.log(`Pages dir exists: ${fs.existsSync(pagesDir)}`);

if (BUILTIN_PAGES.length !== 72) {
  console.error(`Expected 72 pages, got ${BUILTIN_PAGES.length}`);
  errors++;
}
if (pngCount !== 12) {
  console.error(`Expected 12 PNG pages, got ${pngCount}`);
  errors++;
}
if (detailedCount < 24) {
  console.error(`Expected >=24 detailed pages, got ${detailedCount}`);
  errors++;
}

if (errors > 0) {
  console.error(`Page verification FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('Page verification PASSED!');
