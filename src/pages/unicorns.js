import {
  wrapSvg, INK, cloud, sun, hills, doubleHills, star, sparkle, heart, daisy,
  kawaiiEyes, sleepyEyes, rainbowArch, bubbles, seaweed, crown, cupcakeBody, butterfly
} from './svgHelpers.js';

function standingUnicorn(cx, cy, s = 1, wings = false, sleeping = false) {
  const wingSvg = wings
    ? `<path d="M${cx - 25} ${cy - 25} C${cx - 115} ${cy - 155} ${cx - 185} ${cy - 75} ${cx - 115} ${cy - 20} C${cx - 155} ${cy - 2} ${cx - 115} ${cy + 30} ${cx - 65} ${cy + 12} C${cx - 95} ${cy + 42} ${cx - 48} ${cy + 56} ${cx - 8} ${cy + 20} Z" fill="#FFFFFF"/>
       <path d="M${cx - 32} ${cy - 10} C${cx - 92} ${cy - 92} ${cx - 125} ${cy - 48} ${cx - 85} ${cy - 8}" fill="none"/>`
    : '';
  const eyeSvg = sleeping
    ? `<path d="M${cx + 88} ${cy - 112} Q${cx + 106} ${cy - 94} ${cx + 124} ${cy - 112}" fill="none" stroke-width="6"/>`
    : `<circle cx="${cx + 106}" cy="${cy - 118}" r="12" fill="${INK}" stroke="none"/>
       <circle cx="${cx + 111}" cy="${cy - 123}" r="4.5" fill="#FFFFFF" stroke="none"/>
       <path d="M${cx + 90} ${cy - 126} L${cx + 98} ${cy - 119}" stroke-width="5"/>`;
  return `<g>
    <!-- Tail -->
    <path d="M${cx - 122} ${cy + 14} C${cx - 215} ${cy - 10} ${cx - 238} ${cy + 102} ${cx - 152} ${cy + 116} C${cx - 178} ${cy + 84} ${cx - 165} ${cy + 48} ${cx - 116} ${cy + 48} Z" fill="#FFFFFF"/>
    <path d="M${cx - 128} ${cy + 30} C${cx - 190} ${cy + 30} ${cx - 198} ${cy + 86} ${cx - 158} ${cy + 106}" fill="none"/>
    <!-- Back legs -->
    <rect x="${cx - 108}" y="${cy + 78}" width="42" height="122" rx="18" fill="#FFFFFF"/>
    <rect x="${cx + 18}" y="${cy + 78}" width="42" height="122" rx="18" fill="#FFFFFF"/>
    <!-- Body -->
    <ellipse cx="${cx - 18}" cy="${cy + 42}" rx="126" ry="76" fill="#FFFFFF"/>
    <!-- Front legs -->
    <rect x="${cx - 64}" y="${cy + 86}" width="44" height="124" rx="18" fill="#FFFFFF"/>
    <rect x="${cx + 58}" y="${cy + 82}" width="44" height="128" rx="18" fill="#FFFFFF"/>
    <!-- Hooves -->
    <rect x="${cx - 108}" y="${cy + 174}" width="42" height="28" rx="10" fill="#FFFFFF"/>
    <rect x="${cx + 18}" y="${cy + 174}" width="42" height="28" rx="10" fill="#FFFFFF"/>
    <rect x="${cx - 64}" y="${cy + 182}" width="44" height="28" rx="10" fill="#FFFFFF"/>
    <rect x="${cx + 58}" y="${cy + 182}" width="44" height="28" rx="10" fill="#FFFFFF"/>
    ${wingSvg}
    <!-- Neck -->
    <path d="M${cx + 22} ${cy - 4} L${cx + 68} ${cy - 128} L${cx + 132} ${cy - 104} L${cx + 102} ${cy + 28} Z" fill="#FFFFFF"/>
    <!-- Mane -->
    <path d="M${cx + 58} ${cy - 135} C${cx - 8} ${cy - 128} ${cx - 26} ${cy - 68} ${cx + 14} ${cy - 46} C${cx - 20} ${cy - 24} ${cx - 6} ${cy + 24} ${cx + 36} ${cy + 14} C${cx + 52} ${cy - 20} ${cx + 58} ${cy - 88} ${cx + 80} ${cy - 118} Z" fill="#FFFFFF"/>
    <path d="M${cx + 14} ${cy - 76} Q${cx + 42} ${cy - 68} ${cx + 62} ${cy - 80}" fill="none"/>
    <path d="M${cx + 8} ${cy - 26} Q${cx + 36} ${cy - 20} ${cx + 52} ${cy - 34}" fill="none"/>
    <!-- Horn -->
    <path d="M${cx + 98} ${cy - 172} L${cx + 148} ${cy - 270} L${cx + 138} ${cy - 160} Z" fill="#FFFFFF"/>
    <line x1="${cx + 114}" y1="${cy - 204}" x2="${cx + 142}" y2="${cy - 196}"/>
    <line x1="${cx + 128}" y1="${cy - 234}" x2="${cx + 144}" y2="${cy - 228}"/>
    <!-- Ear -->
    <path d="M${cx + 60} ${cy - 164} L${cx + 76} ${cy - 232} L${cx + 108} ${cy - 172} Z" fill="#FFFFFF"/>
    <path d="M${cx + 72} ${cy - 172} L${cx + 78} ${cy - 206} L${cx + 94} ${cy - 175} Z" fill="#FFFFFF"/>
    <!-- Head & muzzle -->
    <ellipse cx="${cx + 108}" cy="${cy - 118}" rx="68" ry="62" fill="#FFFFFF"/>
    <ellipse cx="${cx + 158}" cy="${cy - 94}" rx="48" ry="40" fill="#FFFFFF"/>
    <ellipse cx="${cx + 114}" cy="${cy - 116}" rx="62" ry="56" fill="#FFFFFF" stroke="none"/>
    <!-- Forelock -->
    <path d="M${cx + 74} ${cy - 162} C${cx + 92} ${cy - 192} ${cx + 136} ${cy - 180} ${cx + 144} ${cy - 146} C${cx + 120} ${cy - 150} ${cx + 98} ${cy - 144} ${cx + 74} ${cy - 162} Z" fill="#FFFFFF"/>
    ${eyeSvg}
    <ellipse cx="${cx + 80}" cy="${cy - 88}" rx="18" ry="11" fill="#FFFFFF"/>
    <circle cx="${cx + 184}" cy="${cy - 98}" r="5.5" fill="${INK}" stroke="none"/>
    <path d="M${cx + 152}" y="${cy}" d2="0" stroke="none"/>
    <path d="M${cx + 146} ${cy - 72} Q${cx + 174} ${cy - 54} ${cx + 196} ${cy - 78}" fill="none" stroke-width="5.5"/>
  </g>`.replace(`<path d="M${cx + 152}" y="${cy}" d2="0" stroke="none"/>`, '');
}

export const UNICORN_PAGES = [
  {
    id: 'unicorn-rainbow',
    category: 'unicorns',
    title: 'Rainbow Unicorn',
    svg: wrapSvg(`
      ${rainbowArch(600, 610, 440, 36, 5)}
      ${sun(150, 125, 56)}
      ${cloud(1020, 150, 1.05)}
      ${star(265, 210, 28, 12)}
      ${sparkle(950, 300, 24)}
      ${doubleHills()}
      ${standingUnicorn(575, 495, 1, false, false)}
      ${daisy(185, 680, 32, true, 830)}
      ${daisy(1010, 675, 34, true, 830)}
      ${heart(870, 290, 24)}
    `)
  },
  {
    id: 'unicorn-cloud-nap',
    category: 'unicorns',
    title: 'Sleepy Cloud Unicorn',
    svg: wrapSvg(`
      <!-- Crescent moon -->
      <path d="M980 80 A105 105 0 1 0 1075 215 A82 82 0 1 1 980 80 Z" fill="#FFFFFF"/>
      ${star(190, 150, 34, 15)}
      ${star(360, 110, 22, 10)}
      ${star(760, 120, 28, 12)}
      ${sparkle(140, 310, 26)}
      ${sparkle(1060, 360, 28)}
      ${star(290, 360, 20, 9)}
      <!-- Big fluffy cloud bed -->
      <path d="M210 690 C120 690 95 570 185 545 C185 455 315 430 375 495 C430 415 620 405 690 485 C770 420 915 445 925 535 C1030 530 1085 690 960 690 Z" fill="#FFFFFF"/>
      <!-- Curled sleeping unicorn on cloud -->
      <ellipse cx="565" cy="545" rx="185" ry="96" fill="#FFFFFF"/>
      <path d="M385 545 C295 505 265 625 365 655 C395 625 400 585 425 565 Z" fill="#FFFFFF"/>
      <path d="M620 470 L660 350 L755 385 L725 505 Z" fill="#FFFFFF"/>
      <path d="M652 342 C580 345 545 415 595 455 C570 485 595 520 645 505 Z" fill="#FFFFFF"/>
      <path d="M712 315 L775 215 L765 335 Z" fill="#FFFFFF"/>
      <line x1="734" y1="278" x2="768" y2="286"/>
      <path d="M668 320 L678 242 L724 316 Z" fill="#FFFFFF"/>
      <ellipse cx="730" cy="395" rx="82" ry="68" fill="#FFFFFF"/>
      <path d="M716 392 Q740 412 764 392" fill="none" stroke-width="6"/>
      <ellipse cx="695" cy="422" rx="22" ry="12" fill="#FFFFFF"/>
      <path d="M775 422 Q794 438 808 420" fill="none" stroke-width="5.5"/>
      <!-- Little zzz -->
      <path d="M845 315 L880 315 L845 352 L880 352" fill="none" stroke-width="6"/>
      <path d="M895 265 L924 265 L895 294 L924 294" fill="none" stroke-width="5"/>
      ${cloud(180, 760, 1.0)}
      ${cloud(1010, 755, 1.1)}
    `)
  },
  {
    id: 'unicorn-pegasus',
    category: 'unicorns',
    title: 'Flying Pegasus',
    svg: wrapSvg(`
      ${cloud(190, 210, 1.1)}
      ${cloud(1010, 175, 1.0)}
      ${cloud(260, 680, 1.35)}
      ${cloud(940, 695, 1.25)}
      ${star(590, 115, 30, 13)}
      ${star(150, 440, 28, 12)}
      ${star(1060, 420, 32, 14)}
      ${sparkle(360, 180, 24)}
      ${sparkle(860, 160, 26)}
      ${heart(960, 560, 26)}
      ${standingUnicorn(575, 455, 1, true, false)}
    `)
  },
  {
    id: 'unicorn-cupcake',
    category: 'unicorns',
    title: 'Cupcake Unicorn',
    svg: wrapSvg(`
      ${cloud(170, 140, 0.9)}
      ${cloud(1020, 150, 0.95)}
      ${sparkle(560, 130, 28)}
      ${heart(370, 200, 24)}
      ${heart(840, 210, 24)}
      ${hills(620, 600)}
      ${standingUnicorn(400, 505, 0.95, false, false)}
      ${cupcakeBody(885, 515, 1.4)}
      <!-- Cupcake sprinkles & stars -->
      ${star(885, 290, 26, 12)}
      ${circleSprinkle(825, 450)}
      ${circleSprinkle(915, 435)}
      ${circleSprinkle(960, 480)}
      ${circleSprinkle(855, 495)}
      ${daisy(165, 725, 28, true, 830)}
    `)
  },
  {
    id: 'unicorn-princess',
    category: 'unicorns',
    title: 'Princess Unicorn',
    svg: wrapSvg(`
      ${sun(155, 125, 52)}
      ${cloud(520, 120, 0.9)}
      <!-- Cute fairytale castle in background -->
      <rect x="820" y="340" width="230" height="250" fill="#FFFFFF"/>
      <rect x="780" y="250" width="75" height="340" fill="#FFFFFF"/>
      <rect x="1015" y="250" width="75" height="340" fill="#FFFFFF"/>
      <polygon points="765,250 817,155 870,250" fill="#FFFFFF"/>
      <polygon points="1000,250 1052,155 1105,250" fill="#FFFFFF"/>
      <rect x="895" y="220" width="80" height="120" fill="#FFFFFF"/>
      <polygon points="880,220 935,125 990,220" fill="#FFFFFF"/>
      <path d="M905 590 L905 500 A30 30 0 0 1 965 500 L965 590 Z" fill="#FFFFFF"/>
      <circle cx="817" cy="330" r="18" fill="#FFFFFF"/>
      <circle cx="1052" cy="330" r="18" fill="#FFFFFF"/>
      <line x1="935" y1="125" x2="935" y2="85"/>
      <polygon points="935,85 985,100 935,115" fill="#FFFFFF"/>
      ${doubleHills()}
      ${standingUnicorn(415, 495, 1, false, false)}
      ${crown(475, 295, 0.55)}
      ${star(260, 260, 24, 11)}
      ${sparkle(705, 195, 22)}
      ${daisy(150, 700, 32, true, 830)}
      ${daisy(700, 710, 30, true, 830)}
    `)
  },
  {
    id: 'unicorn-meadow',
    category: 'unicorns',
    title: 'Flower Meadow Unicorn',
    svg: wrapSvg(`
      ${sun(1040, 125, 58)}
      ${cloud(240, 130, 1.0)}
      ${cloud(620, 115, 0.85)}
      ${butterfly(310, 280, 0.85, -14)}
      ${butterfly(890, 295, 0.78, 12)}
      ${doubleHills()}
      ${standingUnicorn(575, 475, 1, false, false)}
      ${daisy(160, 645, 36, true, 825)}
      ${daisy(295, 705, 30, true, 825)}
      ${daisy(930, 695, 34, true, 825)}
      ${daisy(1055, 640, 38, true, 825)}
      ${heart(585, 210, 22)}
    `)
  },
  {
    id: 'unicorn-portrait',
    category: 'unicorns',
    title: 'Smiling Unicorn Face',
    svg: wrapSvg(`
      ${sparkle(165, 165, 36)}
      ${sparkle(1035, 175, 34)}
      ${star(195, 650, 38, 17)}
      ${star(1005, 640, 36, 16)}
      ${heart(1045, 395, 28)}
      ${heart(155, 410, 28)}
      <!-- Big mane swirls behind head -->
      <circle cx="385" cy="300" r="105" fill="#FFFFFF"/>
      <circle cx="330" cy="445" r="105" fill="#FFFFFF"/>
      <circle cx="355" cy="590" r="105" fill="#FFFFFF"/>
      <!-- Horn -->
      <path d="M540 245 L600 48 L660 245 Z" fill="#FFFFFF"/>
      <line x1="558" y1="186" x2="642" y2="186"/>
      <line x1="572" y1="132" x2="628" y2="132"/>
      <!-- Ears -->
      <path d="M445 280 L435 125 L545 235 Z" fill="#FFFFFF"/>
      <path d="M464 255 L460 165 L518 232 Z" fill="#FFFFFF"/>
      <path d="M655 235 L765 125 L755 280 Z" fill="#FFFFFF"/>
      <path d="M682 232 L740 165 L736 255 Z" fill="#FFFFFF"/>
      <!-- Neck -->
      <path d="M465 565 L445 845 L755 845 L735 565 Z" fill="#FFFFFF"/>
      <!-- Big bold head -->
      <ellipse cx="600" cy="425" rx="205" ry="190" fill="#FFFFFF"/>
      <!-- Snout -->
      <ellipse cx="600" cy="515" rx="122" ry="86" fill="#FFFFFF"/>
      <!-- Flower crown -->
      ${daisy(495, 240, 32)}
      ${daisy(600, 226, 36)}
      ${daisy(705, 240, 32)}
      <!-- Big kawaii eyes -->
      ${kawaiiEyes(600, 392, 82, 26)}
      <!-- Eyelashes -->
      <line x1="496" y1="372" x2="478" y2="358"/>
      <line x1="704" y1="372" x2="722" y2="358"/>
      <!-- Cheeks -->
      <ellipse cx="458" cy="462" rx="34" ry="20" fill="#FFFFFF"/>
      <ellipse cx="742" cy="462" rx="34" ry="20" fill="#FFFFFF"/>
      <!-- Nostrils & smile -->
      <circle cx="568" cy="496" r="8" fill="${INK}" stroke="none"/>
      <circle cx="632" cy="496" r="8" fill="${INK}" stroke="none"/>
      <path d="M555 542 Q600 582 645 542" fill="none" stroke-width="7"/>
    `)
  },
  {
    id: 'unicorn-mermicorn',
    category: 'unicorns',
    title: 'Magical Mermicorn',
    svg: wrapSvg(`
      ${bubbles([[160, 200, 32], [235, 130, 20], [1020, 175, 36], [960, 265, 18], [180, 420, 22], [1060, 420, 28]])}
      ${seaweed(110, 840, 240, 28)}
      ${seaweed(1090, 840, 260, 30)}
      <path d="M-20 715 Q300 660 600 710 T1220 695 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
      <!-- Mermaid tail -->
      <path d="M625 460 C775 495 865 615 955 620 C995 570 1055 540 1065 570 C1075 610 1020 645 975 650 C1020 675 1045 725 1015 745 C980 765 940 715 935 670 C795 665 655 600 570 525 Z" fill="#FFFFFF"/>
      <!-- Scale lines -->
      <path d="M720 515 Q735 555 700 575" fill="none"/>
      <path d="M790 555 Q805 595 770 615" fill="none"/>
      <path d="M860 590 Q875 625 842 645" fill="none"/>
      <!-- Upper body -->
      <ellipse cx="520" cy="495" rx="132" ry="88" fill="#FFFFFF"/>
      <!-- Front arms/hooves -->
      <rect x="395" y="530" width="44" height="120" rx="20" transform="rotate(20 417 590)" fill="#FFFFFF"/>
      <rect x="468" y="545" width="44" height="120" rx="20" transform="rotate(5 490 605)" fill="#FFFFFF"/>
      <!-- Neck & head -->
      <path d="M405 450 L385 320 L485 310 L515 455 Z" fill="#FFFFFF"/>
      <path d="M465 300 C540 310 580 390 545 455 C575 470 570 515 510 505 Z" fill="#FFFFFF"/>
      <path d="M422 250 L392 128 L468 232 Z" fill="#FFFFFF"/>
      <path d="M452 246 L486 168 L508 258 Z" fill="#FFFFFF"/>
      <ellipse cx="422" cy="312" rx="88" ry="74" fill="#FFFFFF"/>
      <ellipse cx="355" cy="342" rx="52" ry="42" fill="#FFFFFF"/>
      <ellipse cx="416" cy="314" rx="82" ry="68" fill="#FFFFFF" stroke="none"/>
      <circle cx="408" cy="304" r="14" fill="${INK}" stroke="none"/>
      <circle cx="413" cy="298" r="5" fill="#FFFFFF" stroke="none"/>
      <ellipse cx="452" cy="340" rx="20" ry="12" fill="#FFFFFF"/>
      <path d="M322 355 Q346 376 372 358" fill="none" stroke-width="5.5"/>
      <!-- Cute starfish on floor -->
      <circle cx="290" cy="760" r="24" fill="#FFFFFF"/>
      ${star(865, 760, 44, 19)}
    `)
  },
  {
    id: 'unicorn-fairy-cloud',
    category: 'unicorns',
    title: 'Fairy & Rainbow Cloud',
    svg: wrapSvg(`
      ${rainbowArch(600, 620, 420, 34, 4)}
      ${star(190, 175, 28, 12)}
      ${star(1010, 165, 30, 13)}
      ${sparkle(295, 315, 24)}
      ${sparkle(920, 305, 24)}
      <!-- Big cloud -->
      <path d="M260 665 C180 665 170 555 260 540 C265 465 375 450 425 505 C495 440 695 440 765 505 C835 455 940 480 940 550 C1030 555 1030 665 940 665 Z" fill="#FFFFFF"/>
      <!-- Fairy wings -->
      <path d="M560 400 C435 280 345 365 425 465 C375 505 445 555 545 480 Z" fill="#FFFFFF"/>
      <path d="M640 400 C765 280 855 365 775 465 C825 505 755 555 655 480 Z" fill="#FFFFFF"/>
      <!-- Fairy dress -->
      <path d="M560 410 L640 410 L710 560 Q600 595 490 560 Z" fill="#FFFFFF"/>
      <!-- Arms & wand -->
      <path d="M560 425 L475 465" fill="none" stroke-width="26"/>
      <path d="M560 425 L475 465" stroke="#FFFFFF" stroke-width="14"/>
      <path d="M640 425 L750 375" fill="none" stroke-width="26"/>
      <path d="M640 425 L750 375" stroke="#FFFFFF" stroke-width="14"/>
      <line x1="755" y1="372" x2="845" y2="285" stroke-width="8"/>
      ${star(865, 265, 36, 16)}
      <!-- Fairy hair & head -->
      <circle cx="600" cy="308" r="95" fill="#FFFFFF"/>
      <circle cx="520" cy="245" r="36" fill="#FFFFFF"/>
      <circle cx="680" cy="245" r="36" fill="#FFFFFF"/>
      <circle cx="600" cy="330" r="76" fill="#FFFFFF"/>
      <path d="M525 322 Q565 275 600 302 Q635 275 675 322" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 336, 28, 10)}
      <path d="M582 365 Q600 384 618 365" fill="none" stroke-width="5"/>
      ${heart(325, 600, 22)}
      ${heart(880, 600, 22)}
    `)
  },
  {
    id: 'unicorn-castle',
    category: 'unicorns',
    title: 'Fairytale Rainbow Castle',
    svg: wrapSvg(`
      ${rainbowArch(600, 560, 480, 36, 4)}
      ${cloud(145, 130, 0.85)}
      ${cloud(1050, 125, 0.9)}
      ${star(330, 130, 22, 10)}
      ${star(880, 125, 24, 11)}
      ${doubleHills()}
      <!-- Castle base -->
      <rect x="360" y="395" width="480" height="295" fill="#FFFFFF"/>
      <!-- Side towers -->
      <rect x="270" y="295" width="120" height="395" fill="#FFFFFF"/>
      <rect x="810" y="295" width="120" height="395" fill="#FFFFFF"/>
      <polygon points="248,295 330,155 412,295" fill="#FFFFFF"/>
      <polygon points="788,295 870,155 952,295" fill="#FFFFFF"/>
      <!-- Center tall tower -->
      <rect x="520" y="210" width="160" height="190" fill="#FFFFFF"/>
      <polygon points="495,210 600,75 705,210" fill="#FFFFFF"/>
      <!-- Flags -->
      <line x1="600" y1="75" x2="600" y2="26"/>
      <polygon points="600,26 668,42 600,58" fill="#FFFFFF"/>
      <line x1="330" y1="155" x2="330" y2="112"/>
      <polygon points="330,112 380,124 330,136" fill="#FFFFFF"/>
      <line x1="870" y1="155" x2="870" y2="112"/>
      <polygon points="870,112 920,124 870,136" fill="#FFFFFF"/>
      <!-- Big arched door -->
      <path d="M525 690 L525 565 A75 75 0 0 1 675 565 L675 690 Z" fill="#FFFFFF"/>
      <line x1="600" y1="490" x2="600" y2="690"/>
      <circle cx="578" cy="605" r="8" fill="${INK}" stroke="none"/>
      <circle cx="622" cy="605" r="8" fill="${INK}" stroke="none"/>
      <!-- Heart & arched windows -->
      ${heart(600, 315, 24)}
      <path d="M302 435 L302 380 A28 28 0 0 1 358 380 L358 435 Z" fill="#FFFFFF"/>
      <path d="M842 435 L842 380 A28 28 0 0 1 898 380 L898 435 Z" fill="#FFFFFF"/>
      <path d="M425 520 L425 468 A28 28 0 0 1 481 468 L481 520 Z" fill="#FFFFFF"/>
      <path d="M719 520 L719 468 A28 28 0 0 1 775 468 L775 520 Z" fill="#FFFFFF"/>
      ${daisy(160, 705, 32, true, 830)}
      ${daisy(1040, 705, 32, true, 830)}
    `)
  }
];

function circleSprinkle(cx, cy) {
  return `<rect x="${cx - 12}" y="${cy - 6}" width="24" height="12" rx="6" transform="rotate(${(cx + cy) % 90 - 45} ${cx} ${cy})" fill="#FFFFFF" stroke-width="5"/>`;
}
