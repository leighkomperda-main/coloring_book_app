import {
  wrapSvg, INK, cloud, sun, hills, doubleHills, star, sparkle, heart, daisy,
  kawaiiEyes, sleepyEyes, bubbles, butterfly, cupcakeBody, musicNote, pawPrint, rainbowArch
} from './svgHelpers.js';

function kittyFace(cx, cy, r = 82) {
  return `<g>
    <path d="M${cx - r * 0.85} ${cy - r * 0.25} L${cx - r * 0.78} ${cy - r * 1.18} L${cx - r * 0.16} ${cy - r * 0.72} Z" fill="#FFFFFF"/>
    <path d="M${cx + r * 0.85} ${cy - r * 0.25} L${cx + r * 0.78} ${cy - r * 1.18} L${cx + r * 0.16} ${cy - r * 0.72} Z" fill="#FFFFFF"/>
    <path d="M${cx - r * 0.68} ${cy - r * 0.42} L${cx - r * 0.64} ${cy - r * 0.92} L${cx - r * 0.28} ${cy - r * 0.64} Z" fill="#FFFFFF"/>
    <path d="M${cx + r * 0.68} ${cy - r * 0.42} L${cx + r * 0.64} ${cy - r * 0.92} L${cx + r * 0.28} ${cy - r * 0.64} Z" fill="#FFFFFF"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.86}" fill="#FFFFFF"/>
    ${kawaiiEyes(cx, cy - r * 0.08, r * 0.36, Math.max(7, r * 0.12))}
    <ellipse cx="${cx}" cy="${cy + r * 0.16}" rx="${r * 0.1}" ry="${r * 0.075}" fill="${INK}" stroke="none"/>
    <path d="M${cx - r * 0.18} ${cy + r * 0.28} Q${cx} ${cy + r * 0.42} ${cx} ${cy + r * 0.22} Q${cx} ${cy + r * 0.42} ${cx + r * 0.18} ${cy + r * 0.28}" fill="none" stroke-width="5"/>
    <line x1="${cx - r * 0.56}" y1="${cy + r * 0.08}" x2="${cx - r * 1.06}" y2="${cy}" stroke-width="5.5"/>
    <line x1="${cx - r * 0.56}" y1="${cy + r * 0.24}" x2="${cx - r * 1.04}" y2="${cy + r * 0.32}" stroke-width="5.5"/>
    <line x1="${cx + r * 0.56}" y1="${cy + r * 0.08}" x2="${cx + r * 1.06}" y2="${cy}" stroke-width="5.5"/>
    <line x1="${cx + r * 0.56}" y1="${cy + r * 0.24}" x2="${cx + r * 1.04}" y2="${cy + r * 0.32}" stroke-width="5.5"/>
  </g>`;
}

// 10 Gabby's Dollhouse-inspired original kawaii kitty & dollhouse pages!
export const DOLLHOUSE_PAGES = [
  {
    id: 'dollhouse-mansion',
    category: 'dollhouse',
    title: 'Cat-Ear Dollhouse',
    svg: wrapSvg(`
      ${sun(145, 118, 52)}
      ${cloud(1040, 130, 0.95)}
      ${hills(660, 640)}
      <!-- Giant Cat-Ear Roof -->
      <path d="M350 265 L350 75 L515 215 Z" fill="#FFFFFF"/>
      <path d="M380 235 L380 125 L475 205 Z" fill="#FFFFFF"/>
      <path d="M850 265 L850 75 L685 215 Z" fill="#FFFFFF"/>
      <path d="M820 235 L820 125 L725 205 Z" fill="#FFFFFF"/>
      <!-- Main dollhouse body -->
      <rect x="330" y="215" width="540" height="535" rx="34" fill="#FFFFFF"/>
      <!-- Roof rim -->
      <path d="M295 250 Q600 185 905 250 L890 295 Q600 240 310 295 Z" fill="#FFFFFF"/>
      <!-- Horizontal floor dividers -->
      <rect x="330" y="420" width="540" height="22" fill="#FFFFFF"/>
      <rect x="330" y="590" width="540" height="22" fill="#FFFFFF"/>
      <!-- Top attic circle kitty window -->
      <circle cx="600" cy="340" r="56" fill="#FFFFFF"/>
      ${star(600, 340, 26, 12)}
      <!-- Side windows -->
      <rect x="385" y="305" width="95" height="86" rx="18" fill="#FFFFFF"/>
      <rect x="720" y="305" width="95" height="86" rx="18" fill="#FFFFFF"/>
      <!-- Middle rooms: cupcake, bed, music note -->
      <rect x="385" y="468" width="120" height="96" rx="16" fill="#FFFFFF"/>
      <rect x="695" y="468" width="120" height="96" rx="16" fill="#FFFFFF"/>
      <rect x="545" y="468" width="110" height="96" rx="16" fill="#FFFFFF"/>
      ${heart(600, 515, 24)}
      <!-- Front cat-ear door -->
      <path d="M510 750 L510 660 A90 90 0 0 1 690 660 L690 750 Z" fill="#FFFFFF"/>
      ${heart(600, 682, 24)}
      <circle cx="662" cy="706" r="9" fill="${INK}" stroke="none"/>
      <!-- Potted bushes & flowers -->
      ${daisy(205, 675, 34, true, 830)}
      ${daisy(995, 675, 34, true, 830)}
      ${sparkle(225, 305, 28)}
      ${sparkle(985, 320, 28)}
    `)
  },
  {
    id: 'dollhouse-kitty-girl',
    category: 'dollhouse',
    title: 'Magic Kitty Girl',
    svg: wrapSvg(`
      ${rainbowArch(600, 600, 430, 32, 3)}
      ${sparkle(200, 210, 30)}
      ${sparkle(1000, 200, 30)}
      ${heart(265, 420, 26)}
      ${heart(945, 430, 26)}
      ${hills(685, 675)}
      <!-- Cute shoes -->
      <ellipse cx="540" cy="755" rx="44" ry="26" fill="#FFFFFF"/>
      <ellipse cx="660" cy="755" rx="44" ry="26" fill="#FFFFFF"/>
      <!-- Legs -->
      <rect x="520" y="640" width="42" height="105" rx="16" fill="#FFFFFF"/>
      <rect x="638" y="640" width="42" height="105" rx="16" fill="#FFFFFF"/>
      <!-- Striped shirt & skirt -->
      <path d="M500 500 L700 500 L745 660 Q600 695 455 660 Z" fill="#FFFFFF"/>
      <path d="M482 580 Q600 605 718 580" fill="none"/>
      <!-- Arms & star wand -->
      <path d="M510 515 L395 445" stroke-width="32" fill="none"/>
      <path d="M510 515 L395 445" stroke="#FFFFFF" stroke-width="18"/>
      <path d="M690 515 L815 445" stroke-width="32" fill="none"/>
      <path d="M690 515 L815 445" stroke="#FFFFFF" stroke-width="18"/>
      <line x1="822" y1="440" x2="900" y2="335" stroke-width="8"/>
      ${star(920, 305, 42, 18)}
      <!-- Fluffy curly hair -->
      <circle cx="480" cy="340" r="56" fill="#FFFFFF"/>
      <circle cx="720" cy="340" r="56" fill="#FFFFFF"/>
      <circle cx="495" cy="245" r="52" fill="#FFFFFF"/>
      <circle cx="705" cy="245" r="52" fill="#FFFFFF"/>
      <circle cx="600" cy="215" r="58" fill="#FFFFFF"/>
      <!-- Cat-ear headband -->
      <path d="M465 245 C495 145 705 145 735 245" fill="none" stroke-width="16"/>
      <polygon points="485,200 470,115 550,175" fill="#FFFFFF"/>
      <polygon points="715,200 730,115 650,175" fill="#FFFFFF"/>
      <polygon points="498,188 486,136 534,174" fill="#FFFFFF"/>
      <polygon points="702,188 714,136 666,174" fill="#FFFFFF"/>
      <!-- Smiling face -->
      <circle cx="600" cy="340" r="122" fill="#FFFFFF"/>
      <path d="M482 320 Q538 250 600 285 Q662 250 718 320" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 342, 46, 15)}
      <ellipse cx="524" cy="378" rx="18" ry="11" fill="#FFFFFF"/>
      <ellipse cx="676" cy="378" rx="18" ry="11" fill="#FFFFFF"/>
      <path d="M565 390 Q600 422 635 390" fill="none" stroke-width="6"/>
      ${daisy(195, 735, 30, true, 830)}
    `)
  },
  {
    id: 'dollhouse-cupcake-cat',
    category: 'dollhouse',
    title: 'Cupcake Baker Kitty',
    svg: wrapSvg(`
      ${sparkle(180, 175, 32)}
      ${sparkle(1020, 190, 32)}
      ${heart(210, 440, 28)}
      ${heart(990, 440, 28)}
      ${star(330, 135, 24, 11)}
      ${star(870, 135, 24, 11)}
      <!-- Cupcake wrapper body -->
      <path d="M420 515 L780 515 L725 765 L475 765 Z" fill="#FFFFFF"/>
      <line x1="485" y1="515" x2="515" y2="765"/>
      <line x1="555" y1="515" x2="565" y2="765"/>
      <line x1="645" y1="515" x2="635" y2="765"/>
      <line x1="715" y1="515" x2="685" y2="765"/>
      <!-- Little paws holding whisk & spoon -->
      <ellipse cx="388" cy="595" rx="46" ry="30" transform="rotate(-25 388 595)" fill="#FFFFFF"/>
      <ellipse cx="812" cy="595" rx="46" ry="30" transform="rotate(25 812 595)" fill="#FFFFFF"/>
      <!-- Frosting swirl collar -->
      <path d="M368 515 C342 440 420 398 468 425 C508 375 692 375 732 425 C780 398 858 440 832 515 Z" fill="#FFFFFF"/>
      <!-- Kitty head sitting in frosting! -->
      ${kittyFace(600, 345, 148)}
      <!-- Cute sprinkles on frosting -->
      <rect x="425" y="458" width="28" height="12" rx="6" transform="rotate(-25 439 464)" fill="#FFFFFF"/>
      <rect x="520" y="476" width="28" height="12" rx="6" transform="rotate(15 534 482)" fill="#FFFFFF"/>
      <rect x="652" y="474" width="28" height="12" rx="6" transform="rotate(-18 666 480)" fill="#FFFFFF"/>
      <rect x="748" y="458" width="28" height="12" rx="6" transform="rotate(22 762 464)" fill="#FFFFFF"/>
      <!-- Cherry on top! -->
      <circle cx="600" cy="182" r="34" fill="#FFFFFF"/>
      <path d="M604 148 Q628 96 670 105" fill="none" stroke-width="7"/>
      <!-- Mini cupcakes on floor -->
      ${cupcakeBody(200, 690, 0.72)}
      ${cupcakeBody(1000, 690, 0.72)}
    `)
  },
  {
    id: 'dollhouse-mercat',
    category: 'dollhouse',
    title: 'Mermaid Kitty Spa',
    svg: wrapSvg(`
      ${bubbles([[160, 170, 36], [240, 260, 20], [1030, 165, 38], [945, 255, 22], [185, 450, 28], [1040, 440, 24], [600, 120, 26]])}
      <!-- Giant scalloped bathtub -->
      <path d="M235 495 L965 495 C955 705 815 765 600 765 C385 765 245 705 235 495 Z" fill="#FFFFFF"/>
      <rect x="200" y="468" width="800" height="44" rx="22" fill="#FFFFFF"/>
      <!-- Bubble bath foam mounds -->
      <circle cx="315" cy="458" r="46" fill="#FFFFFF"/>
      <circle cx="395" cy="442" r="56" fill="#FFFFFF"/>
      <circle cx="485" cy="458" r="44" fill="#FFFFFF"/>
      <circle cx="715" cy="458" r="44" fill="#FFFFFF"/>
      <circle cx="805" cy="442" r="56" fill="#FFFFFF"/>
      <circle cx="885" cy="458" r="46" fill="#FFFFFF"/>
      <!-- Mermaid kitty tail peeking out right -->
      <path d="M845 450 C925 360 1005 385 985 450 C1045 435 1075 490 1020 520 C985 505 960 480 945 470 Z" fill="#FFFFFF"/>
      <!-- Kitty head smiling in bubbles -->
      ${kittyFace(600, 315, 134)}
      <!-- Tiny seashell tiara -->
      <path d="M555 182 Q600 112 645 182 Z" fill="#FFFFFF"/>
      <line x1="600" y1="180" x2="600" y2="128"/>
      <!-- Rubber ducky on tub rim -->
      <ellipse cx="290" cy="430" rx="34" ry="24" fill="#FFFFFF"/>
      <circle cx="312" cy="398" r="20" fill="#FFFFFF"/>
      <polygon points="330,396 350,402 330,408" fill="#FFFFFF"/>
      <!-- Tub claw feet -->
      <ellipse cx="325" cy="765" rx="38" ry="20" fill="#FFFFFF"/>
      <ellipse cx="875" cy="765" rx="38" ry="20" fill="#FFFFFF"/>
      ${star(600, 625, 38, 17)}
    `)
  },
  {
    id: 'dollhouse-pillow-cat',
    category: 'dollhouse',
    title: 'Sleepy Pillow Kitty',
    svg: wrapSvg(`
      <path d="M975 95 A88 88 0 1 0 1060 212 A68 68 0 1 1 975 95 Z" fill="#FFFFFF"/>
      ${star(175, 145, 32, 14)}
      ${star(360, 110, 24, 11)}
      ${sparkle(140, 330, 28)}
      ${sparkle(1065, 345, 26)}
      ${star(235, 705, 26, 12)}
      ${star(975, 705, 26, 12)}
      <!-- Big fluffy square pillow cushion -->
      <path d="M270 305 Q600 225 930 305 Q995 520 930 705 Q600 775 270 705 Q205 520 270 305 Z" fill="#FFFFFF"/>
      <!-- Corner tassels -->
      <circle cx="248" cy="292" r="22" fill="#FFFFFF"/>
      <circle cx="952" cy="292" r="22" fill="#FFFFFF"/>
      <circle cx="248" cy="718" r="22" fill="#FFFFFF"/>
      <circle cx="952" cy="718" r="22" fill="#FFFFFF"/>
      <!-- Kitty ears on top of cushion -->
      <polygon points="390,268 420,145 505,252" fill="#FFFFFF"/>
      <polygon points="416,250 434,178 484,244" fill="#FFFFFF"/>
      <polygon points="810,268 780,145 695,252" fill="#FFFFFF"/>
      <polygon points="784,250 766,178 716,244" fill="#FFFFFF"/>
      <!-- Cozy sleepy face -->
      ${sleepyEyes(600, 445, 95, 34)}
      <ellipse cx="445" cy="500" rx="34" ry="20" fill="#FFFFFF"/>
      <ellipse cx="755" cy="500" rx="34" ry="20" fill="#FFFFFF"/>
      <ellipse cx="600" cy="488" rx="22" ry="15" fill="${INK}" stroke="none"/>
      <path d="M555 525 Q600 562 600 515 Q600 562 645 525" fill="none" stroke-width="6.5"/>
      <!-- Little blanket heart -->
      ${heart(600, 645, 36)}
      <!-- Night zzz -->
      <path d="M845 190 L880 190 L845 225 L880 225" fill="none" stroke-width="6"/>
    `)
  },
  {
    id: 'dollhouse-fairy-cat',
    category: 'dollhouse',
    title: 'Garden Fairy Kitty',
    svg: wrapSvg(`
      ${sun(150, 125, 50)}
      ${cloud(1020, 130, 0.95)}
      ${butterfly(265, 290, 0.85, -18)}
      ${butterfly(930, 270, 0.88, 16)}
      ${doubleHills()}
      <!-- Cute flower fairy wings behind kitty -->
      <path d="M540 485 C390 365 315 445 415 535 C375 585 450 620 545 555 Z" fill="#FFFFFF"/>
      <path d="M660 485 C810 365 885 445 785 535 C825 585 750 620 655 555 Z" fill="#FFFFFF"/>
      <!-- Leaf skirt body -->
      <path d="M510 470 L690 470 L740 655 Q600 685 460 655 Z" fill="#FFFFFF"/>
      <ellipse cx="555" cy="672" rx="34" ry="20" fill="#FFFFFF"/>
      <ellipse cx="645" cy="672" rx="34" ry="20" fill="#FFFFFF"/>
      ${kittyFace(600, 355, 118)}
      <!-- Flower hat -->
      ${daisy(600, 220, 38)}
      <!-- Potted tulips on left & right -->
      <path d="M145 645 L265 645 L245 765 L165 765 Z" fill="#FFFFFF"/>
      ${daisy(205, 575, 40, true, 645)}
      <path d="M935 645 L1055 645 L1035 765 L955 765 Z" fill="#FFFFFF"/>
      ${daisy(995, 575, 40, true, 645)}
    `)
  },
  {
    id: 'dollhouse-box-cat',
    category: 'dollhouse',
    title: 'Crafty Box Kitty',
    svg: wrapSvg(`
      ${sparkle(185, 165, 34)}
      ${sparkle(1015, 180, 34)}
      ${star(335, 130, 26, 12)}
      ${star(865, 135, 28, 12)}
      ${heart(190, 420, 26)}
      ${heart(1005, 415, 26)}
      <!-- Craft table floor -->
      <line x1="-10" y1="690" x2="1210" y2="690" stroke-width="8"/>
      <!-- Giant cardboard gift box with wavy flaps -->
      <path d="M360 440 L250 385 L325 325 L410 400 Z" fill="#FFFFFF"/>
      <path d="M840 440 L950 385 L875 325 L790 400 Z" fill="#FFFFFF"/>
      <rect x="355" y="435" width="490" height="325" rx="14" fill="#FFFFFF"/>
      <!-- Big vertical ribbon -->
      <rect x="572" y="435" width="56" height="325" fill="#FFFFFF"/>
      <path d="M600 445 C525 395 495 485 600 465 C705 485 675 395 600 445 Z" fill="#FFFFFF"/>
      <!-- Cute kitty popping out of the box! -->
      ${kittyFace(600, 318, 128)}
      <ellipse cx="470" cy="435" rx="44" ry="28" fill="#FFFFFF"/>
      <ellipse cx="730" cy="435" rx="44" ry="28" fill="#FFFFFF"/>
      <!-- Crafty heart & star stickers on box -->
      ${star(465, 595, 38, 17)}
      ${heart(735, 595, 34)}
      <!-- Giant crayon beside box -->
      <g transform="translate(170, 560) rotate(-14)">
        <polygon points="-28,-85 28,-85 0,-138" fill="#FFFFFF"/>
        <rect x="-28" y="-85" width="56" height="190" rx="8" fill="#FFFFFF"/>
      </g>
      <!-- Paint palette on right -->
      <ellipse cx="1030" cy="600" rx="88" ry="62" fill="#FFFFFF"/>
      <circle cx="995" cy="576" r="14" fill="#FFFFFF"/>
      <circle cx="1040" cy="566" r="14" fill="#FFFFFF"/>
      <circle cx="1078" cy="596" r="14" fill="#FFFFFF"/>
      <circle cx="1008" cy="628" r="14" fill="#FFFFFF"/>
    `)
  },
  {
    id: 'dollhouse-dj-cat',
    category: 'dollhouse',
    title: 'DJ Rainbow Kitty',
    svg: wrapSvg(`
      ${musicNote(165, 220, 1.3)}
      ${musicNote(1035, 200, 1.35)}
      ${musicNote(265, 415, 0.95)}
      ${musicNote(955, 410, 0.95)}
      ${star(335, 130, 26, 12)}
      ${star(865, 130, 26, 12)}
      <!-- DJ booth table -->
      <rect x="240" y="545" width="720" height="235" rx="22" fill="#FFFFFF"/>
      <!-- Two turntable record decks -->
      <circle cx="400" cy="660" r="82" fill="#FFFFFF"/>
      <circle cx="400" cy="660" r="30" fill="#FFFFFF"/>
      <circle cx="800" cy="660" r="82" fill="#FFFFFF"/>
      <circle cx="800" cy="660" r="30" fill="#FFFFFF"/>
      ${heart(600, 660, 42)}
      <!-- Cute kitty behind decks -->
      <ellipse cx="600" cy="495" rx="115" ry="72" fill="#FFFFFF"/>
      ${kittyFace(600, 345, 132)}
      <!-- Giant chunky DJ headphones! -->
      <path d="M448 335 C448 155 752 155 752 335" fill="none" stroke-width="24"/>
      <path d="M448 335 C448 155 752 155 752 335" fill="none" stroke="#FFFFFF" stroke-width="11"/>
      <rect x="422" y="295" width="52" height="96" rx="22" fill="#FFFFFF"/>
      <rect x="726" y="295" width="52" height="96" rx="22" fill="#FFFFFF"/>
      <ellipse cx="485" cy="542" rx="44" ry="28" fill="#FFFFFF"/>
      <ellipse cx="715" cy="542" rx="44" ry="28" fill="#FFFFFF"/>
    `)
  },
  {
    id: 'dollhouse-tea-party',
    category: 'dollhouse',
    title: 'Kitty Tea Party',
    svg: wrapSvg(`
      ${sparkle(200, 145, 28)}
      ${sparkle(1000, 145, 28)}
      ${heart(600, 130, 30)}
      <!-- Tea party scalloped tablecloth -->
      <path d="M120 570 L1080 570 L1080 790 Q980 735 880 790 Q780 735 680 790 Q580 735 480 790 Q380 735 280 790 Q180 735 120 790 Z" fill="#FFFFFF"/>
      <rect x="100" y="545" width="1000" height="44" rx="20" fill="#FFFFFF"/>
      <!-- Giant Cat-shaped Teapot on left -->
      <path d="M195 365 C140 365 135 475 205 475" fill="none" stroke-width="24"/>
      <path d="M195 365 C140 365 135 475 205 475" fill="none" stroke="#FFFFFF" stroke-width="11"/>
      <path d="M410 410 Q465 375 495 320 L515 338 Q480 415 415 455 Z" fill="#FFFFFF"/>
      <ellipse cx="315" cy="435" rx="112" ry="110" fill="#FFFFFF"/>
      <path d="M235 340 L248 275 L292 325 Z" fill="#FFFFFF"/>
      <path d="M395 340 L382 275 L338 325 Z" fill="#FFFFFF"/>
      <circle cx="315" cy="296" r="18" fill="#FFFFFF"/>
      ${kawaiiEyes(315, 425, 36, 11)}
      <path d="M292 458 Q315 480 338 458" fill="none" stroke-width="5.5"/>
      <!-- 2-tier frosted layer cake in center -->
      <rect x="520" y="425" width="240" height="120" rx="18" fill="#FFFFFF"/>
      <rect x="560" y="325" width="160" height="104" rx="16" fill="#FFFFFF"/>
      <path d="M520 455 Q555 485 590 455 Q625 485 660 455 Q695 485 760 455" fill="none" stroke-width="6"/>
      <circle cx="640" cy="292" r="24" fill="#FFFFFF"/>
      <!-- Cute teacup on right -->
      <path d="M1000 425 C1060 425 1060 495 995 495" fill="none" stroke-width="20"/>
      <path d="M1000 425 C1060 425 1060 495 995 495" fill="none" stroke="#FFFFFF" stroke-width="9"/>
      <path d="M845 405 L1005 405 L985 520 C975 545 875 545 865 520 Z" fill="#FFFFFF"/>
      <ellipse cx="925" cy="542" rx="95" ry="20" fill="#FFFFFF"/>
      ${heart(925, 468, 22)}
      <!-- Floating tea steam curls -->
      <path d="M895 365 Q875 330 905 295" fill="none" stroke-width="6"/>
      <path d="M945 365 Q925 330 955 295" fill="none" stroke-width="6"/>
    `)
  },
  {
    id: 'dollhouse-cat-balloon',
    category: 'dollhouse',
    title: 'Kitty Hot Air Balloon',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(210, 440, 1.05)}
      ${cloud(1000, 260, 1.0)}
      ${cloud(960, 610, 1.15)}
      ${star(910, 110, 26, 12)}
      ${sparkle(340, 210, 24)}
      <!-- Balloon ropes -->
      <line x1="535" y1="530" x2="552" y2="625" stroke-width="6"/>
      <line x1="665" y1="530" x2="648" y2="625" stroke-width="6"/>
      <!-- Basket -->
      <rect x="520" y="625" width="160" height="115" rx="18" fill="#FFFFFF"/>
      <line x1="520" y1="670" x2="680" y2="670"/>
      <line x1="520" y1="708" x2="680" y2="708"/>
      <!-- Cat-ear balloon stripes & face -->
      <path d="M445 200 L430 65 L545 145 Z" fill="#FFFFFF"/>
      <path d="M755 200 L770 65 L655 145 Z" fill="#FFFFFF"/>
      <path d="M465 182 L456 104 L524 152 Z" fill="#FFFFFF"/>
      <path d="M735 182 L744 104 L676 152 Z" fill="#FFFFFF"/>
      <ellipse cx="600" cy="340" rx="225" ry="205" fill="#FFFFFF"/>
      <path d="M510 155 Q425 340 520 535" fill="none"/>
      <path d="M690 155 Q775 340 680 535" fill="none"/>
      ${kawaiiEyes(600, 325, 58, 16)}
      <ellipse cx="600" cy="365" rx="18" ry="12" fill="${INK}" stroke="none"/>
      <path d="M565 390 Q600 416 600 382 Q600 416 635 390" fill="none" stroke-width="6"/>
      ${heart(600, 682, 22)}
      ${pawPrint(210, 685, 0.9)}
      ${pawPrint(1000, 745, 0.85)}
    `)
  }
];
