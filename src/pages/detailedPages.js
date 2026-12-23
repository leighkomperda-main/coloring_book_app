// 20 richly detailed, storybook-quality coloring pages (4 per themed category, detailed: true)
// Every shape uses closed outlines with fill="#FFFFFF" so Paint Bucket and Stay-in-Lines work cleanly!

import {
  INK, cloud, sun, star, sparkle, heart, daisy, kawaiiEyes,
  bubbles, seaweed, butterfly, cupcakeBody, crown, shell, starfish, fish, musicNote
} from './svgHelpers.js';

function wrapDetailed(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840" fill="#FFFFFF" stroke="${INK}" stroke-width="5.8" stroke-linecap="round" stroke-linejoin="round"><rect x="0" y="0" width="1200" height="840" fill="#FFFFFF" stroke="none"/>${inner}<rect x="18" y="16" width="1164" height="808" rx="28" fill="none" stroke-width="7"/></svg>`;
}

function bunting(x1, y1, x2, y2, count = 7) {
  let out = `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + 52} ${x2} ${y2}" fill="none" stroke-width="5"/>`;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const tx = x1 + (x2 - x1) * t;
    const ty = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * ((y1 + y2) / 2 + 52) + t * t * y2;
    out += `<polygon points="${(tx - 20).toFixed(1)},${(ty - 4).toFixed(1)} ${(tx + 20).toFixed(1)},${(ty - 4).toFixed(1)} ${tx.toFixed(1)},${(ty + 40).toFixed(1)}" fill="#FFFFFF"/>`;
  }
  return out;
}

function lantern(cx, cy, ropeTop) {
  return `<g>
    <line x1="${cx}" y1="${ropeTop}" x2="${cx}" y2="${cy - 24}" stroke-width="4.5"/>
    <rect x="${cx - 12}" y="${cy - 26}" width="24" height="10" rx="4" fill="#FFFFFF"/>
    <ellipse cx="${cx}" cy="${cy}" rx="22" ry="26" fill="#FFFFFF"/>
    <line x1="${cx}" y1="${cy - 24}" x2="${cx}" y2="${cy + 24}" stroke-width="3.5"/>
    <rect x="${cx - 10}" y="${cy + 22}" width="20" height="8" rx="3" fill="#FFFFFF"/>
  </g>`;
}

function pottedFlower(cx, baseY, s = 1) {
  return `<g transform="translate(${cx},${baseY}) scale(${s})">
    <line x1="0" y1="-34" x2="0" y2="-92" stroke-width="6"/>
    <ellipse cx="-22" cy="-58" rx="20" ry="10" transform="rotate(-25 -22 -58)" fill="#FFFFFF"/>
    <ellipse cx="22" cy="-64" rx="20" ry="10" transform="rotate(25 22 -64)" fill="#FFFFFF"/>
    ${daisy(0, -104, 24)}
    <path d="M-32 -34 L32 -34 L24 0 L-24 0 Z" fill="#FFFFFF"/>
    <rect x="-38" y="-44" width="76" height="14" rx="6" fill="#FFFFFF"/>
  </g>`;
}

function miniKitty(cx, cy, r = 56) {
  return `<g>
    <polygon points="${cx - r * 0.8},${cy - r * 0.2} ${cx - r * 0.78},${cy - r * 1.15} ${cx - r * 0.16},${cy - r * 0.7}" fill="#FFFFFF"/>
    <polygon points="${cx + r * 0.8},${cy - r * 0.2} ${cx + r * 0.78},${cy - r * 1.15} ${cx + r * 0.16},${cy - r * 0.7}" fill="#FFFFFF"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.85}" fill="#FFFFFF"/>
    ${kawaiiEyes(cx, cy - r * 0.08, r * 0.34, Math.max(5.5, r * 0.12))}
    <ellipse cx="${cx}" cy="${cy + r * 0.15}" rx="${r * 0.1}" ry="${r * 0.07}" fill="${INK}" stroke="none"/>
    <path d="M${cx - r * 0.16} ${cy + r * 0.26} Q${cx} ${cy + r * 0.38} ${cx + r * 0.16} ${cy + r * 0.26}" fill="none" stroke-width="4"/>
  </g>`;
}

function miniUnicorn(cx, cy, s = 1, wings = false) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-120 14 C-205 -6 -224 102 -144 114 C-170 84 -156 48 -110 48 Z" fill="#FFFFFF"/>
    <rect x="-102" y="72" width="38" height="114" rx="16" fill="#FFFFFF"/>
    <rect x="20" y="72" width="38" height="114" rx="16" fill="#FFFFFF"/>
    <ellipse cx="-16" cy="40" rx="118" ry="70" fill="#FFFFFF"/>
    <!-- Decorative jeweled saddle blanket -->
    <path d="M-76 -18 L48 -18 L34 62 Q-14 82 -62 62 Z" fill="#FFFFFF"/>
    <path d="M-66 16 Q-14 36 38 16" fill="none"/>
    ${heart(-14, 40, 14)}
    <rect x="-60" y="78" width="40" height="114" rx="16" fill="#FFFFFF"/>
    <rect x="54" y="76" width="40" height="116" rx="16" fill="#FFFFFF"/>
    ${wings ? `
      <path d="M-24 -18 C-112 -152 -192 -82 -128 -18 C-172 2 -136 42 -78 22 C-110 54 -56 70 -12 30 Z" fill="#FFFFFF"/>
      <path d="M-34 -8 C-98 -98 -144 -58 -96 -12" fill="none"/>
      <path d="M-40 14 C-102 -14 -102 22 -58 22" fill="none"/>
    ` : ''}
    <path d="M22 -4 L62 -120 L124 -96 L94 26 Z" fill="#FFFFFF"/>
    <path d="M52 -126 C-12 -120 -26 -62 12 -42 C-18 -20 -6 24 34 14 C48 -18 54 -84 74 -110 Z" fill="#FFFFFF"/>
    <path d="M90 -158 L138 -254 L128 -148 Z" fill="#FFFFFF"/>
    <line x1="104" y1="-190" x2="132" y2="-182"/>
    <line x1="118" y1="-220" x2="134" y2="-214"/>
    <path d="M52 -150 L66 -214 L98 -158 Z" fill="#FFFFFF"/>
    <ellipse cx="96" cy="-108" rx="64" ry="56" fill="#FFFFFF"/>
    <ellipse cx="144" cy="-84" rx="44" ry="36" fill="#FFFFFF"/>
    <ellipse cx="102" cy="-106" rx="58" ry="50" fill="#FFFFFF" stroke="none"/>
    <path d="M68 -148 C84 -176 124 -164 132 -134 C110 -138 88 -132 68 -148 Z" fill="#FFFFFF"/>
    <circle cx="96" cy="-108" r="11" fill="${INK}" stroke="none"/>
    <circle cx="101" cy="-113" r="4" fill="#FFFFFF" stroke="none"/>
    <ellipse cx="70" cy="-78" rx="16" ry="10" fill="#FFFFFF"/>
    <path d="M134 -68 Q160 -50 180 -72" fill="none" stroke-width="5"/>
  </g>`;
}

export const DETAILED_PAGES = [
  // ==================== UNICORNS (+4) ====================
  {
    id: 'unicorn-palace-garden',
    category: 'unicorns',
    title: 'Unicorn Palace Garden',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(130, 105, 44)}
      ${cloud(390, 95, 0.8)}
      ${cloud(820, 92, 0.85)}
      ${butterfly(230, 210, 0.65, -14)}
      ${butterfly(990, 185, 0.68, 14)}
      <!-- Rolling garden backdrop & hedges -->
      <path d="M18 520 Q300 440 600 510 T1182 480 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <path d="M18 595 Q110 535 190 585 Q265 520 355 585 L355 640 L18 640 Z" fill="#FFFFFF"/>
      <path d="M845 585 Q935 520 1015 585 Q1090 530 1182 585 L1182 640 L845 640 Z" fill="#FFFFFF"/>
      <!-- Ornate floral arch gazebo centered behind fountain -->
      <rect x="330" y="255" width="38" height="310" rx="8" fill="#FFFFFF"/>
      <rect x="832" y="255" width="38" height="310" rx="8" fill="#FFFFFF"/>
      <path d="M310 265 C310 100 890 100 890 265 L848 265 C848 152 352 152 352 265 Z" fill="#FFFFFF"/>
      ${daisy(355, 220, 22)}${daisy(465, 148, 22)}${daisy(600, 128, 26)}${daisy(735, 148, 22)}${daisy(845, 220, 22)}
      ${lantern(385, 315, 200)}${lantern(815, 315, 200)}
      <!-- Tiered garden fountain on right -->
      <ellipse cx="945" cy="645" rx="145" ry="42" fill="#FFFFFF"/>
      <ellipse cx="945" cy="635" rx="116" ry="28" fill="#FFFFFF"/>
      <rect x="920" y="505" width="50" height="125" rx="10" fill="#FFFFFF"/>
      <ellipse cx="945" cy="500" rx="82" ry="24" fill="#FFFFFF"/>
      <rect x="932" y="420" width="26" height="75" rx="8" fill="#FFFFFF"/>
      <ellipse cx="945" cy="418" rx="44" ry="15" fill="#FFFFFF"/>
      <path d="M945 408 Q895 360 882 475" fill="none" stroke-width="5"/>
      <path d="M945 408 Q995 360 1008 475" fill="none" stroke-width="5"/>
      <!-- Winding stepping stones -->
      <ellipse cx="220" cy="765" rx="68" ry="24" fill="#FFFFFF"/>
      <ellipse cx="385" cy="740" rx="60" ry="22" fill="#FFFFFF"/>
      <ellipse cx="555" cy="755" rx="68" ry="24" fill="#FFFFFF"/>
      <ellipse cx="735" cy="740" rx="62" ry="22" fill="#FFFFFF"/>
      ${miniUnicorn(495, 515, 1.0, false)}
      ${pottedFlower(125, 725, 0.95)}
      ${pottedFlower(1090, 740, 0.95)}
      ${daisy(265, 675, 22, true, 735)}
    `)
  },
  {
    id: 'unicorn-starlight-wings',
    category: 'unicorns',
    title: 'Starlight Pegasus Sky',
    detailed: true,
    svg: wrapDetailed(`
      <!-- Crystal mountain peaks along bottom -->
      <polygon points="18,824 140,565 290,824" fill="#FFFFFF"/>
      <polygon points="210,824 385,515 560,824" fill="#FFFFFF"/>
      <polygon points="690,824 855,540 1020,824" fill="#FFFFFF"/>
      <polygon points="940,824 1095,585 1182,824" fill="#FFFFFF"/>
      <polyline points="105,638 140,655 178,635" fill="none"/>
      <polyline points="332,608 385,632 438,605" fill="none"/>
      <polyline points="805,620 855,642 905,618" fill="none"/>
      <!-- Swirling night clouds -->
      ${cloud(180, 680, 1.25)}
      ${cloud(600, 725, 1.35)}
      ${cloud(1025, 695, 1.25)}
      <!-- Giant crescent moon with hanging star lanterns -->
      <path d="M980 65 A125 125 0 1 0 1085 235 A96 96 0 1 1 980 65 Z" fill="#FFFFFF"/>
      ${lantern(900, 295, 180)}
      ${lantern(1045, 345, 240)}
      ${lantern(165, 265, 16)}
      ${lantern(285, 180, 16)}
      <!-- Constellation lines & stars -->
      <polyline points="105,120 225,85 335,145 455,95" fill="none" stroke-width="3.5" stroke-dasharray="10 10"/>
      ${star(105, 120, 20, 9)}${star(225, 85, 26, 12)}${star(335, 145, 18, 8)}${star(455, 95, 24, 11)}
      ${star(685, 105, 28, 12)}${sparkle(560, 140, 22)}${sparkle(1095, 470, 24)}${star(130, 445, 24, 11)}
      ${miniUnicorn(565, 445, 1.06, true)}
    `)
  },
  {
    id: 'unicorn-royal-carriage',
    category: 'unicorns',
    title: 'Unicorn Royal Carriage',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(135, 110, 46)}
      ${cloud(470, 100, 0.85)}
      ${cloud(950, 110, 0.92)}
      <!-- Distant castle spires -->
      <rect x="650" y="290" width="210" height="195" fill="#FFFFFF"/>
      <polygon points="635,290 755,155 875,290" fill="#FFFFFF"/>
      <rect x="595" y="245" width="55" height="240" fill="#FFFFFF"/>
      <polygon points="585,245 622,175 660,245" fill="#FFFFFF"/>
      <!-- Winding cobblestone road -->
      <path d="M18 655 Q380 595 720 650 T1182 625 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <ellipse cx="145" cy="760" rx="52" ry="18" fill="#FFFFFF"/>
      <ellipse cx="305" cy="772" rx="58" ry="18" fill="#FFFFFF"/>
      <ellipse cx="520" cy="762" rx="58" ry="18" fill="#FFFFFF"/>
      <ellipse cx="785" cy="768" rx="64" ry="18" fill="#FFFFFF"/>
      <ellipse cx="1030" cy="760" rx="54" ry="18" fill="#FFFFFF"/>
      <!-- Harness shaft connecting carriage to unicorn -->
      <path d="M510 560 L820 530" fill="none" stroke-width="10"/>
      <!-- Ornate Pumpkin Royal Carriage on left -->
      ${crown(315, 240, 0.65)}
      <path d="M115 475 C115 265 515 265 515 475 C515 625 115 625 115 475 Z" fill="#FFFFFF"/>
      <path d="M215 290 C175 395 175 555 220 618" fill="none"/>
      <path d="M415 290 C455 395 455 555 410 618" fill="none"/>
      <!-- Carriage arched window with scalloped curtains -->
      <rect x="235" y="345" width="160" height="145" rx="48" fill="#FFFFFF"/>
      <path d="M235 415 Q275 395 295 345" fill="none"/>
      <path d="M395 415 Q355 395 335 345" fill="none"/>
      <circle cx="315" cy="405" r="36" fill="#FFFFFF"/>
      ${kawaiiEyes(315, 402, 13, 5.5)}
      <path d="M302 418 Q315 430 328 418" fill="none" stroke-width="4"/>
      ${heart(315, 545, 26)}
      <!-- Spoked carriage wheels -->
      ${spokedWheel(185, 650, 76)}
      ${spokedWheel(445, 650, 92)}
      <!-- Prancing unicorn pulling carriage -->
      ${miniUnicorn(895, 505, 0.94, false)}
      ${daisy(1085, 665, 24, true, 735)}
    `)
  },
  {
    id: 'unicorn-fairy-treehouse',
    category: 'unicorns',
    title: 'Unicorn Fairy Treehouse',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(1065, 110, 48)}
      ${cloud(215, 105, 0.9)}
      ${bunting(110, 260, 485, 240, 5)}
      ${bunting(715, 235, 1090, 260, 5)}
      <!-- Giant leafy canopy -->
      <path d="M180 390 C90 365 95 210 215 190 C235 90 420 55 510 120 C595 45 775 70 815 160 C950 165 995 315 885 375 C835 425 250 425 180 390 Z" fill="#FFFFFF"/>
      <!-- Thick tree trunk & roots -->
      <path d="M385 365 L750 365 C750 510 785 605 845 685 L290 685 C355 605 385 510 385 365 Z" fill="#FFFFFF"/>
      <!-- Balcony platform on upper trunk -->
      <rect x="330" y="345" width="465" height="32" rx="10" fill="#FFFFFF"/>
      <rect x="348" y="295" width="428" height="16" rx="6" fill="#FFFFFF"/>
      <line x1="395" y1="311" x2="395" y2="345"/>
      <line x1="470" y1="311" x2="470" y2="345"/>
      <line x1="545" y1="311" x2="545" y2="345"/>
      <line x1="620" y1="311" x2="620" y2="345"/>
      <line x1="695" y1="311" x2="695" y2="345"/>
      <!-- Cozy wooden treehouse cabin -->
      <rect x="445" y="185" width="235" height="115" rx="14" fill="#FFFFFF"/>
      <polygon points="415,190 562,90 710,190" fill="#FFFFFF"/>
      <circle cx="562" cy="240" r="32" fill="#FFFFFF"/>
      <line x1="562" y1="208" x2="562" y2="272"/>
      <line x1="530" y1="240" x2="594" y2="240"/>
      <!-- Round hobbit door inside trunk -->
      <circle cx="565" cy="565" r="78" fill="#FFFFFF"/>
      <circle cx="615" cy="565" r="9" fill="${INK}" stroke="none"/>
      ${heart(565, 520, 18)}
      <line x1="565" y1="487" x2="565" y2="643"/>
      <!-- Ground hill + spiral steps -->
      <path d="M18 675 Q300 630 600 670 T1182 650 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <rect x="490" y="655" width="150" height="26" rx="8" fill="#FFFFFF"/>
      <rect x="465" y="685" width="195" height="26" rx="8" fill="#FFFFFF"/>
      <rect x="440" y="715" width="245" height="26" rx="8" fill="#FFFFFF"/>
      <!-- Cute toadstools & unicorn -->
      <rect x="135" y="695" width="38" height="72" rx="10" fill="#FFFFFF"/>
      <path d="M98 700 C98 632 210 632 210 700 Z" fill="#FFFFFF"/>
      <circle cx="132" cy="668" r="10" fill="#FFFFFF"/><circle cx="174" cy="666" r="12" fill="#FFFFFF"/>
      ${miniUnicorn(905, 595, 0.72, false)}
      ${lantern(285, 435, 365)}
      ${butterfly(230, 505, 0.65, -12)}
      ${daisy(1085, 710, 26, true, 810)}
    `)
  },

  // ==================== DOLLHOUSE KITTIES (+4) ====================
  {
    id: 'dollhouse-4room-interior',
    category: 'dollhouse',
    title: 'Grand 4-Room Dollhouse',
    detailed: true,
    svg: wrapDetailed(`
      <!-- Giant Cat-Ear Mansion Roof -->
      <polygon points="140,175 185,48 315,145" fill="#FFFFFF"/>
      <polygon points="175,155 198,86 278,142" fill="#FFFFFF"/>
      <polygon points="1060,175 1015,48 885,145" fill="#FFFFFF"/>
      <polygon points="1025,155 1002,86 922,142" fill="#FFFFFF"/>
      <rect x="120" y="140" width="960" height="650" rx="28" fill="#FFFFFF"/>
      <path d="M95 160 Q600 95 1105 160 L1090 198 Q600 140 110 198 Z" fill="#FFFFFF"/>
      <!-- Room Cross Dividers (4 rooms!) -->
      <rect x="120" y="458" width="960" height="24" fill="#FFFFFF"/>
      <rect x="588" y="170" width="24" height="620" fill="#FFFFFF"/>
      <!-- Room 1 (Top-Left): Cozy Kitty Bedroom -->
      ${star(225, 240, 20, 9)}${star(305, 225, 16, 7)}${star(515, 235, 20, 9)}
      <rect x="175" y="340" width="265" height="92" rx="14" fill="#FFFFFF"/>
      <rect x="160" y="295" width="38" height="145" rx="10" fill="#FFFFFF"/>
      <ellipse cx="245" cy="332" rx="44" ry="22" fill="#FFFFFF"/>
      <path d="M275 340 L440 340 L440 420 Q355 445 275 415 Z" fill="#FFFFFF"/>
      ${miniKitty(495, 390, 48)}
      <!-- Room 2 (Top-Right): Music & Disco Attic -->
      ${musicNote(720, 255, 0.85)}${musicNote(975, 255, 0.85)}
      <line x1="845" y1="168" x2="845" y2="232" stroke-width="5"/>
      <circle cx="845" cy="260" r="36" fill="#FFFFFF"/>
      <line x1="809" y1="260" x2="881" y2="260"/><line x1="845" y1="224" x2="845" y2="296"/>
      <rect x="675" y="365" width="265" height="72" rx="12" fill="#FFFFFF"/>
      <line x1="712" y1="365" x2="712" y2="415"/><line x1="750" y1="365" x2="750" y2="415"/>
      <line x1="788" y1="365" x2="788" y2="415"/><line x1="826" y1="365" x2="826" y2="415"/>
      <line x1="864" y1="365" x2="864" y2="415"/><line x1="902" y1="365" x2="902" y2="415"/>
      ${miniKitty(985, 390, 46)}
      <!-- Room 3 (Bottom-Left): Cupcake Baking Kitchen -->
      <rect x="165" y="610" width="380" height="150" rx="12" fill="#FFFFFF"/>
      <rect x="195" y="645" width="135" height="90" rx="10" fill="#FFFFFF"/>
      <circle cx="222" cy="628" r="7" fill="#FFFFFF"/><circle cx="255" cy="628" r="7" fill="#FFFFFF"/><circle cx="288" cy="628" r="7" fill="#FFFFFF"/>
      ${cupcakeBody(395, 575, 0.42)}
      ${cupcakeBody(485, 575, 0.42)}
      <circle cx="355" cy="530" r="24" fill="#FFFFFF"/>
      ${heart(355, 530, 11)}
      ${miniKitty(260, 560, 48)}
      <!-- Room 4 (Bottom-Right): Art & Painting Studio -->
      <line x1="720" y1="765" x2="770" y2="520" stroke-width="8"/>
      <line x1="875" y1="765" x2="825" y2="520" stroke-width="8"/>
      <rect x="705" y="535" width="190" height="150" rx="10" fill="#FFFFFF"/>
      ${heart(800, 610, 32)}
      <rect x="935" y="655" width="42" height="95" rx="8" fill="#FFFFFF"/>
      <rect x="990" y="675" width="42" height="75" rx="8" fill="#FFFFFF"/>
      <circle cx="675" cy="705" r="34" fill="#FFFFFF"/>
      ${miniKitty(975, 575, 48)}
    `)
  },
  {
    id: 'dollhouse-bakery-shop',
    category: 'dollhouse',
    title: 'Kitty Bakery Shop',
    detailed: true,
    svg: wrapDetailed(`
      ${cloud(140, 100, 0.72)}${cloud(1060, 105, 0.75)}
      <!-- Main bakery facade -->
      <rect x="95" y="160" width="1010" height="625" rx="22" fill="#FFFFFF"/>
      <!-- Striped scalloped shop awning -->
      <path d="M68 185 L1132 185 L1100 295 Q1040 330 980 295 Q920 330 860 295 Q800 330 740 295 Q680 330 620 295 Q560 330 500 295 Q440 330 380 295 Q320 330 260 295 Q200 330 140 295 Q100 320 68 295 Z" fill="#FFFFFF"/>
      <line x1="215" y1="185" x2="185" y2="305"/>
      <line x1="365" y1="185" x2="345" y2="305"/>
      <line x1="515" y1="185" x2="505" y2="305"/>
      <line x1="665" y1="185" x2="665" y2="305"/>
      <line x1="815" y1="185" x2="825" y2="305"/>
      <line x1="965" y1="185" x2="985" y2="305"/>
      <!-- Giant kitty baker roof sign -->
      <ellipse cx="600" cy="128" rx="195" ry="52" fill="#FFFFFF"/>
      ${star(465, 128, 18, 8)}${star(735, 128, 18, 8)}${cupcakeBody(600, 134, 0.36)}
      <!-- Display window with shelves of treats! -->
      <rect x="155" y="345" width="600" height="315" rx="22" fill="#FFFFFF"/>
      <rect x="155" y="505" width="600" height="18" fill="#FFFFFF"/>
      ${cupcakeBody(245, 465, 0.45)}
      ${cupcakeBody(365, 465, 0.45)}
      <!-- Tiered cake on top shelf -->
      <rect x="465" y="445" width="120" height="60" rx="10" fill="#FFFFFF"/>
      <rect x="488" y="395" width="74" height="52" rx="8" fill="#FFFFFF"/>
      <circle cx="525" cy="378" r="14" fill="#FFFFFF"/>
      <!-- Frosted donut on right -->
      <circle cx="670" cy="445" r="46" fill="#FFFFFF"/>
      <circle cx="670" cy="445" r="16" fill="#FFFFFF"/>
      <!-- Bottom shelf treats -->
      <circle cx="245" cy="600" r="38" fill="#FFFFFF"/><circle cx="230" cy="590" r="5" fill="${INK}" stroke="none"/><circle cx="258" cy="610" r="5" fill="${INK}" stroke="none"/>
      <circle cx="355" cy="600" r="38" fill="#FFFFFF"/><circle cx="342" cy="592" r="5" fill="${INK}" stroke="none"/><circle cx="368" cy="608" r="5" fill="${INK}" stroke="none"/>
      ${cupcakeBody(485, 622, 0.45)}
      ${cupcakeBody(615, 622, 0.45)}
      <!-- Shop door with waving Baker Kitty! -->
      <rect x="815" y="345" width="235" height="440" rx="24" fill="#FFFFFF"/>
      <rect x="845" y="375" width="175" height="235" rx="16" fill="#FFFFFF"/>
      ${miniKitty(932, 505, 58)}
      <path d="M888 440 C875 395 920 385 932 410 C945 385 990 395 976 440 Z" fill="#FFFFFF"/>
      <circle cx="848" cy="675" r="12" fill="${INK}" stroke="none"/>
      <!-- Striped brick planter boxes -->
      ${pottedFlower(210, 775, 0.72)}${pottedFlower(455, 775, 0.72)}${pottedFlower(695, 775, 0.72)}
    `)
  },
  {
    id: 'dollhouse-coral-salon',
    category: 'dollhouse',
    title: 'Mermaid Kitty Coral Salon',
    detailed: true,
    svg: wrapDetailed(`
      ${bubbles([[135, 130, 26], [205, 220, 16], [1055, 135, 28], [975, 225, 16], [600, 92, 22]])}
      ${lantern(220, 290, 16)}${lantern(980, 290, 16)}
      <!-- Curved salon ocean floor -->
      <path d="M18 685 Q300 635 600 680 T1182 660 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      ${seaweed(78, 765, 280, 26)}${seaweed(1122, 765, 275, 26)}
      <!-- Giant Clam-Shell Vanity Mirror on left -->
      <path d="M185 520 C120 320 265 185 380 185 C495 185 640 320 575 520 Z" fill="#FFFFFF"/>
      <ellipse cx="380" cy="365" rx="135" ry="125" fill="#FFFFFF"/>
      <!-- Pearl mirror bulbs around rim -->
      <circle cx="275" cy="280" r="13" fill="#FFFFFF"/><circle cx="380" cy="240" r="13" fill="#FFFFFF"/><circle cx="485" cy="280" r="13" fill="#FFFFFF"/>
      <circle cx="245" cy="365" r="13" fill="#FFFFFF"/><circle cx="515" cy="365" r="13" fill="#FFFFFF"/>
      <!-- Vanity tabletop & potion bottles -->
      <rect x="165" y="510" width="430" height="44" rx="18" fill="#FFFFFF"/>
      <rect x="200" y="554" width="36" height="175" rx="12" fill="#FFFFFF"/>
      <rect x="524" y="554" width="36" height="175" rx="12" fill="#FFFFFF"/>
      <rect x="225" y="455" width="42" height="58" rx="14" fill="#FFFFFF"/>
      <circle cx="246" cy="442" r="14" fill="#FFFFFF"/>
      <path d="M315 510 L315 470 C290 450 365 450 340 470 L340 510 Z" fill="#FFFFFF"/>
      <circle cx="470" cy="472" r="24" fill="#FFFFFF"/>
      ${starfish(470, 472, 22, 8)}
      <!-- Seashell Throne & Mermaid Kitty on right -->
      <path d="M685 595 C640 365 765 255 865 255 C965 255 1090 365 1045 595 Z" fill="#FFFFFF"/>
      <line x1="865" y1="595" x2="735" y2="320"/>
      <line x1="865" y1="595" x2="865" y2="260"/>
      <line x1="865" y1="595" x2="995" y2="320"/>
      <ellipse cx="865" cy="600" rx="150" ry="38" fill="#FFFFFF"/>
      <path d="M775 630 L955 630 L930 755 L800 755 Z" fill="#FFFFFF"/>
      <!-- Mermaid Kitty sitting on shell throne -->
      <path d="M875 565 C980 570 1035 645 1005 700 C1045 705 1055 750 1000 765 C968 742 955 718 955 695 C895 695 835 660 805 610 Z" fill="#FFFFFF"/>
      <ellipse cx="845" cy="545" rx="76" ry="56" fill="#FFFFFF"/>
      ${miniKitty(845, 425, 86)}
      ${crown(845, 338, 0.42)}
      ${shell(270, 760, 0.7)}${starfish(635, 765, 36, -12)}
    `)
  },
  {
    id: 'dollhouse-greenhouse',
    category: 'dollhouse',
    title: 'Kitty Flower Greenhouse',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(1045, 105, 46)}
      ${butterfly(235, 310, 0.68, -14)}${butterfly(930, 290, 0.68, 12)}
      <!-- Arched Glass Conservatory Greenhouse -->
      <path d="M120 715 L120 355 C120 115 1080 115 1080 355 L1080 715 Z" fill="#FFFFFF"/>
      <!-- Greenhouse glass mullion ribs -->
      <line x1="310" y1="190" x2="310" y2="715"/>
      <line x1="505" y1="145" x2="505" y2="715"/>
      <line x1="695" y1="145" x2="695" y2="715"/>
      <line x1="890" y1="190" x2="890" y2="715"/>
      <path d="M120 355 Q600 320 1080 355" fill="none"/>
      <line x1="120" y1="535" x2="1080" y2="535"/>
      <!-- Hanging flower baskets -->
      <line x1="385" y1="175" x2="385" y2="270" stroke-width="4.5"/>
      <path d="M330 270 L440 270 Q385 335 330 270 Z" fill="#FFFFFF"/>
      ${daisy(355, 255, 18)}${daisy(415, 255, 18)}
      <line x1="815" y1="175" x2="815" y2="270" stroke-width="4.5"/>
      <path d="M760 270 L870 270 Q815 335 760 270 Z" fill="#FFFFFF"/>
      ${daisy(785, 255, 18)}${daisy(845, 255, 18)}
      <!-- Garden ground & stepping stones -->
      <path d="M18 705 Q300 665 600 700 T1182 685 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <ellipse cx="450" cy="775" rx="68" ry="20" fill="#FFFFFF"/>
      <ellipse cx="600" cy="755" rx="68" ry="20" fill="#FFFFFF"/>
      <ellipse cx="755" cy="775" rx="68" ry="20" fill="#FFFFFF"/>
      <!-- Left & right flower tables -->
      ${pottedFlower(215, 675, 0.95)}${pottedFlower(330, 695, 0.8)}
      ${pottedFlower(870, 695, 0.8)}${pottedFlower(985, 675, 0.95)}
      <!-- Fairy Kitty with watering can in center -->
      <path d="M555 565 C455 475 405 535 475 600 C445 635 505 660 560 615 Z" fill="#FFFFFF"/>
      <path d="M645 565 C745 475 795 535 725 600 C755 635 695 660 640 615 Z" fill="#FFFFFF"/>
      <path d="M535 565 L665 565 L700 695 Q600 718 500 695 Z" fill="#FFFFFF"/>
      ${miniKitty(600, 470, 88)}
      ${daisy(600, 368, 28)}
      <!-- Cute watering can -->
      <rect x="730" y="595" width="76" height="62" rx="12" fill="#FFFFFF"/>
      <path d="M730 625 L685 590 L692 580 L735 608 Z" fill="#FFFFFF"/>
      <path d="M806 606 C838 606 838 650 806 650" fill="none" stroke-width="10"/>
    `)
  },

  // ==================== OCEAN EXPLORERS (+4) ====================
  {
    id: 'ocean-pirate-shipwreck',
    category: 'ocean',
    title: 'Sunken Pirate Ship & Reef',
    detailed: true,
    svg: wrapDetailed(`
      ${bubbles([[145, 130, 26], [235, 225, 16], [1050, 120, 30], [955, 210, 18], [585, 92, 22]])}
      ${fish(175, 290, 0.72, false)}${fish(1030, 330, 0.72, true)}${fish(275, 435, 0.58, false)}
      <!-- Sunken Wooden Pirate Galleon Ship -->
      <rect x="445" y="135" width="24" height="390" rx="6" fill="#FFFFFF"/>
      <rect x="695" y="210" width="22" height="315" rx="6" fill="#FFFFFF"/>
      <!-- Billowing sails -->
      <path d="M350 185 Q460 215 565 185 Q540 315 570 390 Q460 418 355 390 Q380 300 350 185 Z" fill="#FFFFFF"/>
      <path d="M620 250 Q715 270 800 250 Q785 350 805 405 Q715 428 625 405 Z" fill="#FFFFFF"/>
      <polygon points="469,135 550,152 469,170" fill="#FFFFFF"/>
      ${star(460, 285, 32, 14)}
      <!-- Ship hull tilted slightly -->
      <path d="M210 470 L895 455 C865 620 755 685 555 685 C345 685 240 620 210 470 Z" fill="#FFFFFF"/>
      <path d="M225 540 Q555 560 882 530" fill="none"/>
      <circle cx="345" cy="598" r="28" fill="#FFFFFF"/><circle cx="465" cy="605" r="28" fill="#FFFFFF"/>
      <circle cx="585" cy="605" r="28" fill="#FFFFFF"/><circle cx="705" cy="598" r="28" fill="#FFFFFF"/>
      <!-- Sandy seafloor & coral -->
      <path d="M18 705 Q280 655 600 700 T1182 685 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      ${seaweed(90, 765, 290, 26)}${seaweed(1105, 765, 280, 26)}
      <!-- Overflowing Treasure Chest on right! -->
      <g transform="translate(910, 685)">
        <rect x="-105" y="-26" width="210" height="106" rx="16" fill="#FFFFFF"/>
        <path d="M-105 -26 C-112 -96 112 -96 105 -26 Z" fill="#FFFFFF"/>
        <rect x="-20" y="-12" width="40" height="44" rx="8" fill="#FFFFFF"/>
        <circle cx="-55" cy="-26" r="15" fill="#FFFFFF"/><circle cx="-22" cy="-34" r="16" fill="#FFFFFF"/>
        <circle cx="18" cy="-32" r="15" fill="#FFFFFF"/><circle cx="55" cy="-26" r="15" fill="#FFFFFF"/>
        <polygon points="0,-66 20,-46 0,-28 -20,-46" fill="#FFFFFF"/>
      </g>
      <!-- Explorer Cat waving on left -->
      ${miniKitty(240, 645, 58)}
      <path d="M175 618 Q240 538 305 618 Q240 588 175 618 Z" fill="#FFFFFF"/>
      ${starfish(520, 765, 38, 10)}${shell(675, 765, 0.72)}
    `)
  },
  {
    id: 'ocean-command-deck',
    category: 'ocean',
    title: 'Undersea HQ Command Deck',
    detailed: true,
    svg: wrapDetailed(`
      <!-- Giant Curved Panoramic Underwater Dome Window -->
      <path d="M90 485 C90 105 1110 105 1110 485 Z" fill="#FFFFFF"/>
      <path d="M128 485 C128 148 1072 148 1072 485 Z" fill="#FFFFFF"/>
      <!-- Dome structural ribs -->
      <line x1="600" y1="148" x2="600" y2="485"/>
      <path d="M365 188 Q390 340 375 485" fill="none"/>
      <path d="M835 188 Q810 340 825 485" fill="none"/>
      <!-- Ocean life visible outside window! -->
      ${bubbles([[245, 305, 18], [520, 220, 14], [955, 255, 20], [720, 285, 16]])}
      <!-- Cute Whale outside right -->
      <ellipse cx="955" cy="365" rx="95" ry="52" fill="#FFFFFF"/>
      <path d="M862 365 L815 335 L828 365 L815 395 Z" fill="#FFFFFF"/>
      <circle cx="1010" cy="355" r="7" fill="${INK}" stroke="none"/>
      ${fish(245, 395, 0.65, false)}
      ${seaweed(195, 485, 125, 14)}${seaweed(1015, 485, 115, 14)}
      <!-- Two Hero Crew peeking behind console -->
      <!-- Polar Bear Captain (left) -->
      <circle cx="385" cy="395" r="24" fill="#FFFFFF"/><circle cx="495" cy="395" r="24" fill="#FFFFFF"/>
      <circle cx="440" cy="440" r="64" fill="#FFFFFF"/>
      <path d="M378 408 Q440 342 502 408 Z" fill="#FFFFFF"/>
      ${kawaiiEyes(440, 438, 22, 8)}
      <ellipse cx="440" cy="462" rx="10" ry="7" fill="${INK}" stroke="none"/>
      <!-- Penguin Medic (right) -->
      <circle cx="755" cy="442" r="58" fill="#FFFFFF"/>
      <path d="M698 424 Q755 362 812 424 Z" fill="#FFFFFF"/>
      <circle cx="755" cy="392" r="14" fill="#FFFFFF"/>
      <line x1="755" y1="384" x2="755" y2="400" stroke-width="4"/>
      <line x1="747" y1="392" x2="763" y2="392" stroke-width="4"/>
      ${kawaiiEyes(755, 442, 20, 7.5)}
      <polygon points="736,456 774,456 755,480" fill="#FFFFFF"/>
      <!-- Futuristic Command Console Dashboard -->
      <path d="M58 485 L1142 485 L1142 795 L58 795 Z" fill="#FFFFFF"/>
      <rect x="110" y="520" width="235" height="150" rx="18" fill="#FFFFFF"/>
      <path d="M135 615 L185 570 L235 630 L290 560 L325 595" fill="none" stroke-width="6"/>
      <rect x="855" y="520" width="235" height="150" rx="18" fill="#FFFFFF"/>
      <circle cx="972" cy="595" r="52" fill="#FFFFFF"/>
      <line x1="972" y1="595" x2="1008" y2="562" stroke-width="6"/>
      <!-- Center steering helm wheel -->
      ${spokedWheel(600, 625, 118)}
      <!-- Row of glossy console buttons -->
      <circle cx="155" cy="725" r="22" fill="#FFFFFF"/><circle cx="220" cy="725" r="22" fill="#FFFFFF"/><circle cx="285" cy="725" r="22" fill="#FFFFFF"/>
      <circle cx="915" cy="725" r="22" fill="#FFFFFF"/><circle cx="980" cy="725" r="22" fill="#FFFFFF"/><circle cx="1045" cy="725" r="22" fill="#FFFFFF"/>
    `)
  },
  {
    id: 'ocean-bioluminescent-reef',
    category: 'ocean',
    title: 'Deep Sea Coral Kingdom',
    detailed: true,
    svg: wrapDetailed(`
      ${bubbles([[160, 120, 26], [385, 150, 18], [840, 125, 24], [1050, 170, 28], [610, 95, 20]])}
      <!-- Ornate jellyfish top-left & top-right -->
      <path d="M135 280 C135 160 285 160 285 280 Z" fill="#FFFFFF"/>
      <circle cx="180" cy="222" r="14" fill="#FFFFFF"/><circle cx="240" cy="222" r="14" fill="#FFFFFF"/>
      <path d="M165 280 Q145 350 175 405" fill="none"/><path d="M210 280 Q230 355 205 420" fill="none"/><path d="M255 280 Q235 345 265 395" fill="none"/>
      <!-- Giant Sea Floor & Layered Coral Kingdom -->
      <path d="M18 675 Q260 610 560 665 T1182 640 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <!-- Brain Coral & Fan Coral -->
      <ellipse cx="185" cy="675" rx="112" ry="72" fill="#FFFFFF"/>
      <path d="M115 660 Q145 628 175 660 Q205 628 235 660" fill="none"/>
      <path d="M128 700 Q168 675 208 700" fill="none"/>
      ${seaweed(88, 665, 245, 22)}${seaweed(1105, 680, 265, 24)}
      <!-- Giant Open Clam with Glowing Pearl -->
      <path d="M445 670 C410 475 790 475 755 670 Z" fill="#FFFFFF"/>
      <line x1="600" y1="670" x2="495" y2="515"/><line x1="600" y1="670" x2="600" y2="495"/><line x1="600" y1="670" x2="705" y2="515"/>
      <ellipse cx="600" cy="675" rx="175" ry="52" fill="#FFFFFF"/>
      <circle cx="600" cy="635" r="56" fill="#FFFFFF"/>
      ${sparkle(600, 610, 22)}
      <!-- Seahorse left & Patterned Turtle right -->
      <g transform="translate(335, 425)">
        <path d="M0 -85 C58 -85 68 -10 20 12 C52 52 50 112 0 116 C-30 116 -38 82 -14 74 C2 70 8 92 -4 96 C26 98 20 48 -8 24 C-36 -2 -32 -52 0 -64 L-38 -52 L-38 -72 Z" fill="#FFFFFF"/>
        <circle cx="14" cy="-54" r="6" fill="${INK}" stroke="none"/>
      </g>
      <g transform="translate(915, 395)">
        <path d="M-110 20 C-110 -85 110 -85 110 20 C110 64 -110 64 -110 20 Z" fill="#FFFFFF"/>
        <ellipse cx="0" cy="-14" rx="46" ry="28" fill="#FFFFFF"/>
        <circle cx="-135" cy="18" r="36" fill="#FFFFFF"/>
        <circle cx="-146" cy="12" r="7" fill="${INK}" stroke="none"/>
        <ellipse cx="-65" cy="62" rx="34" ry="18" transform="rotate(-24 -65 62)" fill="#FFFFFF"/>
        <ellipse cx="65" cy="62" rx="34" ry="18" transform="rotate(24 65 62)" fill="#FFFFFF"/>
      </g>
      <!-- Mini Sub cruising across top center -->
      <ellipse cx="615" cy="245" rx="115" ry="52" fill="#FFFFFF"/>
      <circle cx="675" cy="242" r="26" fill="#FFFFFF"/>
      <path d="M595 194 Q625 148 665 194 Z" fill="#FFFFFF"/>
      ${starfish(375, 760, 36, 12)}${starfish(835, 765, 38, -14)}${shell(1015, 755, 0.72)}
    `)
  },
  {
    id: 'ocean-arctic-rescue',
    category: 'ocean',
    title: 'Arctic Iceberg Rescue',
    detailed: true,
    svg: wrapDetailed(`
      <!-- Swirling Aurora Borealis Ribbons in sky -->
      <path d="M18 145 Q285 60 560 150 T1182 115" fill="none" stroke-width="18"/>
      <path d="M18 145 Q285 60 560 150 T1182 115" fill="none" stroke="#FFFFFF" stroke-width="9"/>
      <path d="M18 205 Q325 120 640 205 T1182 165" fill="none" stroke-width="14"/>
      <path d="M18 205 Q325 120 640 205 T1182 165" fill="none" stroke="#FFFFFF" stroke-width="6"/>
      ${star(220, 75, 22, 10)}${star(720, 82, 24, 11)}${star(1025, 78, 22, 10)}
      <!-- Faceted Arctic Iceberg Mountains -->
      <polygon points="18,545 145,275 285,395 405,245 545,545" fill="#FFFFFF"/>
      <line x1="145" y1="275" x2="180" y2="545"/><line x1="405" y1="245" x2="365" y2="545"/>
      <polygon points="725,545 875,265 1015,380 1125,295 1182,545" fill="#FFFFFF"/>
      <!-- Snowy Igloo Rescue Pod -->
      <path d="M155 565 A165 155 0 0 1 485 565 Z" fill="#FFFFFF"/>
      <path d="M170 505 Q320 485 470 505" fill="none"/>
      <path d="M210 445 Q320 428 430 445" fill="none"/>
      <line x1="320" y1="410" x2="320" y2="495"/>
      <path d="M265 565 L265 502 A55 55 0 0 1 375 502 L375 565 Z" fill="#FFFFFF"/>
      <!-- Ice shelf foreground + icy ocean water -->
      <path d="M18 545 Q300 595 570 545 L570 675 Q300 715 18 665 Z" fill="#FFFFFF"/>
      <path d="M570 565 Q875 520 1182 575 L1182 824 L18 824 L18 665 Q300 715 570 675 Z" fill="#FFFFFF"/>
      <!-- Manta Sub surfacing on right -->
      <path d="M685 685 Q895 555 1110 665 Q895 735 685 685 Z" fill="#FFFFFF"/>
      <ellipse cx="905" cy="640" rx="95" ry="38" fill="#FFFFFF"/>
      <!-- Polar Bear Captain & Penguin waving on ice floe -->
      <circle cx="115" cy="485" r="18" fill="#FFFFFF"/><circle cx="195" cy="485" r="18" fill="#FFFFFF"/>
      <circle cx="155" cy="520" r="48" fill="#FFFFFF"/>
      <path d="M108 496 Q155 445 202 496 Z" fill="#FFFFFF"/>
      ${kawaiiEyes(155, 520, 17, 6.5)}
      <ellipse cx="155" cy="605" rx="56" ry="52" fill="#FFFFFF"/>
      <ellipse cx="485" cy="585" rx="46" ry="58" fill="#FFFFFF"/>
      <circle cx="485" cy="505" r="38" fill="#FFFFFF"/>
      ${kawaiiEyes(485, 502, 13, 5.5)}
      <polygon points="472,516 498,516 485,534" fill="#FFFFFF"/>
      <!-- Cute Baby Seal on floating ice chunk -->
      <ellipse cx="325" cy="755" rx="145" ry="36" fill="#FFFFFF"/>
      <ellipse cx="325" cy="712" rx="76" ry="38" fill="#FFFFFF"/>
      <circle cx="385" cy="686" r="32" fill="#FFFFFF"/>
      ${kawaiiEyes(388, 682, 11, 5)}
      ${fish(825, 765, 0.72, false)}
    `)
  },

  // ==================== CUTE ANIMALS (+4) ====================
  {
    id: 'animal-woodland-picnic',
    category: 'animals',
    title: 'Woodland Critters Picnic',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(1050, 110, 46)}
      ${bunting(180, 235, 1020, 225, 9)}
      <!-- Leafy Oak Tree behind picnic -->
      <rect x="520" y="255" width="160" height="315" rx="22" fill="#FFFFFF"/>
      <path d="M160 285 C70 250 95 95 265 95 C340 25 560 18 635 88 C745 18 960 45 995 145 C1120 165 1110 315 955 315 L235 315 Z" fill="#FFFFFF"/>
      ${doubleHillsLight()}
      <!-- Big Checkered Picnic Blanket -->
      <polygon points="240,775 375,585 825,585 960,775" fill="#FFFFFF"/>
      <line x1="305" y1="680" x2="895" y2="680"/>
      <line x1="485" y1="585" x2="430" y2="775"/>
      <line x1="600" y1="585" x2="600" y2="775"/>
      <line x1="715" y1="585" x2="770" y2="775"/>
      <!-- Wicker Picnic Basket & Berry Pie -->
      <rect x="505" y="615" width="190" height="105" rx="16" fill="#FFFFFF"/>
      <path d="M535 615 C535 520 665 520 665 615" fill="none" stroke-width="10"/>
      <line x1="505" y1="655" x2="695" y2="655"/><line x1="505" y1="690" x2="695" y2="690"/>
      <ellipse cx="600" cy="742" rx="68" ry="24" fill="#FFFFFF"/>
      <!-- Bunny on left -->
      <ellipse cx="195" cy="435" rx="22" ry="72" transform="rotate(-12 195 435)" fill="#FFFFFF"/>
      <ellipse cx="245" cy="435" rx="22" ry="72" transform="rotate(12 245 435)" fill="#FFFFFF"/>
      <circle cx="220" cy="520" r="56" fill="#FFFFFF"/>
      ${kawaiiEyes(220, 518, 20, 7.5)}
      <ellipse cx="220" cy="635" rx="64" ry="70" fill="#FFFFFF"/>
      <!-- Fox on right -->
      <polygon points="915,470 905,395 965,442" fill="#FFFFFF"/>
      <polygon points="1035,470 1045,395 985,442" fill="#FFFFFF"/>
      <ellipse cx="975" cy="518" rx="68" ry="54" fill="#FFFFFF"/>
      ${kawaiiEyes(975, 512, 24, 7.5)}
      <ellipse cx="975" cy="635" rx="64" ry="68" fill="#FFFFFF"/>
      <path d="M1035 645 C1115 625 1130 535 1085 520 C1055 555 1035 605 1035 645 Z" fill="#FFFFFF"/>
      <!-- Tiny cute hedgehog in front left -->
      <path d="M115 745 C115 675 245 675 245 745 Z" fill="#FFFFFF"/>
      <circle cx="215" cy="726" r="6" fill="${INK}" stroke="none"/>
      ${daisy(1080, 735, 26, true, 815)}${butterfly(395, 390, 0.65, -14)}
    `)
  },
  {
    id: 'animal-mandala-butterfly',
    category: 'animals',
    title: 'Mandala Butterfly Meadow',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(600, 102, 46, false)}
      ${cloud(185, 110, 0.85)}${cloud(1015, 110, 0.85)}
      <!-- Detailed symmetrical Mandala Butterfly -->
      <!-- Upper wings -->
      <path d="M578 320 C410 100 115 170 195 385 C255 510 470 460 578 402 Z" fill="#FFFFFF"/>
      <path d="M622 320 C790 100 1085 170 1005 385 C945 510 730 460 622 402 Z" fill="#FFFFFF"/>
      <!-- Lower wings -->
      <path d="M578 410 C400 445 250 565 365 655 C480 725 565 580 584 475 Z" fill="#FFFFFF"/>
      <path d="M622 410 C800 445 950 565 835 655 C720 725 635 580 616 475 Z" fill="#FFFFFF"/>
      <!-- Ornate Mandala petals, scallops & teardrops inside upper wings -->
      <ellipse cx="365" cy="270" rx="102" ry="62" transform="rotate(-18 365 270)" fill="#FFFFFF"/>
      <ellipse cx="365" cy="270" rx="58" ry="32" transform="rotate(-18 365 270)" fill="#FFFFFF"/>
      <ellipse cx="835" cy="270" rx="102" ry="62" transform="rotate(18 835 270)" fill="#FFFFFF"/>
      <ellipse cx="835" cy="270" rx="58" ry="32" transform="rotate(18 835 270)" fill="#FFFFFF"/>
      <circle cx="245" cy="265" r="24" fill="#FFFFFF"/><circle cx="245" cy="345" r="28" fill="#FFFFFF"/>
      <circle cx="955" cy="265" r="24" fill="#FFFFFF"/><circle cx="955" cy="345" r="28" fill="#FFFFFF"/>
      ${heart(425, 385, 28)}${heart(775, 385, 28)}
      <circle cx="485" cy="250" r="22" fill="#FFFFFF"/><circle cx="715" cy="250" r="22" fill="#FFFFFF"/>
      <!-- Lower wing ornate scallops & flowers -->
      ${daisy(425, 565, 42)}${daisy(775, 565, 42)}
      <circle cx="355" cy="525" r="18" fill="#FFFFFF"/><circle cx="845" cy="525" r="18" fill="#FFFFFF"/>
      <circle cx="475" cy="645" r="18" fill="#FFFFFF"/><circle cx="725" cy="645" r="18" fill="#FFFFFF"/>
      <!-- Antennae & smiling segmented body -->
      <path d="M582 250 Q525 145 465 155" fill="none" stroke-width="7"/>
      <circle cx="462" cy="155" r="14" fill="#FFFFFF"/>
      <path d="M618 250 Q675 145 735 155" fill="none" stroke-width="7"/>
      <circle cx="738" cy="155" r="14" fill="#FFFFFF"/>
      <rect x="572" y="305" width="56" height="255" rx="28" fill="#FFFFFF"/>
      <line x1="572" y1="365" x2="628" y2="365"/><line x1="572" y1="425" x2="628" y2="425"/><line x1="572" y1="485" x2="628" y2="485"/>
      <circle cx="600" cy="272" r="46" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 266, 17, 7.5)}
      <path d="M584 288 Q600 302 616 288" fill="none" stroke-width="4.5"/>
      <!-- Layered meadow flowers along bottom -->
      <path d="M18 710 Q300 665 600 715 T1182 690 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      ${daisy(110, 745, 34, true, 824)}${daisy(225, 760, 28, true, 824)}
      ${daisy(600, 755, 34, true, 824)}
      ${daisy(975, 760, 28, true, 824)}${daisy(1090, 745, 34, true, 824)}
    `)
  },
  {
    id: 'animal-cozy-barnyard',
    category: 'animals',
    title: 'Cozy Barn & Farmyard',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(140, 110, 48)}
      ${cloud(520, 95, 0.85)}${cloud(1020, 115, 0.92)}
      <!-- Tall Windmill on right -->
      <polygon points="945,565 985,245 1035,245 1075,565" fill="#FFFFFF"/>
      <line x1="960" y1="435" x2="1060" y2="435"/><line x1="972" y1="335" x2="1048" y2="335"/>
      <g transform="translate(1010, 240)">
        <rect x="-14" y="-125" width="28" height="250" rx="8" fill="#FFFFFF"/>
        <rect x="-125" y="-14" width="250" height="28" rx="8" fill="#FFFFFF"/>
        <circle cx="0" cy="0" r="24" fill="#FFFFFF"/>
      </g>
      <!-- Classic Gambrel Red Barn -->
      <path d="M185 570 L185 370 L255 245 L425 185 L595 245 L665 370 L665 570 Z" fill="#FFFFFF"/>
      <!-- Barn roof trim -->
      <path d="M155 385 L235 230 L425 162 L615 230 L695 385" fill="none" stroke-width="14"/>
      <rect x="375" y="255" width="100" height="86" rx="8" fill="#FFFFFF"/>
      <line x1="375" y1="255" x2="475" y2="341"/><line x1="475" y1="255" x2="375" y2="341"/>
      <!-- Double cross-braced barn doors -->
      <rect x="315" y="405" width="220" height="165" rx="6" fill="#FFFFFF"/>
      <line x1="425" y1="405" x2="425" y2="570"/>
      <line x1="315" y1="405" x2="425" y2="570"/><line x1="425" y1="405" x2="315" y2="570"/>
      <line x1="425" y1="405" x2="535" y2="570"/><line x1="535" y1="405" x2="425" y2="570"/>
      <!-- Silo next to barn -->
      <rect x="665" y="265" width="145" height="305" fill="#FFFFFF"/>
      <path d="M665 265 A72.5 65 0 0 1 810 265 Z" fill="#FFFFFF"/>
      <line x1="665" y1="355" x2="810" y2="355"/><line x1="665" y1="455" x2="810" y2="455"/>
      <!-- Rolling meadow + duck pond -->
      <path d="M18 555 Q360 515 680 560 T1182 540 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <ellipse cx="955" cy="725" rx="165" ry="62" fill="#FFFFFF"/>
      <ellipse cx="945" cy="705" rx="44" ry="26" fill="#FFFFFF"/>
      <circle cx="978" cy="672" r="22" fill="#FFFFFF"/>
      <polygon points="996,668 1020,675 996,682" fill="#FFFFFF"/>
      <!-- Cute Sheep & Chicken foreground -->
      <circle cx="245" cy="665" r="46" fill="#FFFFFF"/><circle cx="285" cy="645" r="42" fill="#FFFFFF"/>
      <circle cx="325" cy="670" r="42" fill="#FFFFFF"/><circle cx="215" cy="680" r="38" fill="#FFFFFF"/>
      <circle cx="348" cy="676" r="34" fill="#FFFFFF"/>
      ${kawaiiEyes(348, 672, 12, 5)}
      <rect x="235" y="710" width="20" height="44" rx="6" fill="#FFFFFF"/>
      <rect x="295" y="710" width="20" height="44" rx="6" fill="#FFFFFF"/>
      <!-- Cute little red tractor -->
      <rect x="495" y="650" width="145" height="65" rx="12" fill="#FFFFFF"/>
      <rect x="495" y="595" width="76" height="62" rx="10" fill="#FFFFFF"/>
      <rect x="615" y="610" width="18" height="42" rx="5" fill="#FFFFFF"/>
      <circle cx="525" cy="725" r="42" fill="#FFFFFF"/><circle cx="525" cy="725" r="18" fill="#FFFFFF"/>
      <circle cx="628" cy="740" r="26" fill="#FFFFFF"/><circle cx="628" cy="740" r="10" fill="#FFFFFF"/>
      ${daisy(110, 745, 26, true, 824)}
    `)
  },
  {
    id: 'animal-jungle-treehouse',
    category: 'animals',
    title: 'Jungle Treehouse Adventure',
    detailed: true,
    svg: wrapDetailed(`
      <!-- Tropical Waterfall & Rocks on left -->
      <path d="M90 120 L275 120 L315 670 L55 670 Z" fill="#FFFFFF"/>
      <line x1="145" y1="150" x2="135" y2="610"/><line x1="210" y1="150" x2="225" y2="610"/>
      <ellipse cx="185" cy="665" rx="155" ry="42" fill="#FFFFFF"/>
      <!-- Palm Trees framing left and right -->
      <path d="M1045 720 C1020 515 1035 335 1055 215 L1095 225 C1080 355 1070 520 1105 720 Z" fill="#FFFFFF"/>
      <path d="M1070 215 C975 115 895 160 885 205 C955 185 1020 205 1070 225 Z" fill="#FFFFFF"/>
      <path d="M1070 215 C990 70 1075 45 1125 90 C1085 130 1075 170 1070 215 Z" fill="#FFFFFF"/>
      <path d="M1070 215 C1135 150 1175 185 1175 245 C1135 215 1105 215 1070 225 Z" fill="#FFFFFF"/>
      <!-- Hanging vine -->
      <path d="M18 85 Q320 185 600 105 Q880 185 1182 95" fill="none" stroke-width="6"/>
      ${daisy(425, 130, 22)}${daisy(775, 130, 22)}
      <!-- Cozy Jungle Treehouse Deck on right-center -->
      <rect x="645" y="345" width="235" height="195" rx="16" fill="#FFFFFF"/>
      <polygon points="600,355 762,215 925,355" fill="#FFFFFF"/>
      <circle cx="762" cy="435" r="42" fill="#FFFFFF"/>
      <path d="M620 535 L900 535 L900 568 L620 568 Z" fill="#FFFFFF"/>
      <!-- Rope ladder dropping down -->
      <line x1="715" y1="568" x2="715" y2="715" stroke-width="6"/>
      <line x1="805" y1="568" x2="805" y2="715" stroke-width="6"/>
      <line x1="715" y1="605" x2="805" y2="605"/><line x1="715" y1="645" x2="805" y2="645"/><line x1="715" y1="685" x2="805" y2="685"/>
      <!-- Ground bank -->
      <path d="M18 695 Q360 650 720 695 T1182 675 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <!-- Smiling Baby Elephant waving on left -->
      <rect x="335" y="645" width="52" height="110" rx="20" fill="#FFFFFF"/>
      <rect x="445" y="645" width="52" height="110" rx="20" fill="#FFFFFF"/>
      <ellipse cx="420" cy="605" rx="108" ry="88" fill="#FFFFFF"/>
      <ellipse cx="420" cy="485" rx="68" ry="76" transform="rotate(-12 420 485)" fill="#FFFFFF"/>
      <circle cx="495" cy="490" r="82" fill="#FFFFFF"/>
      <path d="M555 495 C615 505 635 430 600 390 L570 400 C590 432 572 465 538 465 Z" fill="#FFFFFF"/>
      <circle cx="520" cy="468" r="10" fill="${INK}" stroke="none"/>
      <!-- Cute Panda waving from treehouse window -->
      <circle cx="728" cy="400" r="18" fill="#FFFFFF"/><circle cx="796" cy="400" r="18" fill="#FFFFFF"/>
      <circle cx="762" cy="435" r="36" fill="#FFFFFF"/>
      ${kawaiiEyes(762, 434, 13, 5.5)}
      <!-- Tropical hibiscus flowers & leaves -->
      ${daisy(110, 745, 32)}${daisy(965, 740, 32)}
      ${heart(600, 295, 22)}
    `)
  },

  // ==================== PRINCESS & TREATS (+4) ====================
  {
    id: 'treat-princess-ballroom',
    category: 'princess-treats',
    title: 'Princess Ballroom Palace',
    detailed: true,
    svg: wrapDetailed(`
      <!-- Grand Stained-Glass Rose Window behind Princess -->
      <path d="M345 555 L345 270 A255 245 0 0 1 855 270 L855 555 Z" fill="#FFFFFF"/>
      <circle cx="600" cy="275" r="145" fill="#FFFFFF"/>
      <circle cx="600" cy="275" r="76" fill="#FFFFFF"/>
      <line x1="600" y1="130" x2="600" y2="420"/><line x1="455" y1="275" x2="745" y2="275"/>
      <line x1="497" y1="172" x2="703" y2="378"/><line x1="703" y1="172" x2="497" y2="378"/>
      <!-- Royal Draped Curtains framing sides -->
      <path d="M18 16 L330 16 C310 195 235 280 18 335 Z" fill="#FFFFFF"/>
      <path d="M18 335 C155 395 165 555 18 615 Z" fill="#FFFFFF"/>
      <path d="M1182 16 L870 16 C890 195 965 280 1182 335 Z" fill="#FFFFFF"/>
      <path d="M1182 335 C1045 395 1035 555 1182 615 Z" fill="#FFFFFF"/>
      <!-- Sparkly Chandelier hanging top center -->
      <line x1="600" y1="16" x2="600" y2="75" stroke-width="5"/>
      <path d="M475 105 Q600 155 725 105" fill="none" stroke-width="7"/>
      <ellipse cx="475" cy="92" rx="12" ry="18" fill="#FFFFFF"/>
      <ellipse cx="600" cy="116" rx="12" ry="18" fill="#FFFFFF"/>
      <ellipse cx="725" cy="92" rx="12" ry="18" fill="#FFFFFF"/>
      <!-- Checkered Marble Ballroom Floor -->
      <line x1="18" y1="620" x2="1182" y2="620"/>
      <line x1="18" y1="685" x2="1182" y2="685"/>
      <line x1="18" y1="755" x2="1182" y2="755"/>
      <line x1="210" y1="620" x2="90" y2="824"/><line x1="390" y1="620" x2="320" y2="824"/>
      <line x1="810" y1="620" x2="880" y2="824"/><line x1="990" y1="620" x2="1110" y2="824"/>
      <!-- Detailed Princess in Multi-Tiered Scalloped Ballgown -->
      <path d="M510 420 L690 420 L875 765 Q600 818 325 765 Z" fill="#FFFFFF"/>
      <path d="M450 535 Q525 570 600 535 Q675 570 750 535" fill="none"/>
      <path d="M395 645 Q465 685 535 645 Q600 685 665 645 Q735 685 805 645" fill="none"/>
      <path d="M342 745 Q430 785 515 745 Q600 785 685 745 Q770 785 858 745" fill="none"/>
      ${heart(600, 585, 28)}
      <circle cx="485" cy="425" r="38" fill="#FFFFFF"/><circle cx="715" cy="425" r="38" fill="#FFFFFF"/>
      <path d="M460 442 L365 390" fill="none" stroke-width="24"/><path d="M460 442 L365 390" stroke="#FFFFFF" stroke-width="13"/>
      <path d="M740 442 L845 385" fill="none" stroke-width="24"/><path d="M740 442 L845 385" stroke="#FFFFFF" stroke-width="13"/>
      <line x1="850" y1="380" x2="925" y2="270" stroke-width="6"/>
      ${star(938, 245, 32, 14)}
      <path d="M465 365 C430 225 505 145 600 145 C695 145 770 225 735 365 C755 415 710 445 600 445 C490 445 445 415 465 365 Z" fill="#FFFFFF"/>
      <circle cx="600" cy="300" r="106" fill="#FFFFFF"/>
      <path d="M495 276 Q555 215 600 248 Q645 215 705 276" fill="#FFFFFF"/>
      ${crown(600, 152, 0.72)}
      ${kawaiiEyes(600, 302, 40, 13)}
      <path d="M570 348 Q600 374 630 348" fill="none" stroke-width="5.5"/>
      ${sparkle(225, 455, 24)}${sparkle(975, 455, 24)}
    `)
  },
  {
    id: 'treat-mermaid-palace',
    category: 'princess-treats',
    title: 'Mermaid Queen Shell Palace',
    detailed: true,
    svg: wrapDetailed(`
      ${bubbles([[145, 130, 26], [230, 220, 16], [1055, 125, 28], [970, 210, 18]])}
      <!-- Ornate Spiral-Shell Undersea Castle on right -->
      <rect x="650" y="340" width="365" height="335" rx="22" fill="#FFFFFF"/>
      <!-- Center spiral conch tower -->
      <path d="M760 350 C760 220 832 105 832 105 C832 105 905 220 905 350 Z" fill="#FFFFFF"/>
      <path d="M778 290 Q832 308 888 290" fill="none"/><path d="M795 230 Q832 246 870 230" fill="none"/>
      <!-- Side scalloped shell towers -->
      <path d="M625 350 C610 235 675 185 715 235 C740 270 735 350 735 350 Z" fill="#FFFFFF"/>
      <path d="M930 350 C930 270 925 235 950 235 C990 185 1055 235 1040 350 Z" fill="#FFFFFF"/>
      <!-- Pearl Arch Doorway -->
      <path d="M765 675 L765 545 A68 68 0 0 1 901 545 L901 675 Z" fill="#FFFFFF"/>
      <circle cx="755" cy="545" r="11" fill="#FFFFFF"/><circle cx="775" cy="495" r="11" fill="#FFFFFF"/>
      <circle cx="833" cy="468" r="12" fill="#FFFFFF"/><circle cx="890" cy="495" r="11" fill="#FFFFFF"/><circle cx="910" cy="545" r="11" fill="#FFFFFF"/>
      <circle cx="705" cy="435" r="32" fill="#FFFFFF"/><circle cx="960" cy="435" r="32" fill="#FFFFFF"/>
      <!-- Sandy Ocean Floor & Seaweed -->
      <path d="M18 675 Q300 620 600 670 T1182 650 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      ${seaweed(75, 765, 290, 26)}${seaweed(1110, 765, 290, 26)}
      <!-- Mermaid Queen sitting on rock on left -->
      <path d="M125 785 C135 605 385 565 495 625 C575 660 585 735 585 785 Z" fill="#FFFFFF"/>
      <path d="M355 545 C475 555 565 625 635 620 C670 570 725 560 740 595 C748 632 698 655 655 655 C695 680 720 728 688 748 C655 765 622 715 615 675 C490 688 370 645 315 595 Z" fill="#FFFFFF"/>
      <path d="M445 572 Q458 608 425 625" fill="none"/><path d="M515 595 Q528 630 495 645" fill="none"/>
      <path d="M275 435 L360 435 L378 555 L258 555 Z" fill="#FFFFFF"/>
      ${shell(295, 485, 0.36)}${shell(342, 485, 0.36)}
      <path d="M185 435 C155 255 265 185 318 185 C410 185 470 265 435 405 C460 462 390 472 318 448 C240 468 175 458 185 435 Z" fill="#FFFFFF"/>
      <circle cx="318" cy="335" r="95" fill="#FFFFFF"/>
      ${crown(318, 198, 0.58)}
      ${kawaiiEyes(318, 338, 34, 12)}
      <path d="M294 378 Q318 400 342 378" fill="none" stroke-width="5"/>
      ${starfish(205, 745, 38, 12)}${shell(975, 755, 0.78)}${fish(555, 215, 0.68, false)}
    `)
  },
  {
    id: 'treat-candy-castle',
    category: 'princess-treats',
    title: 'Sweet Candy Castle',
    detailed: true,
    svg: wrapDetailed(`
      ${cloud(145, 105, 0.8)}${cloud(1055, 105, 0.85)}${sparkle(595, 68, 24)}
      <!-- Giant Gingerbread / Candy Palace -->
      <rect x="330" y="345" width="540" height="320" rx="18" fill="#FFFFFF"/>
      <!-- Frosted icing roof drips -->
      <path d="M312 345 L888 345 L888 395 Q840 432 792 395 Q744 432 696 395 Q648 432 600 395 Q552 432 504 395 Q456 432 408 395 Q360 432 312 395 Z" fill="#FFFFFF"/>
      <!-- Side Waffle Cone Towers -->
      <rect x="240" y="255" width="115" height="410" rx="14" fill="#FFFFFF"/>
      <polygon points="220,255 297,95 375,255" fill="#FFFFFF"/>
      <line x1="255" y1="185" x2="340" y2="185"/><line x1="240" y1="220" x2="355" y2="220"/>
      <rect x="845" y="255" width="115" height="410" rx="14" fill="#FFFFFF"/>
      <polygon points="825,255 902,95 980,255" fill="#FFFFFF"/>
      <line x1="860" y1="185" x2="945" y2="185"/><line x1="845" y1="220" x2="960" y2="220"/>
      <!-- Center Swirl Tower -->
      <rect x="520" y="195" width="160" height="150" rx="14" fill="#FFFFFF"/>
      <polygon points="495,195 600,68 705,195" fill="#FFFFFF"/>
      <circle cx="600" cy="60" r="22" fill="#FFFFFF"/>
      <!-- Peppermint Swirl Windows -->
      <circle cx="435" cy="490" r="44" fill="#FFFFFF"/>
      <path d="M435 490 A12 12 0 0 1 447 490 A26 26 0 0 1 410 490" fill="none" stroke-width="5"/>
      <circle cx="765" cy="490" r="44" fill="#FFFFFF"/>
      <path d="M765 490 A12 12 0 0 1 777 490 A26 26 0 0 1 740 490" fill="none" stroke-width="5"/>
      <!-- Giant Heart Cookie Door -->
      <path d="M525 665 L525 545 A75 75 0 0 1 675 545 L675 665 Z" fill="#FFFFFF"/>
      ${heart(600, 560, 26)}
      <!-- Lollipop Trees left & right -->
      <rect x="112" y="455" width="24" height="210" rx="8" fill="#FFFFFF"/>
      <circle cx="124" cy="410" r="72" fill="#FFFFFF"/>
      <path d="M124 410 A16 16 0 0 1 140 410 A34 34 0 0 1 90 410 A52 52 0 0 1 174 410" fill="none" stroke-width="6"/>
      <rect x="1064" y="455" width="24" height="210" rx="8" fill="#FFFFFF"/>
      <circle cx="1076" cy="410" r="72" fill="#FFFFFF"/>
      <path d="M1076 410 A16 16 0 0 1 1092 410 A34 34 0 0 1 1042 410 A52 52 0 0 1 1126 410" fill="none" stroke-width="6"/>
      <!-- Frosted Cupcake Hills + Wafer Bridge over Ice-Cream River -->
      <path d="M18 655 Q300 620 600 655 T1182 635 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <path d="M18 755 Q300 700 600 755 T1182 735 L1182 824 L18 824 Z" fill="#FFFFFF"/>
      <rect x="495" y="665" width="210" height="82" rx="14" fill="#FFFFFF"/>
      <line x1="530" y1="665" x2="530" y2="747"/><line x1="565" y1="665" x2="565" y2="747"/>
      <line x1="600" y1="665" x2="600" y2="747"/><line x1="635" y1="665" x2="635" y2="747"/><line x1="670" y1="665" x2="670" y2="747"/>
      ${cupcakeBody(225, 710, 0.58)}${cupcakeBody(975, 710, 0.58)}
    `)
  },
  {
    id: 'treat-teapot-cottage',
    category: 'princess-treats',
    title: 'Fairy Teapot Cottage',
    detailed: true,
    svg: wrapDetailed(`
      ${sun(135, 105, 46)}${cloud(1020, 105, 0.9)}
      ${butterfly(265, 235, 0.68, -14)}${butterfly(930, 240, 0.65, 16)}
      ${doubleHillsLight()}
      <!-- Whimsical Giant Teapot Handle (left) & Spout (right) -->
      <path d="M375 345 C205 335 190 565 375 565" fill="none" stroke-width="46"/>
      <path d="M375 345 C205 335 190 565 375 565" fill="none" stroke="#FFFFFF" stroke-width="28"/>
      <path d="M815 445 Q925 390 985 280 L1035 305 Q965 465 820 535 Z" fill="#FFFFFF"/>
      <!-- Teapot Main Cottage Body -->
      <ellipse cx="600" cy="485" rx="265" ry="205" fill="#FFFFFF"/>
      <!-- Shingled Teapot Lid Roof -->
      <path d="M370 335 Q600 180 830 335 Z" fill="#FFFFFF"/>
      <path d="M425 285 Q485 315 540 285 Q600 315 660 285 Q715 315 775 285" fill="none"/>
      <circle cx="600" cy="195" r="36" fill="#FFFFFF"/>
      <!-- Cute Cottage Chimney Puff -->
      ${cloud(1035, 215, 0.58)}
      <!-- Round Stained-Glass Windows & Heart Door -->
      <circle cx="465" cy="450" r="46" fill="#FFFFFF"/>
      <line x1="465" y1="404" x2="465" y2="496"/><line x1="419" y1="450" x2="511" y2="450"/>
      <circle cx="735" cy="450" r="46" fill="#FFFFFF"/>
      <line x1="735" y1="404" x2="735" y2="496"/><line x1="689" y1="450" x2="781" y2="450"/>
      <path d="M535 675 L535 535 A65 65 0 0 1 665 535 L665 675 Z" fill="#FFFFFF"/>
      ${heart(600, 540, 22)}
      <circle cx="640" cy="605" r="9" fill="${INK}" stroke="none"/>
      <!-- Winding Cobblestone Path -->
      <ellipse cx="600" cy="705" rx="76" ry="22" fill="#FFFFFF"/>
      <ellipse cx="555" cy="755" rx="84" ry="24" fill="#FFFFFF"/>
      <ellipse cx="635" cy="795" rx="88" ry="22" fill="#FFFFFF"/>
      <!-- Toadstool Tea Chairs & Flowers -->
      <rect x="190" y="695" width="44" height="82" rx="12" fill="#FFFFFF"/>
      <path d="M140 700 C140 622 284 622 284 700 Z" fill="#FFFFFF"/>
      <circle cx="185" cy="662" r="12" fill="#FFFFFF"/><circle cx="240" cy="660" r="14" fill="#FFFFFF"/>
      <rect x="965" y="695" width="44" height="82" rx="12" fill="#FFFFFF"/>
      <path d="M915 700 C915 622 1059 622 1059 700 Z" fill="#FFFFFF"/>
      <circle cx="960" cy="662" r="12" fill="#FFFFFF"/><circle cx="1015" cy="660" r="14" fill="#FFFFFF"/>
      ${lantern(385, 620, 540)}${lantern(815, 620, 540)}
      ${daisy(110, 745, 26, true, 824)}${daisy(1090, 745, 26, true, 824)}
    `)
  }
];

function spokedWheel(cx, cy, r) {
  let spokes = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    spokes += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * (r - 12)).toFixed(1)}" y2="${(cy + Math.sin(a) * (r - 12)).toFixed(1)}" stroke-width="5"/>`;
  }
  return `<g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 14}" fill="#FFFFFF"/>
    ${spokes}
    <circle cx="${cx}" cy="${cy}" r="18" fill="#FFFFFF"/>
  </g>`;
}

function doubleHillsLight() {
  return `<path d="M18 575 Q300 475 600 570 T1182 540 L1182 824 L18 824 Z" fill="#FFFFFF"/>
    <path d="M18 650 Q380 585 760 645 T1182 618 L1182 824 L18 824 Z" fill="#FFFFFF"/>`;
}
