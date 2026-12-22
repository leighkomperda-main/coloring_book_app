import { BUILTIN_PAGES, CATEGORIES } from '../src/pages/index.js';

let errors = 0;
const ids = new Set();
const catCounts = {};

for (const page of BUILTIN_PAGES) {
  if (!page.id || ids.has(page.id)) {
    console.error(`Duplicate or missing id: ${page.id}`);
    errors++;
  }
  ids.add(page.id);
  catCounts[page.category] = (catCounts[page.category] || 0) + 1;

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
  // Check tag balance roughly via open/close count for known tags
  for (const tag of ['g', 'svg']) {
    const opens = (page.svg.match(new RegExp(`<${tag}(\\s|>)`, 'g')) || []).length;
    const closes = (page.svg.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (opens !== closes) {
      console.error(`Unbalanced <${tag}> in ${page.id}: open=${opens}, close=${closes}`);
      errors++;
    }
  }
}

console.log(`Total built-in pages: ${BUILTIN_PAGES.length}`);
console.log(`Categories (${CATEGORIES.length}):`, catCounts);

if (BUILTIN_PAGES.length !== 52) {
  console.error(`Expected 52 pages, got ${BUILTIN_PAGES.length}`);
  errors++;
}

if (errors > 0) {
  console.error(`Page verification FAILED with ${errors} error(s).`);
  process.exit(1);
}
console.log('Page verification PASSED!');
