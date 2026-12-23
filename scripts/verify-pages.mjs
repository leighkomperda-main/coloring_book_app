import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUILTIN_PAGES, CATEGORIES } from '../src/pages/index.js';
import { generateIdeaSvg, IDEA_PRESETS } from '../src/parent/ideaGenerator.js';
import { AI_PROVIDERS, GEMINI_MODELS, buildColoringPrompt, sanitizeAiSvg } from '../src/parent/aiGenerator.js';
import { PATTERN_DEFS } from '../src/engine/assets.js';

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

console.log(`Total built-in pages: ${BUILTIN_PAGES.length} (PNG: ${pngCount}, SVG: ${svgCount}, detailed: ${detailedCount})`);
console.log(`Patterns verified: ${PATTERN_DEFS.length}`);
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
