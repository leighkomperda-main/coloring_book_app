import {
  wrapSvg, INK, cloud, sun, hills, doubleHills, star, sparkle, heart, daisy,
  kawaiiEyes, rainbowArch, bubbles, seaweed, crown, shell, starfish, butterfly, picketFence
} from './svgHelpers.js';

export const PRINCESS_TREAT_PAGES = [
  {
    id: 'treat-princess',
    category: 'princess-treats',
    title: 'Sparkle Princess',
    svg: wrapSvg(`
      ${sparkle(190, 175, 34)}
      ${sparkle(1010, 175, 34)}
      ${star(315, 315, 28, 12)}
      ${star(885, 315, 28, 12)}
      ${heart(215, 515, 26)}
      ${heart(985, 515, 26)}
      ${hills(710, 695)}
      <!-- Flowing royal ballgown -->
      <path d="M510 420 L690 420 L855 745 Q600 795 345 745 Z" fill="#FFFFFF"/>
      <path d="M475 565 Q600 620 725 565" fill="none" stroke-width="6"/>
      <path d="M395 685 Q500 640 600 685 Q700 640 805 685" fill="none" stroke-width="6"/>
      ${heart(600, 645, 28)}
      <!-- Puffy sleeves & waving arms -->
      <circle cx="485" cy="425" r="40" fill="#FFFFFF"/>
      <circle cx="715" cy="425" r="40" fill="#FFFFFF"/>
      <path d="M460 440 L375 390" fill="none" stroke-width="26"/>
      <path d="M460 440 L375 390" stroke="#FFFFFF" stroke-width="14"/>
      <path d="M740 440 L835 375" fill="none" stroke-width="26"/>
      <path d="M740 440 L835 375" stroke="#FFFFFF" stroke-width="14"/>
      <line x1="840" y1="370" x2="900" y2="270" stroke-width="7"/>
      ${star(912, 245, 34, 15)}
      <!-- Princess hair & head -->
      <path d="M465 365 C430 225 505 145 600 145 C695 145 770 225 735 365 C755 415 710 445 600 445 C490 445 445 415 465 365 Z" fill="#FFFFFF"/>
      <circle cx="600" cy="300" r="110" fill="#FFFFFF"/>
      <path d="M492 275 Q555 215 600 248 Q645 215 708 275" fill="#FFFFFF"/>
      ${crown(600, 150, 0.72)}
      ${kawaiiEyes(600, 302, 40, 14)}
      <ellipse cx="528" cy="336" rx="18" ry="11" fill="#FFFFFF"/>
      <ellipse cx="672" cy="336" rx="18" ry="11" fill="#FFFFFF"/>
      <path d="M570 350 Q600 378 630 350" fill="none" stroke-width="5.5"/>
    `)
  },
  {
    id: 'treat-mermaid',
    category: 'princess-treats',
    title: 'Ocean Mermaid',
    svg: wrapSvg(`
      ${bubbles([[180, 175, 32], [250, 260, 18], [1020, 170, 36], [945, 275, 20]])}
      ${seaweed(105, 760, 260, 28)}
      ${seaweed(1095, 760, 260, 28)}
      <!-- Ocean rock seat -->
      <path d="M220 795 C235 610 465 565 610 615 C745 585 835 660 835 795 Z" fill="#FFFFFF"/>
      <!-- Shimmering mermaid tail -->
      <path d="M585 525 C735 535 845 615 925 605 C965 545 1035 530 1055 570 C1065 615 1005 645 955 645 C1000 675 1035 730 995 755 C955 775 915 715 905 665 C755 685 605 640 535 580 Z" fill="#FFFFFF"/>
      <path d="M685 555 Q695 595 660 615" fill="none"/>
      <path d="M765 585 Q775 625 740 640" fill="none"/>
      <!-- Arms & torso -->
      <path d="M475 430 L385 495" fill="none" stroke-width="28"/>
      <path d="M475 430 L385 495" stroke="#FFFFFF" stroke-width="15"/>
      <path d="M585 430 L690 480" fill="none" stroke-width="28"/>
      <path d="M585 430 L690 480" stroke="#FFFFFF" stroke-width="15"/>
      <path d="M480 405 L580 405 L600 545 L460 545 Z" fill="#FFFFFF"/>
      ${shell(500, 465, 0.42)}
      ${shell(560, 465, 0.42)}
      <!-- Flowing mermaid hair & head -->
      <path d="M385 405 C355 215 470 150 530 150 C635 150 705 235 665 385 C695 450 615 460 530 435 C445 455 375 445 385 405 Z" fill="#FFFFFF"/>
      <circle cx="530" cy="300" r="108" fill="#FFFFFF"/>
      ${starfish(455, 225, 30, -15)}
      ${kawaiiEyes(530, 302, 38, 13)}
      <path d="M502 346 Q530 372 558 346" fill="none" stroke-width="5.5"/>
      ${shell(340, 720, 0.85)}
    `)
  },
  {
    id: 'treat-tiara-wand',
    category: 'princess-treats',
    title: 'Tiara & Magic Wand',
    svg: wrapSvg(`
      ${sparkle(195, 195, 38)}
      ${sparkle(1005, 190, 38)}
      ${star(235, 650, 36, 16)}
      ${star(965, 645, 36, 16)}
      ${heart(600, 115, 32)}
      <!-- Grand Royal Tiara -->
      ${crown(435, 330, 2.35)}
      <!-- Magic Star Wand diagonal on right -->
      <g transform="translate(885, 455) rotate(24)">
        <rect x="-18" y="-85" width="36" height="360" rx="18" fill="#FFFFFF"/>
        <path d="M-24 -65 Q-95 -115 -65 -35 Q-15 -25 -24 -65 Z" fill="#FFFFFF"/>
        <path d="M24 -65 Q95 -115 65 -35 Q15 -25 24 -65 Z" fill="#FFFFFF"/>
        ${star(0, -145, 92, 42)}
      </g>
      <!-- Big Sparkling Diamond Gems below -->
      <polygon points="345,585 455,585 505,645 400,765 295,645" fill="#FFFFFF"/>
      <line x1="295" y1="645" x2="505" y2="645"/>
      <line x1="345" y1="585" x2="400" y2="765"/>
      <line x1="455" y1="585" x2="400" y2="765"/>
      <circle cx="625" cy="675" r="76" fill="#FFFFFF"/>
      ${heart(625, 675, 40)}
    `)
  },
  {
    id: 'treat-ice-cream',
    category: 'princess-treats',
    title: 'Triple Ice Cream Sundae',
    svg: wrapSvg(`
      ${sparkle(215, 195, 36)}
      ${sparkle(985, 195, 36)}
      ${heart(235, 445, 30)}
      ${heart(965, 445, 30)}
      ${star(315, 660, 28, 13)}
      ${star(885, 660, 28, 13)}
      <!-- Big Waffle Cone -->
      <path d="M445 445 L755 445 L600 795 Z" fill="#FFFFFF"/>
      <line x1="485" y1="535" x2="715" y2="535"/>
      <line x1="525" y1="625" x2="675" y2="625"/>
      <line x1="560" y1="710" x2="640" y2="710"/>
      <line x1="520" y1="445" x2="640" y2="700"/>
      <line x1="680" y1="445" x2="560" y2="700"/>
      <!-- Scoop 1 (Bottom) -->
      <path d="M425 465 C385 405 435 315 600 315 C765 315 815 405 775 465 Q710 500 660 465 Q600 500 540 465 Q490 500 425 465 Z" fill="#FFFFFF"/>
      <!-- Scoop 2 (Middle) -->
      <path d="M455 345 C425 275 475 205 600 205 C725 205 775 275 745 345 Q680 378 635 345 Q600 378 565 345 Q520 378 455 345 Z" fill="#FFFFFF"/>
      <!-- Scoop 3 (Top) -->
      <circle cx="600" cy="195" r="92" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 190, 28, 10)}
      <path d="M578 218 Q600 238 622 218" fill="none" stroke-width="5"/>
      <!-- Cherry on top! -->
      <circle cx="600" cy="84" r="34" fill="#FFFFFF"/>
      <path d="M604 50 Q638 14 685 26" fill="none" stroke-width="7"/>
    `)
  },
  {
    id: 'treat-birthday-cake',
    category: 'princess-treats',
    title: 'Birthday Cake & Balloons',
    svg: wrapSvg(`
      <!-- Balloons left & right -->
      <line x1="205" y1="315" x2="225" y2="545" stroke-width="6"/>
      <ellipse cx="205" cy="235" rx="76" ry="92" fill="#FFFFFF"/>
      <line x1="995" y1="315" x2="975" y2="545" stroke-width="6"/>
      <ellipse cx="995" cy="235" rx="76" ry="92" fill="#FFFFFF"/>
      ${star(205, 235, 32, 14)}
      ${heart(995, 235, 28)}
      <!-- Plate -->
      <ellipse cx="600" cy="745" rx="345" ry="44" fill="#FFFFFF"/>
      <!-- Bottom tier -->
      <rect x="345" y="545" width="510" height="190" rx="26" fill="#FFFFFF"/>
      <path d="M345 595 Q395 635 445 595 Q495 635 545 595 Q595 635 645 595 Q695 635 745 595 Q795 635 855 595" fill="none" stroke-width="7"/>
      <!-- Top tier -->
      <rect x="425" y="385" width="350" height="165" rx="24" fill="#FFFFFF"/>
      <path d="M425 435 Q475 475 525 435 Q575 475 625 435 Q675 475 725 435 Q755 460 775 435" fill="none" stroke-width="7"/>
      <!-- 3 chunky candles -->
      ${candle(505, 285)}
      ${candle(600, 265)}
      ${candle(695, 285)}
      ${heart(485, 675, 24)}
      ${heart(600, 675, 24)}
      ${heart(715, 675, 24)}
      ${sparkle(360, 160, 26)}
      ${sparkle(840, 160, 26)}
    `)
  },
  {
    id: 'treat-donut-lollipop',
    category: 'princess-treats',
    title: 'Donut & Lollipops',
    svg: wrapSvg(`
      ${sparkle(190, 165, 32)}
      ${sparkle(1010, 165, 32)}
      ${heart(600, 115, 28)}
      <!-- Swirly lollipop left -->
      <g transform="translate(220, 480) rotate(-14)">
        <rect x="-12" y="85" width="24" height="235" rx="12" fill="#FFFFFF"/>
        <circle cx="0" cy="-10" r="105" fill="#FFFFFF"/>
        <path d="M0 -10 A20 20 0 0 1 20 -10 A42 42 0 0 1 -22 -10 A65 65 0 0 1 42 -10 A85 85 0 0 1 -42 -10" fill="none" stroke-width="8"/>
      </g>
      <!-- Swirly lollipop right -->
      <g transform="translate(980, 480) rotate(14)">
        <rect x="-12" y="85" width="24" height="235" rx="12" fill="#FFFFFF"/>
        <circle cx="0" cy="-10" r="105" fill="#FFFFFF"/>
        <path d="M0 -10 A20 20 0 0 1 20 -10 A42 42 0 0 1 -22 -10 A65 65 0 0 1 42 -10 A85 85 0 0 1 -42 -10" fill="none" stroke-width="8"/>
      </g>
      <!-- Giant Smiling Frosted Donut in center! -->
      <circle cx="600" cy="465" r="215" fill="#FFFFFF"/>
      <path d="M398 465 C425 535 495 505 530 565 C575 630 635 585 675 565 C730 535 775 535 802 465 C802 335 715 262 600 262 C485 262 398 335 398 465 Z" fill="#FFFFFF"/>
      <circle cx="600" cy="465" r="76" fill="#FFFFFF"/>
      <!-- Sprinkles -->
      <rect x="465" y="340" width="32" height="14" rx="7" transform="rotate(-28 481 347)" fill="#FFFFFF"/>
      <rect x="705" y="335" width="32" height="14" rx="7" transform="rotate(24 721 342)" fill="#FFFFFF"/>
      <rect x="580" y="295" width="32" height="14" rx="7" transform="rotate(10 596 302)" fill="#FFFFFF"/>
      <rect x="445" y="465" width="32" height="14" rx="7" transform="rotate(42 461 472)" fill="#FFFFFF"/>
      <rect x="720" y="458" width="32" height="14" rx="7" transform="rotate(-38 736 465)" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 356, 46, 12)}
    `)
  },
  {
    id: 'treat-mushroom-house',
    category: 'princess-treats',
    title: 'Fairy Mushroom House',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(1020, 145, 0.95)}
      ${butterfly(295, 290, 0.85, -16)}
      ${butterfly(930, 295, 0.82, 16)}
      ${doubleHills()}
      <!-- Cozy mushroom stem house -->
      <path d="M440 430 L760 430 C775 565 805 645 815 720 L385 720 C395 645 425 565 440 430 Z" fill="#FFFFFF"/>
      <!-- Giant polka-dot mushroom cap roof -->
      <path d="M240 445 C240 165 960 165 960 445 Q600 505 240 445 Z" fill="#FFFFFF"/>
      <circle cx="425" cy="300" r="44" fill="#FFFFFF"/>
      <circle cx="615" cy="245" r="52" fill="#FFFFFF"/>
      <circle cx="790" cy="320" r="40" fill="#FFFFFF"/>
      <circle cx="345" cy="395" r="30" fill="#FFFFFF"/>
      <circle cx="855" cy="405" r="28" fill="#FFFFFF"/>
      <!-- Cute arched wooden door -->
      <path d="M530 720 L530 570 A70 70 0 0 1 670 570 L670 720 Z" fill="#FFFFFF"/>
      <circle cx="640" cy="645" r="10" fill="${INK}" stroke="none"/>
      ${heart(600, 558, 20)}
      <!-- Round window -->
      <circle cx="465" cy="545" r="36" fill="#FFFFFF"/>
      <line x1="465" y1="509" x2="465" y2="581"/>
      <line x1="429" y1="545" x2="501" y2="545"/>
      <circle cx="735" cy="545" r="36" fill="#FFFFFF"/>
      <line x1="735" y1="509" x2="735" y2="581"/>
      <line x1="699" y1="545" x2="771" y2="545"/>
      ${daisy(195, 695, 36, true, 835)}
      ${daisy(1005, 695, 36, true, 835)}
    `)
  },
  {
    id: 'treat-rainbow-balloon',
    category: 'princess-treats',
    title: 'Striped Hot Air Balloon',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(215, 445, 1.05)}
      ${cloud(985, 255, 1.0)}
      ${cloud(940, 625, 1.15)}
      ${star(865, 120, 26, 12)}
      ${sparkle(345, 195, 24)}
      <!-- Ropes & woven basket -->
      <line x1="535" y1="540" x2="550" y2="635" stroke-width="6"/>
      <line x1="665" y1="540" x2="650" y2="635" stroke-width="6"/>
      <rect x="520" y="635" width="160" height="115" rx="18" fill="#FFFFFF"/>
      <line x1="520" y1="678" x2="680" y2="678"/>
      <line x1="520" y1="716" x2="680" y2="716"/>
      <!-- Giant Balloon with bold fillable stripes -->
      <path d="M600 85 C405 85 350 245 385 395 C410 495 495 545 530 555 L670 555 C705 545 790 495 815 395 C850 245 795 85 600 85 Z" fill="#FFFFFF"/>
      <path d="M510 105 C425 225 435 425 545 555" fill="none"/>
      <path d="M690 105 C775 225 765 425 655 555" fill="none"/>
      <line x1="600" y1="85" x2="600" y2="555"/>
      <!-- Horizontal decorative scallop band -->
      <path d="M376 315 Q488 355 600 315 Q712 355 824 315" fill="none" stroke-width="7"/>
      <path d="M378 365 Q488 405 600 365 Q712 405 822 365" fill="none" stroke-width="7"/>
      ${star(600, 235, 32, 14)}
      ${heart(215, 680, 26)}
    `)
  },
  {
    id: 'treat-teddy-balloons',
    category: 'princess-treats',
    title: 'Teddy & Heart Balloons',
    svg: wrapSvg(`
      ${cloud(190, 130, 0.9)}
      ${cloud(1020, 130, 0.9)}
      ${hills(675, 665)}
      <!-- 3 Floating Heart Balloons -->
      <line x1="305" y1="265" x2="450" y2="520" stroke-width="5.5"/>
      <line x1="415" y1="195" x2="450" y2="520" stroke-width="5.5"/>
      <line x1="895" y1="245" x2="755" y2="520" stroke-width="5.5"/>
      ${heart(285, 225, 68)}
      ${heart(415, 145, 62)}
      ${heart(915, 205, 72)}
      <!-- Cute Teddy Bear -->
      <!-- Feet -->
      <ellipse cx="495" cy="720" rx="56" ry="42" fill="#FFFFFF"/>
      <ellipse cx="705" cy="720" rx="56" ry="42" fill="#FFFFFF"/>
      <!-- Body & belly patch -->
      <ellipse cx="600" cy="595" rx="145" ry="138" fill="#FFFFFF"/>
      <ellipse cx="600" cy="605" rx="92" ry="86" fill="#FFFFFF"/>
      <!-- Arms -->
      <ellipse cx="455" cy="545" rx="44" ry="88" transform="rotate(35 455 545)" fill="#FFFFFF"/>
      <ellipse cx="745" cy="545" rx="44" ry="88" transform="rotate(-35 745 545)" fill="#FFFFFF"/>
      <!-- Bow-tie -->
      <polygon points="552,465 600,485 552,505" fill="#FFFFFF"/>
      <polygon points="648,465 600,485 648,505" fill="#FFFFFF"/>
      <circle cx="600" cy="485" r="14" fill="#FFFFFF"/>
      <!-- Ears & round head -->
      <circle cx="485" cy="265" r="50" fill="#FFFFFF"/>
      <circle cx="485" cy="265" r="28" fill="#FFFFFF"/>
      <circle cx="715" cy="265" r="50" fill="#FFFFFF"/>
      <circle cx="715" cy="265" r="28" fill="#FFFFFF"/>
      <ellipse cx="600" cy="365" rx="135" ry="118" fill="#FFFFFF"/>
      <ellipse cx="600" cy="402" rx="52" ry="38" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 345, 48, 15)}
      <ellipse cx="600" cy="388" rx="18" ry="12" fill="${INK}" stroke="none"/>
      <path d="M578 412 Q600 432 622 412" fill="none" stroke-width="5.5"/>
    `)
  },
  {
    id: 'treat-happy-tulip',
    category: 'princess-treats',
    title: 'Happy Tulip Garden',
    svg: wrapSvg(`
      ${cloud(260, 175, 1.35)}
      ${sun(1010, 140, 60)}
      ${star(535, 130, 26, 12)}
      ${sparkle(750, 195, 24)}
      ${picketFence(465, -10, 17, 74)}
      <!-- Rolling grassy garden hill (loving tribute to her colored tulip!) -->
      <path d="M-20 555 Q360 495 660 555 T1220 520 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
      <!-- Giant Happy Tulip Centerpiece -->
      <rect x="582" y="420" width="36" height="310" rx="16" fill="#FFFFFF"/>
      <path d="M582 655 C455 645 405 530 435 455 C495 475 565 555 588 625 Z" fill="#FFFFFF"/>
      <path d="M618 655 C745 645 795 530 765 455 C705 475 635 555 612 625 Z" fill="#FFFFFF"/>
      <!-- Tulip Cup Petals -->
      <path d="M475 275 C475 185 565 185 600 285 C635 185 725 185 725 275 C735 395 685 455 600 455 C515 455 465 395 475 275 Z" fill="#FFFFFF"/>
      <path d="M535 230 Q600 115 665 230" fill="#FFFFFF"/>
      <path d="M540 280 Q595 360 600 455" fill="none"/>
      <path d="M660 280 Q605 360 600 455" fill="none"/>
      <!-- Cute tulip smile -->
      ${kawaiiEyes(600, 345, 32, 11)}
      <path d="M578 378 Q600 398 622 378" fill="none" stroke-width="5.5"/>
      <!-- Side little daisies -->
      ${daisy(235, 650, 40, true, 835)}
      ${daisy(965, 650, 40, true, 835)}
    `)
  }
];

function candle(cx, bottomY) {
  return `<g>
    <rect x="${cx - 16}" y="${bottomY}" width="32" height="105" rx="8" fill="#FFFFFF"/>
    <path d="M${cx} ${bottomY - 12} C${cx - 24} ${bottomY - 35} ${cx - 8} ${bottomY - 76} ${cx} ${bottomY - 82} C${cx + 8} ${bottomY - 76} ${cx + 24} ${bottomY - 35} ${cx} ${bottomY - 12} Z" fill="#FFFFFF"/>
  </g>`;
}
