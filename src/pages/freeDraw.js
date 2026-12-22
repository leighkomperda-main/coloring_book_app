import { wrapSvg, star, heart, daisy } from './svgHelpers.js';

export const FREE_DRAW_PAGES = [
  {
    id: 'free-blank',
    category: 'custom',
    title: 'Blank Drawing Paper',
    svg: wrapSvg('')
  },
  {
    id: 'free-framed',
    category: 'custom',
    title: 'Sparkle Picture Frame',
    svg: wrapSvg(`
      <rect x="44" y="40" width="1112" height="760" rx="46" fill="none" stroke-width="10"/>
      <rect x="74" y="70" width="1052" height="700" rx="32" fill="none" stroke-width="6"/>
      ${star(86, 84, 34, 15)}
      ${star(1114, 84, 34, 15)}
      ${heart(86, 754, 28)}
      ${heart(1114, 754, 28)}
      ${daisy(600, 62, 24)}
      ${daisy(600, 778, 24)}
    `)
  }
];
