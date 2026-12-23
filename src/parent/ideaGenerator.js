// Offline Magic Idea Maker: composes bold, flood-fill-ready SVG coloring scenes
// from typed text ideas, 1-tap inspiration presets, or mix-and-match chips.

import {
  wrapSvg, INK, cloud, sun, hills, doubleHills, star, sparkle, heart, daisy,
  kawaiiEyes, sleepyEyes, rainbowArch, picketFence, bubbles, seaweed,
  butterfly, cupcakeBody, crown, shell, starfish, fish, musicNote
} from '../pages/svgHelpers.js';

export const HERO_CHIPS = [
  { id: 'princess', label: 'Princess' },
  { id: 'unicorn', label: 'Unicorn' },
  { id: 'mermaid', label: 'Mermaid' },
  { id: 'fairy', label: 'Fairy' },
  { id: 'kitty', label: 'Kitty' },
  { id: 'puppy', label: 'Puppy' },
  { id: 'bunny', label: 'Bunny' },
  { id: 'dinosaur', label: 'Dinosaur' },
  { id: 'bear', label: 'Bear' },
  { id: 'butterfly', label: 'Butterfly' },
  { id: 'owl', label: 'Owl' },
  { id: 'dragon', label: 'Dragon' },
  { id: 'polar-captain', label: 'Sea Captain' },
  { id: 'pirate-cat', label: 'Pirate Cat' },
  { id: 'rocket', label: 'Rocket' },
  { id: 'castle', label: 'Castle' },
  { id: 'submarine', label: 'Submarine' },
  { id: 'cake', label: 'Big Cake' }
];

export const BACKDROP_CHIPS = [
  { id: 'meadow', label: 'Meadow' },
  { id: 'castle', label: 'Castle' },
  { id: 'ocean', label: 'Ocean' },
  { id: 'night', label: 'Moon & Stars' },
  { id: 'clouds', label: 'Cloud Sky' },
  { id: 'space', label: 'Outer Space' },
  { id: 'garden', label: 'Garden' },
  { id: 'tea-party', label: 'Tea Party' },
  { id: 'candy', label: 'Candy Land' },
  { id: 'forest', label: 'Forest' }
];

export const EXTRA_CHIPS = [
  { id: 'rainbow', label: 'Rainbow' },
  { id: 'crown', label: 'Crown' },
  { id: 'balloons', label: 'Balloons' },
  { id: 'cupcakes', label: 'Cupcakes' },
  { id: 'butterflies', label: 'Butterflies' },
  { id: 'stars', label: 'Stars' },
  { id: 'hearts', label: 'Hearts' },
  { id: 'flowers', label: 'Flowers' },
  { id: 'bubbles', label: 'Bubbles' },
  { id: 'wand', label: 'Magic Wand' },
  { id: 'ice-cream', label: 'Ice Cream' },
  { id: 'treasure', label: 'Treasure' },
  { id: 'fence', label: 'Fence' },
  { id: 'music', label: 'Music' }
];

export const IDEA_PRESETS = [
  {
    label: 'Princess & Unicorn Castle',
    prompt: 'a princess and a unicorn at a rainbow castle with butterflies',
    category: 'unicorns'
  },
  {
    label: 'Mermaid Ocean Party',
    prompt: 'a mermaid and a kitty in the ocean with bubbles and starfish',
    category: 'ocean'
  },
  {
    label: 'Space Kitty Rocket',
    prompt: 'a kitty in space with a rocket and stars',
    category: 'dollhouse'
  },
  {
    label: 'Fairy Butterfly Garden',
    prompt: 'a fairy and a butterfly in a flower garden with a wand',
    category: 'princess-treats'
  },
  {
    label: 'Pirate Cat Treasure Reef',
    prompt: 'a pirate cat and a submarine in the ocean with treasure',
    category: 'ocean'
  },
  {
    label: 'Dinosaur Birthday Party',
    prompt: 'a dinosaur and a big cake at a tea party with balloons',
    category: 'animals'
  },
  {
    label: 'Sleepy Bear & Moon',
    prompt: 'a bear and an owl at night under the moon with hearts',
    category: 'animals'
  },
  {
    label: 'Candy Land Unicorn',
    prompt: 'a unicorn and a dragon in candy land with cupcakes and ice cream',
    category: 'unicorns'
  }
];

function mulberry32(seed) {
  let a = (Number(seed) || 1) >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// --------------------------- Hero Generators ---------------------------
// Each draws centered around (0, 0) roughly spanning -170..170 x -200..180
function heroSvg(id, cx, cy, scale = 1, variant = 0) {
  let inner = '';
  switch (id) {
    case 'princess':
      inner = `
        <path d="M-76 -16 L76 -16 L158 178 Q0 218 -158 178 Z" fill="#FFFFFF"/>
        <path d="M-112 72 Q0 120 112 72" fill="none" stroke-width="6"/>
        <path d="M-142 146 Q-70 118 0 146 Q70 118 142 146" fill="none" stroke-width="5.5"/>
        <circle cx="-86" cy="-12" r="34" fill="#FFFFFF"/>
        <circle cx="86" cy="-12" r="34" fill="#FFFFFF"/>
        <path d="M-104 4 L-168 -42" fill="none" stroke-width="24"/>
        <path d="M-104 4 L-168 -42" stroke="#FFFFFF" stroke-width="13"/>
        <path d="M104 4 L172 -46" fill="none" stroke-width="24"/>
        <path d="M104 4 L172 -46" stroke="#FFFFFF" stroke-width="13"/>
        <path d="M-112 -52 C-142 -162 -76 -232 0 -232 C76 -232 142 -162 112 -52 C128 -14 96 6 0 6 C-96 6 -128 -14 -112 -52 Z" fill="#FFFFFF"/>
        <circle cx="0" cy="-106" r="88" fill="#FFFFFF"/>
        <path d="M-86 -124 Q-38 -172 0 -146 Q38 -172 86 -124" fill="#FFFFFF"/>
        ${crown(0, -220, 0.62)}
        ${kawaiiEyes(0, -104, 34, 11)}
        <path d="M-24 -68 Q0 -44 24 -68" fill="none" stroke-width="5.5"/>
        ${heart(0, 128, 22)}
      `;
      break;
    case 'unicorn':
      inner = `
        <path d="M-118 10 C-205 -12 -220 96 -140 110 C-166 78 -155 46 -110 46 Z" fill="#FFFFFF"/>
        <rect x="-102" y="72" width="38" height="106" rx="16" fill="#FFFFFF"/>
        <rect x="20" y="72" width="38" height="106" rx="16" fill="#FFFFFF"/>
        <ellipse cx="-14" cy="36" rx="116" ry="70" fill="#FFFFFF"/>
        <rect x="-60" y="78" width="40" height="108" rx="16" fill="#FFFFFF"/>
        <rect x="54" y="74" width="40" height="112" rx="16" fill="#FFFFFF"/>
        ${variant % 2 === 1 ? `<path d="M-26 -24 C-110 -140 -168 -70 -106 -16 C-138 0 -100 28 -58 10 Z" fill="#FFFFFF"/>` : ''}
        <path d="M22 -8 L62 -118 L122 -96 L94 24 Z" fill="#FFFFFF"/>
        <path d="M52 -122 C-10 -116 -24 -62 12 -42 C-18 -22 -6 22 32 14 C48 -18 52 -82 72 -108 Z" fill="#FFFFFF"/>
        <path d="M88 -156 L132 -246 L124 -146 Z" fill="#FFFFFF"/>
        <line x1="102" y1="-186" x2="128" y2="-178"/>
        <path d="M52 -148 L66 -210 L96 -156 Z" fill="#FFFFFF"/>
        <ellipse cx="96" cy="-106" rx="62" ry="56" fill="#FFFFFF"/>
        <ellipse cx="142" cy="-84" rx="44" ry="36" fill="#FFFFFF"/>
        <ellipse cx="102" cy="-104" rx="56" ry="50" fill="#FFFFFF" stroke="none"/>
        <path d="M66 -146 C82 -174 122 -162 130 -132 C108 -136 88 -130 66 -146 Z" fill="#FFFFFF"/>
        <circle cx="94" cy="-106" r="11" fill="${INK}" stroke="none"/>
        <circle cx="99" cy="-111" r="4" fill="#FFFFFF" stroke="none"/>
        <ellipse cx="70" cy="-78" rx="16" ry="10" fill="#FFFFFF"/>
        <path d="M132 -66 Q156 -48 176 -70" fill="none" stroke-width="5.5"/>
        ${heart(-14, 34, 22)}
      `;
      break;
    case 'mermaid':
      inner = `
        <path d="M22 44 C132 54 205 118 258 112 C288 68 338 56 350 86 C358 118 314 140 278 140 C310 164 334 202 306 218 C276 232 248 192 242 156 C132 172 34 138 -18 92 Z" fill="#FFFFFF"/>
        <path d="M100 68 Q108 100 82 114" fill="none"/>
        <path d="M-56 -32 L-116 18" fill="none" stroke-width="24"/>
        <path d="M-56 -32 L-116 18" stroke="#FFFFFF" stroke-width="13"/>
        <path d="M40 -32 L114 8" fill="none" stroke-width="24"/>
        <path d="M40 -32 L114 8" stroke="#FFFFFF" stroke-width="13"/>
        <path d="M-48 -56 L42 -56 L58 64 L-62 64 Z" fill="#FFFFFF"/>
        ${shell(-28, -8, 0.36)}
        ${shell(20, -8, 0.36)}
        <path d="M-126 -54 C-152 -200 -54 -250 -4 -250 C82 -250 132 -182 102 -68 C126 -16 64 -8 -4 -28 C-74 -12 -132 -20 -126 -54 Z" fill="#FFFFFF"/>
        <circle cx="-4" cy="-136" r="88" fill="#FFFFFF"/>
        ${starfish(-64, -196, 26, -12)}
        ${kawaiiEyes(-4, -134, 32, 11)}
        <path d="M-26 -98 Q-4 -76 18 -98" fill="none" stroke-width="5"/>
      `;
      break;
    case 'fairy':
      inner = `
        <path d="M-36 -30 C-155 -135 -235 -60 -155 25 C-205 65 -135 112 -45 44 Z" fill="#FFFFFF"/>
        <path d="M36 -30 C155 -135 235 -60 155 25 C205 65 135 112 45 44 Z" fill="#FFFFFF"/>
        <path d="M-46 -22 L46 -22 L106 142 Q0 176 -106 142 Z" fill="#FFFFFF"/>
        <path d="M-48 -4 L-124 34" fill="none" stroke-width="24"/>
        <path d="M-48 -4 L-124 34" stroke="#FFFFFF" stroke-width="13"/>
        <path d="M48 -4 L132 -48" fill="none" stroke-width="24"/>
        <path d="M48 -4 L132 -48" stroke="#FFFFFF" stroke-width="13"/>
        <line x1="138" y1="-50" x2="205" y2="-122" stroke-width="7"/>
        ${star(222, -138, 30, 13)}
        <circle cx="0" cy="-120" r="86" fill="#FFFFFF"/>
        <circle cx="-74" cy="-178" r="32" fill="#FFFFFF"/>
        <circle cx="74" cy="-178" r="32" fill="#FFFFFF"/>
        <circle cx="0" cy="-100" r="70" fill="#FFFFFF"/>
        <path d="M-68 -108 Q-34 -150 0 -126 Q34 -150 68 -108" fill="#FFFFFF"/>
        ${kawaiiEyes(0, -96, 26, 9)}
        <path d="M-18 -68 Q0 -50 18 -68" fill="none" stroke-width="5"/>
      `;
      break;
    case 'kitty':
      inner = `
        <path d="M98 118 C186 112 192 -12 140 -26 C116 -32 110 2 132 12" fill="none" stroke-width="28"/>
        <path d="M98 118 C186 112 192 -12 140 -26 C116 -32 110 2 132 12" fill="none" stroke="#FFFFFF" stroke-width="15"/>
        <ellipse cx="0" cy="88" rx="108" ry="86" fill="#FFFFFF"/>
        <rect x="-78" y="112" width="42" height="72" rx="18" fill="#FFFFFF"/>
        <rect x="36" y="112" width="42" height="72" rx="18" fill="#FFFFFF"/>
        <polygon points="-98,-82 -106,-196 -20,-130" fill="#FFFFFF"/>
        <polygon points="98,-82 106,-196 20,-130" fill="#FFFFFF"/>
        <polygon points="-82,-96 -88,-164 -36,-126" fill="#FFFFFF"/>
        <polygon points="82,-96 88,-164 36,-126" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-58" rx="116" ry="96" fill="#FFFFFF"/>
        ${kawaiiEyes(0, -70, 44, 13)}
        <ellipse cx="0" cy="-42" rx="14" ry="10" fill="${INK}" stroke="none"/>
        <path d="M-28 -22 Q0 2 0 -30 Q0 2 28 -22" fill="none" stroke-width="5.5"/>
        <line x1="-78" y1="-54" x2="-136" y2="-66" stroke-width="5"/>
        <line x1="-78" y1="-34" x2="-134" y2="-24" stroke-width="5"/>
        <line x1="78" y1="-54" x2="136" y2="-66" stroke-width="5"/>
        <line x1="78" y1="-34" x2="134" y2="-24" stroke-width="5"/>
        ${variant % 2 === 1 ? crown(0, -162, 0.45) : ''}
      `;
      break;
    case 'puppy':
      inner = `
        <path d="M-104 96 Q-162 48 -144 4" fill="none" stroke-width="26"/>
        <path d="M-104 96 Q-162 48 -144 4" fill="none" stroke="#FFFFFF" stroke-width="13"/>
        <ellipse cx="0" cy="96" rx="116" ry="88" fill="#FFFFFF"/>
        <rect x="-78" y="114" width="44" height="72" rx="18" fill="#FFFFFF"/>
        <rect x="34" y="114" width="44" height="72" rx="18" fill="#FFFFFF"/>
        <rect x="-66" y="-8" width="132" height="28" rx="14" fill="#FFFFFF"/>
        <circle cx="0" cy="24" r="16" fill="#FFFFFF"/>
        <ellipse cx="-112" cy="-58" rx="38" ry="84" transform="rotate(18 -112 -58)" fill="#FFFFFF"/>
        <ellipse cx="112" cy="-58" rx="38" ry="84" transform="rotate(-18 112 -58)" fill="#FFFFFF"/>
        <circle cx="0" cy="-76" r="106" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-34" rx="56" ry="42" fill="#FFFFFF"/>
        ${kawaiiEyes(0, -90, 38, 12)}
        <ellipse cx="0" cy="-50" rx="18" ry="13" fill="${INK}" stroke="none"/>
        <path d="M-24 -24 Q0 0 24 -24" fill="none" stroke-width="5.5"/>
      `;
      break;
    case 'bunny':
      inner = `
        <ellipse cx="-54" cy="-196" rx="36" ry="112" transform="rotate(-10 -54 -196)" fill="#FFFFFF"/>
        <ellipse cx="-54" cy="-190" rx="17" ry="74" transform="rotate(-10 -54 -190)" fill="#FFFFFF"/>
        <ellipse cx="54" cy="-196" rx="36" ry="112" transform="rotate(10 54 -196)" fill="#FFFFFF"/>
        <ellipse cx="54" cy="-190" rx="17" ry="74" transform="rotate(10 54 -190)" fill="#FFFFFF"/>
        <circle cx="-112" cy="116" r="36" fill="#FFFFFF"/>
        <ellipse cx="0" cy="86" rx="112" ry="102" fill="#FFFFFF"/>
        <ellipse cx="-58" cy="176" rx="46" ry="24" fill="#FFFFFF"/>
        <ellipse cx="58" cy="176" rx="46" ry="24" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-58" rx="112" ry="96" fill="#FFFFFF"/>
        ${kawaiiEyes(0, -68, 42, 13)}
        <ellipse cx="0" cy="-36" rx="14" ry="10" fill="#FFFFFF"/>
        <path d="M-26 -16 Q0 8 0 -24 Q0 8 26 -16" fill="none" stroke-width="5.5"/>
      `;
      break;
    case 'dinosaur':
      inner = `
        <path d="M-118 42 C-222 38 -270 112 -224 134 C-180 154 -138 108 -84 96 Z" fill="#FFFFFF"/>
        <rect x="-102" y="88" width="58" height="98" rx="22" fill="#FFFFFF"/>
        <rect x="44" y="88" width="58" height="98" rx="22" fill="#FFFFFF"/>
        <ellipse cx="-14" cy="48" rx="136" ry="92" fill="#FFFFFF"/>
        <circle cx="-72" cy="-2" r="20" fill="#FFFFFF"/>
        <circle cx="-10" cy="-18" r="22" fill="#FFFFFF"/>
        <circle cx="52" cy="8" r="16" fill="#FFFFFF"/>
        <path d="M58 -14 C78 -86 98 -150 114 -194 L182 -182 C166 -108 144 -32 122 30 Z" fill="#FFFFFF"/>
        <ellipse cx="174" cy="-186" rx="76" ry="58" fill="#FFFFFF"/>
        <circle cx="172" cy="-198" r="12" fill="${INK}" stroke="none"/>
        <circle cx="176" cy="-203" r="4.5" fill="#FFFFFF" stroke="none"/>
        <path d="M174 -162 Q204 -144 234 -166" fill="none" stroke-width="5.5"/>
      `;
      break;
    case 'bear':
      inner = `
        <ellipse cx="-78" cy="164" rx="46" ry="34" fill="#FFFFFF"/>
        <ellipse cx="78" cy="164" rx="46" ry="34" fill="#FFFFFF"/>
        <ellipse cx="0" cy="72" rx="116" ry="108" fill="#FFFFFF"/>
        <ellipse cx="0" cy="82" rx="74" ry="68" fill="#FFFFFF"/>
        <ellipse cx="-112" cy="36" rx="34" ry="68" transform="rotate(32 -112 36)" fill="#FFFFFF"/>
        <ellipse cx="112" cy="36" rx="34" ry="68" transform="rotate(-32 112 36)" fill="#FFFFFF"/>
        <circle cx="-90" cy="-152" r="40" fill="#FFFFFF"/>
        <circle cx="-90" cy="-152" r="22" fill="#FFFFFF"/>
        <circle cx="90" cy="-152" r="40" fill="#FFFFFF"/>
        <circle cx="90" cy="-152" r="22" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-76" rx="108" ry="94" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-46" rx="42" ry="30" fill="#FFFFFF"/>
        ${variant % 2 === 1 ? sleepyEyes(0, -90, 38, 16) : kawaiiEyes(0, -90, 38, 12)}
        <ellipse cx="0" cy="-58" rx="15" ry="10" fill="${INK}" stroke="none"/>
        <path d="M-20 -36 Q0 -18 20 -36" fill="none" stroke-width="5.5"/>
      `;
      break;
    case 'butterfly':
      inner = `
        <path d="M-12 -18 C-140 -170 -308 -110 -254 22 C-220 96 -78 78 -12 38 Z" fill="#FFFFFF"/>
        <path d="M12 -18 C140 -170 308 -110 254 22 C220 96 78 78 12 38 Z" fill="#FFFFFF"/>
        <path d="M-12 40 C-138 68 -216 154 -146 212 C-78 256 -24 162 -8 88 Z" fill="#FFFFFF"/>
        <path d="M12 40 C138 68 216 154 146 212 C78 256 24 162 8 88 Z" fill="#FFFFFF"/>
        <circle cx="-158" cy="-44" r="38" fill="#FFFFFF"/>
        <circle cx="158" cy="-44" r="38" fill="#FFFFFF"/>
        ${heart(-124, 34, 20)}
        ${heart(124, 34, 20)}
        <circle cx="-110" cy="144" r="28" fill="#FFFFFF"/>
        <circle cx="110" cy="144" r="28" fill="#FFFFFF"/>
        <path d="M-12 -74 Q-42 -148 -84 -148" fill="none" stroke-width="7"/>
        <circle cx="-86" cy="-148" r="12" fill="#FFFFFF"/>
        <path d="M12 -74 Q42 -148 84 -148" fill="none" stroke-width="7"/>
        <circle cx="86" cy="-148" r="12" fill="#FFFFFF"/>
        <rect x="-24" y="-36" width="48" height="176" rx="24" fill="#FFFFFF"/>
        <circle cx="0" cy="-64" r="40" fill="#FFFFFF"/>
        ${kawaiiEyes(0, -68, 15, 7)}
        <path d="M-14 -48 Q0 -36 14 -48" fill="none" stroke-width="4.5"/>
      `;
      break;
    case 'owl':
      inner = `
        <path d="M-112 20 C-166 56 -160 132 -98 134 Z" fill="#FFFFFF"/>
        <path d="M112 20 C166 56 160 132 98 134 Z" fill="#FFFFFF"/>
        <polygon points="-98,-126 -112,-196 -42,-148" fill="#FFFFFF"/>
        <polygon points="98,-126 112,-196 42,-148" fill="#FFFFFF"/>
        <ellipse cx="0" cy="12" rx="134" ry="152" fill="#FFFFFF"/>
        <ellipse cx="0" cy="54" rx="88" ry="88" fill="#FFFFFF"/>
        <circle cx="-48" cy="-54" r="44" fill="#FFFFFF"/>
        <circle cx="48" cy="-54" r="44" fill="#FFFFFF"/>
        ${kawaiiEyes(0, -54, 48, 16)}
        <polygon points="-20,-26 20,-26 0,10" fill="#FFFFFF"/>
        <path d="M-48 158 L-48 186 M-64 182 L-32 182 M48 158 L48 186 M32 182 L64 182" fill="none" stroke-width="7"/>
        <path d="M-42 52 Q-20 74 0 52 Q20 74 42 52" fill="none" stroke-width="5.5"/>
        <path d="M-28 90 Q0 112 28 90" fill="none" stroke-width="5.5"/>
      `;
      break;
    case 'dragon':
      inner = `
        <path d="M-50 -20 C-150 -150 -220 -80 -175 -10 C-215 10 -150 56 -80 28 Z" fill="#FFFFFF"/>
        <path d="M-112 50 C-215 62 -230 140 -152 146 C-122 146 -110 118 -72 100 Z" fill="#FFFFFF"/>
        <rect x="-82" y="96" width="48" height="84" rx="18" fill="#FFFFFF"/>
        <rect x="28" y="96" width="48" height="84" rx="18" fill="#FFFFFF"/>
        <ellipse cx="-8" cy="58" rx="116" ry="82" fill="#FFFFFF"/>
        <ellipse cx="14" cy="70" rx="68" ry="52" fill="#FFFFFF"/>
        <path d="M22 -24 L54 -116 L124 -94 L98 18 Z" fill="#FFFFFF"/>
        <polygon points="36,-116 58,-178 86,-132" fill="#FFFFFF"/>
        <polygon points="88,-132 114,-184 128,-122" fill="#FFFFFF"/>
        <ellipse cx="116" cy="-94" rx="84" ry="64" fill="#FFFFFF"/>
        <circle cx="114" cy="-108" r="13" fill="${INK}" stroke="none"/>
        <circle cx="118" cy="-113" r="4.5" fill="#FFFFFF" stroke="none"/>
        <path d="M126 -72 Q158 -54 186 -78" fill="none" stroke-width="5.5"/>
        <circle cx="176" cy="-104" r="6" fill="${INK}" stroke="none"/>
      `;
      break;
    case 'polar-captain':
      inner = `
        <rect x="-78" y="92" width="60" height="92" rx="22" fill="#FFFFFF"/>
        <rect x="18" y="92" width="60" height="92" rx="22" fill="#FFFFFF"/>
        <ellipse cx="0" cy="24" rx="112" ry="96" fill="#FFFFFF"/>
        <rect x="-108" y="42" width="216" height="30" rx="12" fill="#FFFFFF"/>
        <circle cx="0" cy="57" r="24" fill="#FFFFFF"/>
        ${star(0, 57, 13, 6)}
        <path d="M-102 -8 L-172 -50" fill="none" stroke-width="38"/>
        <path d="M-102 -8 L-172 -50" stroke="#FFFFFF" stroke-width="24"/>
        <circle cx="-182" cy="-56" r="24" fill="#FFFFFF"/>
        <path d="M102 -8 L174 22" fill="none" stroke-width="38"/>
        <path d="M102 -8 L174 22" stroke="#FFFFFF" stroke-width="24"/>
        <circle cx="186" cy="28" r="24" fill="#FFFFFF"/>
        <circle cx="-88" cy="-184" r="32" fill="#FFFFFF"/>
        <circle cx="88" cy="-184" r="32" fill="#FFFFFF"/>
        <circle cx="0" cy="-126" r="102" fill="#FFFFFF"/>
        <path d="M-98 -182 Q0 -286 98 -182 Z" fill="#FFFFFF"/>
        <path d="M-112 -178 Q0 -216 112 -178 Q116 -156 0 -164 Q-116 -156 -112 -178 Z" fill="#FFFFFF"/>
        <circle cx="0" cy="-220" r="18" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-94" rx="40" ry="28" fill="#FFFFFF"/>
        ${kawaiiEyes(0, -132, 38, 11)}
        <ellipse cx="0" cy="-102" rx="14" ry="10" fill="${INK}" stroke="none"/>
        <path d="M-20 -82 Q0 -66 20 -82" fill="none" stroke-width="5"/>
      `;
      break;
    case 'pirate-cat':
      inner = `
        <path d="M96 90 C176 80 190 -8 148 -28" fill="none" stroke-width="26"/>
        <path d="M96 90 C176 80 190 -8 148 -28" fill="none" stroke="#FFFFFF" stroke-width="14"/>
        <rect x="-72" y="92" width="54" height="90" rx="22" fill="#FFFFFF"/>
        <rect x="18" y="92" width="54" height="90" rx="22" fill="#FFFFFF"/>
        <ellipse cx="0" cy="26" rx="104" ry="92" fill="#FFFFFF"/>
        <rect x="-98" y="42" width="196" height="28" rx="12" fill="#FFFFFF"/>
        <circle cx="0" cy="56" r="20" fill="#FFFFFF"/>
        <polygon points="-98,-158 -110,-262 -36,-198" fill="#FFFFFF"/>
        <polygon points="98,-158 110,-262 36,-198" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-108" rx="110" ry="92" fill="#FFFFFF"/>
        <path d="M-124 -156 Q0 -266 124 -156 Q0 -196 -124 -156 Z" fill="#FFFFFF"/>
        <line x1="-102" y1="-140" x2="102" y2="-122" stroke-width="6"/>
        <circle cx="-38" cy="-116" r="22" fill="${INK}" stroke="none"/>
        <circle cx="40" cy="-116" r="13" fill="${INK}" stroke="none"/>
        <circle cx="45" cy="-121" r="4.5" fill="#FFFFFF" stroke="none"/>
        <ellipse cx="0" cy="-86" rx="14" ry="10" fill="${INK}" stroke="none"/>
        <path d="M-28 -68 Q0 -46 28 -68" fill="none" stroke-width="5.5"/>
      `;
      break;
    case 'rocket':
      inner = `
        <path d="M-54 118 L0 218 L54 118 Z" fill="#FFFFFF"/>
        <path d="M-30 118 L0 182 L30 118 Z" fill="#FFFFFF"/>
        <path d="M-86 116 L-156 146 L-134 38 L-78 16 Z" fill="#FFFFFF"/>
        <path d="M86 116 L156 146 L134 38 L78 16 Z" fill="#FFFFFF"/>
        <path d="M0 -224 C-92 -136 -96 42 -82 126 L82 126 C96 42 92 -136 0 -224 Z" fill="#FFFFFF"/>
        <path d="M-52 -128 Q0 -108 52 -128" fill="none" stroke-width="7"/>
        <circle cx="0" cy="-42" r="46" fill="#FFFFFF"/>
        <circle cx="0" cy="-42" r="32" fill="#FFFFFF"/>
        <circle cx="0" cy="48" r="26" fill="#FFFFFF"/>
        ${star(0, -42, 18, 8)}
      `;
      break;
    case 'castle':
      inner = `
        <rect x="-152" y="-32" width="304" height="206" fill="#FFFFFF"/>
        <rect x="-210" y="-102" width="76" height="276" fill="#FFFFFF"/>
        <rect x="134" y="-102" width="76" height="276" fill="#FFFFFF"/>
        <polygon points="-224,-102 -172,-182 -120,-102" fill="#FFFFFF"/>
        <polygon points="120,-102 172,-182 224,-102" fill="#FFFFFF"/>
        <rect x="-56" y="-142" width="112" height="120" fill="#FFFFFF"/>
        <polygon points="-76,-142 0,-234 76,-142" fill="#FFFFFF"/>
        <line x1="0" y1="-234" x2="0" y2="-270"/>
        <polygon points="0,-270 50,-256 0,-242" fill="#FFFFFF"/>
        <path d="M-48 174 L-48 92 A48 48 0 0 1 48 92 L48 174 Z" fill="#FFFFFF"/>
        <line x1="0" y1="44" x2="0" y2="174"/>
        ${heart(0, -78, 20)}
        <circle cx="-172" cy="-24" r="18" fill="#FFFFFF"/>
        <circle cx="172" cy="-24" r="18" fill="#FFFFFF"/>
      `;
      break;
    case 'submarine':
      inner = `
        <rect x="-266" y="-16" width="56" height="32" rx="10" fill="#FFFFFF"/>
        <ellipse cx="-272" cy="-38" rx="14" ry="34" fill="#FFFFFF"/>
        <ellipse cx="-272" cy="36" rx="14" ry="34" fill="#FFFFFF"/>
        <path d="M-38 -110 Q20 -196 86 -110 Z" fill="#FFFFFF"/>
        <path d="M-212 0 C-212 -128 232 -128 232 6 C232 128 -212 128 -212 0 Z" fill="#FFFFFF"/>
        <path d="M-56 -22 A112 96 0 0 1 162 -22 Z" fill="#FFFFFF"/>
        <circle cx="-122" cy="0" r="34" fill="#FFFFFF"/>
        <circle cx="-122" cy="0" r="20" fill="#FFFFFF"/>
        <circle cx="222" cy="0" r="16" fill="#FFFFFF"/>
        <ellipse cx="0" cy="84" rx="54" ry="20" fill="#FFFFFF"/>
        ${kawaiiEyes(54, -46, 22, 8)}
      `;
      break;
    case 'cake':
    default:
      inner = `
        <ellipse cx="0" cy="146" rx="212" ry="32" fill="#FFFFFF"/>
        <rect x="-158" y="16" width="316" height="122" rx="20" fill="#FFFFFF"/>
        <path d="M-158 54 Q-118 82 -78 54 Q-38 82 0 54 Q38 82 78 54 Q118 82 158 54" fill="none" stroke-width="6"/>
        <rect x="-108" y="-92" width="216" height="112" rx="18" fill="#FFFFFF"/>
        <path d="M-108 -56 Q-72 -30 -36 -56 Q0 -30 36 -56 Q72 -30 108 -56" fill="none" stroke-width="6"/>
        <rect x="-56" y="-176" width="24" height="86" rx="6" fill="#FFFFFF"/>
        <rect x="-12" y="-196" width="24" height="106" rx="6" fill="#FFFFFF"/>
        <rect x="32" y="-176" width="24" height="86" rx="6" fill="#FFFFFF"/>
        <circle cx="-44" cy="-198" r="14" fill="#FFFFFF"/>
        <circle cx="0" cy="-218" r="15" fill="#FFFFFF"/>
        <circle cx="44" cy="-198" r="14" fill="#FFFFFF"/>
        ${heart(0, 96, 22)}
      `;
      break;
  }
  return `<g transform="translate(${cx},${cy}) scale(${scale})">${inner}</g>`;
}

// --------------------------- Backdrop Generators ---------------------------
function backdropSvg(id, detailed, rnd) {
  switch (id) {
    case 'castle':
      return `
        ${sun(150, 120, 52)}
        ${cloud(980, 130, 1.0)}
        ${detailed ? cloud(460, 110, 0.85) : ''}
        <rect x="440" y="330" width="320" height="275" fill="#FFFFFF"/>
        <rect x="380" y="235" width="84" height="370" fill="#FFFFFF"/>
        <rect x="736" y="235" width="84" height="370" fill="#FFFFFF"/>
        <polygon points="366,235 422,140 478,235" fill="#FFFFFF"/>
        <polygon points="722,235 778,140 834,235" fill="#FFFFFF"/>
        <rect x="540" y="195" width="120" height="145" fill="#FFFFFF"/>
        <polygon points="520,195 600,82 680,195" fill="#FFFFFF"/>
        <path d="M552 605 L552 510 A48 48 0 0 1 648 510 L648 605 Z" fill="#FFFFFF"/>
        ${doubleHills()}
      `;
    case 'ocean':
      return `
        ${bubbles([[145, 165, 32], [230, 245, 18], [1045, 155, 34], [965, 255, 20], [600, 115, 24]])}
        ${detailed ? fish(185, 370, 0.72, false) + fish(1030, 390, 0.72, true) : ''}
        ${seaweed(90, 760, 250, 26)}
        ${seaweed(1105, 760, 260, 28)}
        <path d="M-20 710 Q280 650 600 705 T1220 688 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
        ${starfish(230, 765, 38, 12)}
        ${shell(965, 765, 0.75)}
      `;
    case 'night':
      return `
        <path d="M980 82 A95 95 0 1 0 1072 204 A72 72 0 1 1 980 82 Z" fill="#FFFFFF"/>
        ${star(165, 145, 32, 14)}
        ${star(340, 110, 22, 10)}
        ${star(735, 125, 26, 11)}
        ${sparkle(250, 290, 22)}
        ${sparkle(925, 310, 24)}
        ${detailed ? star(535, 100, 20, 9) + star(1080, 330, 22, 10) : ''}
        ${doubleHills()}
      `;
    case 'clouds':
      return `
        ${sun(155, 125, 54)}
        ${cloud(185, 345, 1.05)}
        ${cloud(1025, 245, 1.05)}
        ${cloud(1000, 560, 1.25)}
        ${cloud(215, 650, 1.3)}
        <path d="M160 800 C80 780 95 660 220 660 C270 590 420 590 470 650 C540 580 700 580 770 650 C850 595 990 615 1020 685 C1130 695 1130 810 1020 820 Z" fill="#FFFFFF"/>
      `;
    case 'space':
      return `
        <circle cx="195" cy="185" r="76" fill="#FFFFFF"/>
        <ellipse cx="195" cy="185" rx="132" ry="28" transform="rotate(-18 195 185)" fill="none" stroke-width="14"/>
        <circle cx="1015" cy="170" r="64" fill="#FFFFFF"/>
        <circle cx="992" cy="154" r="14" fill="#FFFFFF"/>
        <circle cx="1038" cy="188" r="10" fill="#FFFFFF"/>
        ${star(560, 108, 30, 13)}
        ${star(385, 220, 20, 9)}
        ${star(830, 235, 24, 11)}
        ${sparkle(150, 385, 24)}
        ${sparkle(1060, 375, 24)}
        <path d="M-20 715 Q320 620 620 705 T1220 685 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
        <ellipse cx="265" cy="760" rx="52" ry="22" fill="#FFFFFF"/>
        <ellipse cx="945" cy="755" rx="44" ry="18" fill="#FFFFFF"/>
      `;
    case 'garden':
      return `
        ${sun(150, 120, 50)}
        ${cloud(995, 130, 0.95)}
        ${picketFence(505, -10, 17, 74)}
        ${doubleHills()}
        ${daisy(165, 675, 36, true, 835)}
        ${daisy(1035, 675, 36, true, 835)}
        ${detailed ? daisy(295, 735, 28, true, 835) + daisy(915, 735, 28, true, 835) : ''}
      `;
    case 'tea-party':
      return `
        <path d="M0 105 Q150 185 300 105 Q450 185 600 105 Q750 185 900 105 Q1050 185 1200 105" fill="none" stroke-width="6"/>
        <polygon points="90,136 142,144 112,202" fill="#FFFFFF"/>
        <polygon points="210,136 262,130 242,194" fill="#FFFFFF"/>
        <polygon points="940,136 992,144 962,202" fill="#FFFFFF"/>
        <polygon points="1058,136 1110,130 1090,194" fill="#FFFFFF"/>
        <path d="M60 635 L1140 635 L1140 820 Q1040 770 940 820 Q840 770 740 820 Q640 770 540 820 Q440 770 340 820 Q240 770 140 820 L60 820 Z" fill="#FFFFFF"/>
        <rect x="40" y="610" width="1120" height="42" rx="18" fill="#FFFFFF"/>
      `;
    case 'candy':
      return `
        ${cloud(210, 145, 0.95)}
        ${cloud(980, 145, 1.0)}
        ${sparkle(595, 118, 28)}
        <g transform="translate(155, 515)">
          <rect x="-12" y="0" width="24" height="225" rx="10" fill="#FFFFFF"/>
          <circle cx="0" cy="-68" r="82" fill="#FFFFFF"/>
          <path d="M0 -68 A18 18 0 0 1 18 -68 A38 38 0 0 1 -20 -68 A58 58 0 0 1 38 -68" fill="none" stroke-width="7"/>
        </g>
        <g transform="translate(1045, 515)">
          <rect x="-12" y="0" width="24" height="225" rx="10" fill="#FFFFFF"/>
          <circle cx="0" cy="-68" r="82" fill="#FFFFFF"/>
          <path d="M0 -68 A18 18 0 0 1 18 -68 A38 38 0 0 1 -20 -68 A58 58 0 0 1 38 -68" fill="none" stroke-width="7"/>
        </g>
        ${hills(625, 605)}
        ${cupcakeBody(245, 705, 0.65)}
        ${cupcakeBody(955, 705, 0.65)}
      `;
    case 'forest':
      return `
        ${sun(155, 125, 50)}
        ${cloud(960, 130, 0.92)}
        <!-- Left & right storybook oak trees -->
        <rect x="88" y="340" width="66" height="330" rx="16" fill="#FFFFFF"/>
        <circle cx="122" cy="285" r="108" fill="#FFFFFF"/>
        <circle cx="200" cy="315" r="68" fill="#FFFFFF"/>
        <rect x="1046" y="340" width="66" height="330" rx="16" fill="#FFFFFF"/>
        <circle cx="1078" cy="285" r="108" fill="#FFFFFF"/>
        <circle cx="1000" cy="315" r="68" fill="#FFFFFF"/>
        ${doubleHills()}
        <!-- Cute toadstool mushrooms -->
        <rect x="200" y="685" width="38" height="72" rx="12" fill="#FFFFFF"/>
        <path d="M164 690 C164 625 274 625 274 690 Z" fill="#FFFFFF"/>
        <rect x="962" y="685" width="38" height="72" rx="12" fill="#FFFFFF"/>
        <path d="M926 690 C926 625 1036 625 1036 690 Z" fill="#FFFFFF"/>
      `;
    case 'meadow':
    default: {
      const sunX = rnd() < 0.5 ? 155 : 1045;
      const cloudX = sunX < 600 ? 1005 : 195;
      return `
        ${sun(sunX, 125, 54)}
        ${cloud(cloudX, 145, 1.0)}
        ${detailed ? cloud(600, 120, 0.85) : ''}
        ${doubleHills()}
      `;
    }
  }
}

// --------------------------- Extra Decor Generators ---------------------------
function extraSvg(id, rnd) {
  switch (id) {
    case 'rainbow':
      return rainbowArch(600, 620, 445, 34, 4);
    case 'crown':
      return crown(600, 145, 0.72);
    case 'balloons':
      return `
        <line x1="155" y1="305" x2="175" y2="495" stroke-width="5"/>
        <ellipse cx="155" cy="235" rx="56" ry="68" fill="#FFFFFF"/>
        <line x1="1045" y1="305" x2="1025" y2="495" stroke-width="5"/>
        <ellipse cx="1045" cy="235" rx="56" ry="68" fill="#FFFFFF"/>
      `;
    case 'cupcakes':
      return `${cupcakeBody(170, 690, 0.68)}${cupcakeBody(1030, 690, 0.68)}`;
    case 'butterflies':
      return `${butterfly(210, 265, 0.75, -15)}${butterfly(985, 255, 0.75, 15)}`;
    case 'stars':
      return `${star(270, 145, 26, 12)}${star(930, 145, 26, 12)}${sparkle(420, 120, 22)}${sparkle(780, 120, 22)}`;
    case 'hearts':
      return `${heart(190, 380, 24)}${heart(1010, 380, 24)}${heart(600, 125, 22)}`;
    case 'flowers':
      return `${daisy(130, 695, 30, true, 835)}${daisy(1070, 695, 30, true, 835)}`;
    case 'bubbles':
      return bubbles([[180, 230, 26], [240, 150, 16], [1020, 210, 28], [960, 140, 16]]);
    case 'wand':
      return `<g transform="translate(1045, 420) rotate(22)"><rect x="-12" y="-30" width="24" height="190" rx="12" fill="#FFFFFF"/>${star(0, -64, 48, 22)}</g>`;
    case 'ice-cream':
      return `<g transform="translate(1035, 650)">
        <path d="M-38 -20 L38 -20 L0 100 Z" fill="#FFFFFF"/>
        <circle cx="0" cy="-36" r="42" fill="#FFFFFF"/>
        <circle cx="0" cy="-82" r="32" fill="#FFFFFF"/>
      </g>`;
    case 'treasure':
      return `<g transform="translate(195, 675)">
        <rect x="-86" y="-26" width="172" height="92" rx="14" fill="#FFFFFF"/>
        <path d="M-86 -26 C-86 -82 86 -82 86 -26 Z" fill="#FFFFFF"/>
        <circle cx="-36" cy="-26" r="14" fill="#FFFFFF"/>
        <circle cx="0" cy="-32" r="16" fill="#FFFFFF"/>
        <circle cx="36" cy="-26" r="14" fill="#FFFFFF"/>
      </g>`;
    case 'fence':
      return picketFence(520, -10, 17, 74);
    case 'music':
      return `${musicNote(190, 240, 1.05)}${musicNote(1010, 230, 1.05)}`;
    default: {
      const x = 140 + rnd() * 920;
      return sparkle(x, 150, 22);
    }
  }
}

// --------------------------- Prompt Parser ---------------------------
const HERO_KEYWORDS = [
  ['princess', ['princess', 'queen', 'ballerina', 'royal', 'girl']],
  ['unicorn', ['unicorn', 'pegasus', 'pony', 'horse', 'mermicorn']],
  ['mermaid', ['mermaid', 'merman', 'siren']],
  ['fairy', ['fairy', 'pixie', 'elf', 'angel']],
  ['pirate-cat', ['pirate cat', 'pirate kitty', 'pirate']],
  ['polar-captain', ['polar bear', 'captain', 'octonaut', 'diver', 'explorer']],
  ['kitty', ['kitty', 'kitten', 'cat', 'gabby', 'dollhouse', 'mercat']],
  ['puppy', ['puppy', 'dog', 'doggy', 'pup']],
  ['bunny', ['bunny', 'rabbit', 'hare']],
  ['dinosaur', ['dinosaur', 'dino', 't-rex', 'brontosaurus', 'dragon-dino']],
  ['bear', ['bear', 'teddy', 'panda']],
  ['butterfly', ['butterfly', 'moth']],
  ['owl', ['owl', 'bird']],
  ['dragon', ['dragon']],
  ['rocket', ['rocket', 'spaceship', 'astronaut']],
  ['submarine', ['submarine', 'sub', 'gup']],
  ['castle', ['castle', 'palace']],
  ['cake', ['birthday cake', 'big cake', 'cake', 'birthday']]
];

const BACKDROP_KEYWORDS = [
  ['ocean', ['ocean', 'underwater', 'sea', 'reef', 'beach', 'water', 'swim', 'octonaut']],
  ['castle', ['castle', 'palace', 'kingdom', 'tower', 'royal']],
  ['space', ['space', 'planet', 'mars', 'galaxy', 'astronaut', 'rocket', 'saturn']],
  ['night', ['night', 'moon', 'sleepy', 'bedtime', 'dream', 'starlight']],
  ['clouds', ['cloud', 'sky', 'flying', 'fly']],
  ['candy', ['candy', 'sweets', 'lollipop', 'donut', 'sugar', 'bakery']],
  ['tea-party', ['tea party', 'tea', 'party', 'picnic', 'birthday']],
  ['garden', ['garden', 'flower', 'tulip', 'yard', 'fence']],
  ['forest', ['forest', 'woods', 'tree', 'mushroom', 'jungle']],
  ['meadow', ['meadow', 'hill', 'farm', 'field', 'park']]
];

const EXTRA_KEYWORDS = [
  ['rainbow', ['rainbow']],
  ['crown', ['crown', 'tiara']],
  ['balloons', ['balloon', 'birthday', 'party']],
  ['cupcakes', ['cupcake', 'muffin', 'sweet', 'bakery']],
  ['butterflies', ['butterfl']],
  ['stars', ['star', 'sparkle', 'magic']],
  ['hearts', ['heart', 'love']],
  ['flowers', ['flower', 'daisy', 'rose', 'tulip']],
  ['bubbles', ['bubble', 'bath', 'spa']],
  ['wand', ['wand', 'magic']],
  ['ice-cream', ['ice cream', 'icecream', 'sundae', 'cone']],
  ['treasure', ['treasure', 'gold', 'pirate', 'chest']],
  ['fence', ['fence', 'farm']],
  ['music', ['music', 'dj', 'song', 'dance', 'sing']]
];

export function parseIdeaPrompt(text = '') {
  const clean = String(text || '').toLowerCase().trim();
  const matchedHeroes = [];
  for (const [id, words] of HERO_KEYWORDS) {
    for (const w of words) {
      const idx = clean.indexOf(w);
      if (idx >= 0) {
        matchedHeroes.push({ id, idx });
        break;
      }
    }
  }
  matchedHeroes.sort((a, b) => a.idx - b.idx);
  const hero = matchedHeroes[0]?.id || 'unicorn';
  const companion = matchedHeroes[1]?.id || null;

  let backdrop = 'meadow';
  for (const [id, words] of BACKDROP_KEYWORDS) {
    if (words.some((w) => clean.includes(w))) {
      backdrop = id;
      break;
    }
  }
  // Friendly implicit backdrop pairing if user didn't name one
  if (backdrop === 'meadow') {
    if (hero === 'mermaid' || hero === 'submarine' || hero === 'polar-captain') backdrop = 'ocean';
    else if (hero === 'rocket') backdrop = 'space';
    else if (hero === 'princess') backdrop = 'castle';
  }

  const extras = [];
  for (const [id, words] of EXTRA_KEYWORDS) {
    if (words.some((w) => clean.includes(w))) {
      extras.push(id);
    }
  }
  if (extras.length === 0) {
    extras.push(backdrop === 'ocean' ? 'bubbles' : 'stars');
  }

  return { hero, companion, backdrop, extras: extras.slice(0, 5) };
}

function titleCase(id) {
  return String(id || '')
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export function generateIdeaSvg(options = {}) {
  const {
    prompt = '',
    hero: explicitHero = null,
    companion: explicitCompanion = null,
    backdrop: explicitBackdrop = null,
    extras: explicitExtras = null,
    detail = 'detailed',
    seed = 1
  } = options;

  const parsed = parseIdeaPrompt(prompt);
  const hero = explicitHero || parsed.hero;
  const companion = explicitCompanion !== undefined && explicitCompanion !== null ? explicitCompanion : parsed.companion;
  const backdrop = explicitBackdrop || parsed.backdrop;
  const extras = Array.isArray(explicitExtras) && explicitExtras.length > 0 ? explicitExtras : parsed.extras;
  const detailed = detail === 'detailed';
  const rnd = mulberry32(seed);

  // Subtle deterministic remix jitter so clicking Remix creates fresh layouts
  const flipOrder = rnd() < 0.38;
  const jx = Math.round((rnd() - 0.5) * 36);
  const jy = Math.round((rnd() - 0.5) * 20);

  let layers = '';
  // Decorative frame in Detailed mode
  if (detailed) {
    layers += `<rect x="26" y="22" width="1148" height="796" rx="34" fill="none" stroke-width="6"/>`;
  }

  // Layer 1: Rainbow goes behind foreground subjects
  if (extras.includes('rainbow')) {
    layers += extraSvg('rainbow', rnd);
  }

  // Layer 2: Backdrop scene
  layers += backdropSvg(backdrop, detailed, rnd);

  // Layer 3: Heroes (single hero centered OR 2 characters side-by-side!)
  if (companion && companion !== hero) {
    const leftId = flipOrder ? companion : hero;
    const rightId = flipOrder ? hero : companion;
    layers += heroSvg(leftId, 375 + jx, 515 + jy, 0.96, seed);
    layers += heroSvg(rightId, 825 - jx, 525 - jy, 0.92, seed + 1);
  } else {
    layers += heroSvg(hero, 600 + jx, 505 + jy, 1.15, seed);
  }

  // Layer 4: Foreground & floating extras
  for (const ex of extras) {
    if (ex === 'rainbow') continue;
    layers += extraSvg(ex, rnd);
  }

  // Extra sparkles in detailed mode
  if (detailed) {
    layers += sparkle(120 + Math.round(rnd() * 60), 190, 18);
    layers += sparkle(1030 + Math.round(rnd() * 50), 195, 18);
  }

  const labelHero = titleCase(hero);
  const labelComp = companion && companion !== hero ? ` & ${titleCase(companion)}` : '';
  const labelBack = titleCase(backdrop);
  const suggestedTitle = `${labelHero}${labelComp} (${labelBack})`.slice(0, 40);

  return {
    svg: wrapSvg(layers),
    suggestedTitle,
    parsed: { hero, companion, backdrop, extras }
  };
}
