import { UNICORN_PAGES } from './unicorns.js';
import { DOLLHOUSE_PAGES } from './dollhouse.js';
import { OCEAN_PAGES } from './ocean.js';
import { ANIMAL_PAGES } from './animals.js';
import { PRINCESS_TREAT_PAGES } from './princessTreats.js';
import { FREE_DRAW_PAGES } from './freeDraw.js';
import { DETAILED_PAGES } from './detailedPages.js';

export const CATEGORIES = [
  {
    id: 'all',
    label: 'All',
    title: 'All Pages',
    bg: 'linear-gradient(180deg, #ff7eb6 0%, #ffd166 50%, #4de8c2 100%)',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="24,5 29.5,17 42.5,18.2 32.5,27 35.5,40 24,33 12.5,40 15.5,27 5.5,18.2 18.5,17" fill="#FFFDF6" stroke="#1a1a2e" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="20" cy="23" r="2.2" fill="#1a1a2e"/>
      <circle cx="28" cy="23" r="2.2" fill="#1a1a2e"/>
      <path d="M20 28 Q24 31.5 28 28" fill="none" stroke="#1a1a2e" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'unicorns',
    label: 'Unicorns',
    title: 'Unicorns',
    bg: 'linear-gradient(180deg, #ff85c0 0%, #e040fb 100%)',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="24,4 30,17 22,19" fill="#FFD600" stroke="#1a1a2e" stroke-width="2.6" stroke-linejoin="round"/>
      <circle cx="15" cy="20" r="6" fill="#7DD3FC" stroke="#1a1a2e" stroke-width="2.4"/>
      <ellipse cx="26" cy="28" rx="13" ry="11" fill="#FFFFFF" stroke="#1a1a2e" stroke-width="2.8"/>
      <circle cx="30" cy="25" r="2.4" fill="#1a1a2e"/>
      <ellipse cx="22" cy="31" rx="3.4" ry="2" fill="#FF99C8"/>
    </svg>`
  },
  {
    id: 'dollhouse',
    label: 'Dollhouse',
    title: 'Dollhouse Kitties',
    bg: 'linear-gradient(180deg, #c084fc 0%, #7c3aed 100%)',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="10,20 11,8 21,16" fill="#FFFFFF" stroke="#1a1a2e" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="38,20 37,8 27,16" fill="#FFFFFF" stroke="#1a1a2e" stroke-width="2.6" stroke-linejoin="round"/>
      <rect x="9" y="16" width="30" height="25" rx="6" fill="#FFFFFF" stroke="#1a1a2e" stroke-width="2.8"/>
      <path d="M19 41 L19 31 A5 5 0 0 1 29 31 L29 41 Z" fill="#FF6BB5" stroke="#1a1a2e" stroke-width="2.4"/>
      <circle cx="17" cy="24" r="2.4" fill="#1a1a2e"/>
      <circle cx="31" cy="24" r="2.4" fill="#1a1a2e"/>
    </svg>`
  },
  {
    id: 'ocean',
    label: 'Ocean',
    title: 'Ocean Explorers',
    bg: 'linear-gradient(180deg, #22d3ee 0%, #0284c7 100%)',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="22" r="13" fill="#FFD166" stroke="#1a1a2e" stroke-width="2.8"/>
      <path d="M10 30 Q8 42 17 37 Q22 44 26 37 Q32 44 38 35" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <circle cx="19" cy="21" r="2.4" fill="#1a1a2e"/>
      <circle cx="29" cy="21" r="2.4" fill="#1a1a2e"/>
      <path d="M20 26 Q24 29 28 26" fill="none" stroke="#1a1a2e" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'animals',
    label: 'Animals',
    title: 'Cute Animals',
    bg: 'linear-gradient(180deg, #ffe066 0%, #f59e0b 100%)',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="14" cy="19" rx="5" ry="9" fill="#E0A472" stroke="#1a1a2e" stroke-width="2.4"/>
      <ellipse cx="34" cy="19" rx="5" ry="9" fill="#E0A472" stroke="#1a1a2e" stroke-width="2.4"/>
      <circle cx="24" cy="25" r="13" fill="#FFFFFF" stroke="#1a1a2e" stroke-width="2.8"/>
      <circle cx="19" cy="23" r="2.3" fill="#1a1a2e"/>
      <circle cx="29" cy="23" r="2.3" fill="#1a1a2e"/>
      <ellipse cx="24" cy="28" rx="3.5" ry="2.4" fill="#1a1a2e"/>
    </svg>`
  },
  {
    id: 'princess-treats',
    label: 'Treats',
    title: 'Princess & Treats',
    bg: 'linear-gradient(180deg, #ff7979 0%, #ec4899 100%)',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M8 34 L6 16 L18 24 L24 10 L30 24 L42 16 L40 34 Z" fill="#FFD600" stroke="#1a1a2e" stroke-width="2.8" stroke-linejoin="round"/>
      <circle cx="24" cy="28" r="3" fill="#FF3E96"/>
      <circle cx="14" cy="28" r="2.5" fill="#38B6FF"/>
      <circle cx="34" cy="28" r="2.5" fill="#4DE8C2"/>
    </svg>`
  },
  {
    id: 'custom',
    label: 'My Pages',
    title: 'Free Draw & My Pages',
    bg: 'linear-gradient(180deg, #6ee7b7 0%, #059669 100%)',
    icon: `<svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M10 38 L14 26 L31 9 L39 17 L22 34 Z" fill="#FFD600" stroke="#1a1a2e" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M10 38 L14 26 L22 34 Z" fill="#FFD1A9" stroke="#1a1a2e" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="27" y1="13" x2="35" y2="21" stroke="#1a1a2e" stroke-width="2.4"/>
    </svg>`
  }
];

export const BUILTIN_PAGES = [
  ...UNICORN_PAGES,
  ...DETAILED_PAGES.filter((p) => p.category === 'unicorns'),
  ...DOLLHOUSE_PAGES,
  ...DETAILED_PAGES.filter((p) => p.category === 'dollhouse'),
  ...OCEAN_PAGES,
  ...DETAILED_PAGES.filter((p) => p.category === 'ocean'),
  ...ANIMAL_PAGES,
  ...DETAILED_PAGES.filter((p) => p.category === 'animals'),
  ...PRINCESS_TREAT_PAGES,
  ...DETAILED_PAGES.filter((p) => p.category === 'princess-treats'),
  ...FREE_DRAW_PAGES
];
