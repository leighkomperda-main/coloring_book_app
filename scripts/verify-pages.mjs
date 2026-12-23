import { BUILTIN_PAGES, CATEGORIES } from '../src/pages/index.js';
import { generateIdeaSvg, IDEA_PRESETS } from '../src/parent/ideaGenerator.js';

let errors = 0;
const ids = new Set();
const catCounts = {};
let detailedCount = 0;

for (const page of BUILTIN_PAGES) {
  if (!page.id || ids.has(page.id)) {
    console.error(`Duplicate or missing id: ${page.id}`);
    errors++;
  }
  ids.add(page.id);
  catCounts[page.category] = (catCounts[page.category] || 0) + 1;
  if (page.detailed) detailedCount++;

  if (!page.title || !page.svg) {
    console.error(`Missing title or svg on ${page.id}`);
    errors++;
    continue;
  }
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
  for (const tag of ['g', 'svg']) {
    const opens = (page.svg.match(new RegExp(`<${tag}(\\s|>)`, 'g')) || []).length;
    const closes = (page.svg.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (opens !== closes) {
      console.error(`Unbalanced <${tag}> in ${page.id}: open=${opens}, close=${closes}`);
      errors++;
    }
  }
}

// Verify all 8 Magic Idea Maker presets + 2 extra prompts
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

console.log(`Total built-in pages: ${BUILTIN_PAGES.length} (detailed: ${detailedCount})`);
console.log(`Categories (${CATEGORIES.length}):`, catCounts);
console.log(`Magic Idea Maker test prompts verified: ${ideaPrompts.length}`);

if (BUILTIN_PAGES.length !== 72) {
  console.error(`Expected 72 pages, got ${BUILTIN_PAGES.length}`);
  errors++;
}
if (detailedCount !== 20) {
  console.error(`Expected 20 detailed pages, got ${detailedCount}`);
  errors++;
}

if (errors > 0) {
  console.error(`Page verification FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('Page verification PASSED!');
