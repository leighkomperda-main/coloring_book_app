// 10 uniquely composed, richly detailed Dollhouse Kitties coloring pages.
// Zero repeated character templates — every scene has its own pose, setting & pattern work!

import {
  INK, wrapRichSvg, scallopGrid, brickCourses, patternStrip, stainedGlassArch, roseBloom, tulipFlower,
  fernCluster, buntingArch, ornateLantern, spokedWheel, tileFloor, framedWindow,
  bookshelfUnit, quiltPatches, happyEyes, puffyCloud, coralFan, nautilusSpiral, seaAnemone
} from './ornamentHelpers.js';

export const DOLLHOUSE_PAGES = [
  {
    id: 'dollhouse-mansion',
    category: 'dollhouse',
    title: 'Victorian Cat-Ear Dollhouse',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <circle cx="155" cy="118" r="46"/>
      ${[0,45,90,135,180,225,270,315].map(a => `<line x1="${(155+Math.cos(a*Math.PI/180)*56).toFixed(1)}" y1="${(118+Math.sin(a*Math.PI/180)*56).toFixed(1)}" x2="${(155+Math.cos(a*Math.PI/180)*76).toFixed(1)}" y2="${(118+Math.sin(a*Math.PI/180)*76).toFixed(1)}"/>`).join('')}
      ${puffyCloud(980, 120, 0.95)}
      ${puffyCloud(380, 105, 0.7)}
      <!-- Rolling garden & picket fence -->
      <path d="M14 660 Q320 620 600 660 T1186 645 L1186 826 L14 826 Z"/>
      ${Array.from({length: 10}, (_, i) => `<path d="M${35+i*24} 680 L${35+i*24} 590 L${47+i*24} 574 L${59+i*24} 590 L${59+i*24} 680 Z"/>`).join('')}
      ${Array.from({length: 10}, (_, i) => `<path d="M${920+i*24} 680 L${920+i*24} 590 L${932+i*24} 574 L${944+i*24} 590 L${944+i*24} 680 Z"/>`).join('')}
      <!-- Cat-ear scalloped roof -->
      <polygon points="330,248 336,70 492,196"/>
      <polygon points="356,226 360,116 458,196"/>
      <polygon points="870,248 864,70 708,196"/>
      <polygon points="844,226 840,116 742,196"/>
      <path d="M270 250 L600 132 L930 250 Z"/>
      ${scallopGrid(340, 200, 520, 50, 2, 10)}
      <!-- Chimney with puffing hearts -->
      <rect x="755" y="102" width="54" height="82"/>
      ${brickCourses(755, 102, 54, 82, 4, 2)}
      <!-- Victorian townhouse facade -->
      <rect x="305" y="250" width="590" height="445" rx="16"/>
      ${brickCourses(305, 595, 590, 100, 4, 12)}
      <!-- Floor trim bands -->
      ${patternStrip(295, 420, 610, 22, 'diamonds', 12)}
      ${patternStrip(295, 578, 610, 22, 'scallops', 12)}
      <!-- Attic round window with sleepy cat waving -->
      <circle cx="600" cy="336" r="64"/>
      <circle cx="600" cy="336" r="52"/>
      <polygon points="574,316 576,294 592,310"/><polygon points="626,316 624,294 608,310"/>
      <circle cx="600" cy="338" r="24"/>
      ${happyEyes(600, 336, 8, 3, false)}
      <!-- Side bay windows + flower boxes -->
      ${framedWindow(355, 290, 118, 92, true)}
      <rect x="342" y="382" width="144" height="24" rx="5"/>
      ${roseBloom(370, 376, 12)}${roseBloom(414, 374, 13)}${roseBloom(458, 376, 12)}
      ${framedWindow(727, 290, 118, 92, true)}
      <rect x="714" y="382" width="144" height="24" rx="5"/>
      ${roseBloom(742, 376, 12)}${roseBloom(786, 374, 13)}${roseBloom(830, 376, 12)}
      <!-- Middle story balconies & peeking kittens -->
      <rect x="355" y="468" width="122" height="92" rx="14"/>
      <path d="M355 528 L477 528 M378 528 L378 560 M402 528 L402 560 M426 528 L426 560 M450 528 L450 560"/>
      <polygon points="392,498 388,476 408,490"/><polygon points="440,498 444,476 424,490"/>
      <ellipse cx="416" cy="510" rx="26" ry="20"/>
      ${happyEyes(416, 508, 9, 3, false)}
      <rect x="723" y="468" width="122" height="92" rx="14"/>
      <path d="M723 528 L845 528 M746 528 L746 560 M770 528 L770 560 M794 528 L794 560 M818 528 L818 560"/>
      <polygon points="758,498 756,476 774,490"/><polygon points="808,498 810,476 792,490"/>
      <ellipse cx="783" cy="510" rx="26" ry="20"/>
      <path d="M770 508 Q776 515 782 508 M788 508 Q794 515 800 508" fill="none" stroke-width="3"/>
      <!-- Striped awning & center parlor window -->
      <rect x="526" y="470" width="148" height="72" rx="10"/>
      ${patternStrip(514, 462, 172, 26, 'stripes', 8)}
      <!-- Grand arched doorway + brick steps -->
      <path d="M528 695 L528 640 A72 72 0 0 1 672 640 L672 695 Z"/>
      <line x1="600" y1="568" x2="600" y2="695"/>
      <circle cx="582" cy="656" r="6" fill="${INK}" stroke="none"/><circle cx="618" cy="656" r="6" fill="${INK}" stroke="none"/>
      <rect x="514" y="695" width="172" height="18" rx="4"/>
      <rect x="498" y="713" width="204" height="18" rx="4"/>
      <!-- Winding cobblestone garden path -->
      <path d="M518 731 Q540 785 450 826 L750 826 Q660 785 682 731 Z"/>
      <ellipse cx="560" cy="762" rx="28" ry="10"/><ellipse cx="635" cy="756" rx="24" ry="9"/>
      <ellipse cx="520" cy="798" rx="32" ry="11"/><ellipse cx="605" cy="804" rx="30" ry="10"/><ellipse cx="678" cy="792" rx="26" ry="9"/>
      <!-- Cute parked bicycle on left -->
      <g transform="translate(175,728)">
        <circle cx="-48" cy="36" r="36"/><circle cx="-48" cy="36" r="24"/>
        <circle cx="52" cy="36" r="36"/><circle cx="52" cy="36" r="24"/>
        <path d="M-48 36 L-8 -8 L38 -8 L52 36 M-8 -8 L-24 -30 M38 -8 L34 -34 L50 -36" fill="none" stroke-width="6"/>
        <rect x="44" y="-32" width="32" height="24" rx="4"/>
        ${roseBloom(60, -34, 10)}
      </g>
      <!-- Mailbox & tulips on right -->
      <rect x="1008" y="675" width="14" height="115"/>
      <path d="M982 675 L982 642 A28 24 0 0 1 1048 642 L1048 675 Z"/>
      <path d="M1032 652 L1032 622 L1054 622 L1054 634 L1032 634"/>
      ${tulipFlower(96, 804, 78, -10)}${tulipFlower(295, 810, 68, 8)}
      ${tulipFlower(925, 806, 82, -6)}${tulipFlower(1105, 810, 74, 10)}
    `)
  },
  {
    id: 'dollhouse-kitty-girl',
    category: 'dollhouse',
    title: 'Cozy Kitty Bedroom',
    difficulty: 'medium',
    svg: wrapRichSvg(`
      <!-- Bedroom wallpaper stripes + baseboard -->
      ${patternStrip(14, 14, 1172, 560, 'stripes', 16)}
      <rect x="14" y="574" width="1172" height="252"/>
      <!-- String fairy lights across top -->
      ${buntingArch(30, 72, 600, 115, 6, 48)}
      ${buntingArch(600, 115, 1170, 72, 6, 48)}
      <!-- Bookshelf on left packed with books & plushie -->
      ${bookshelfUnit(56, 220, 210, 354, 4)}
      <!-- Framed cat poster above -->
      <rect x="315" y="185" width="120" height="145" rx="10"/>
      <rect x="330" y="200" width="90" height="115" rx="4"/>
      <path d="M352 282 Q375 232 398 282 Z"/>
      <circle cx="375" cy="242" r="22"/>
      <!-- Starry arched window on right -->
      ${stainedGlassArch(985, 195, 220, 280, 5)}
      <!-- Circular patterned rug -->
      <ellipse cx="600" cy="726" rx="345" ry="74"/>
      <ellipse cx="600" cy="726" rx="285" ry="56"/>
      <ellipse cx="600" cy="726" rx="205" ry="38"/>
      <!-- Plush cat beanbag on floor right -->
      <ellipse cx="995" cy="645" rx="102" ry="78"/>
      <polygon points="928,592 920,536 966,574"/><polygon points="1062,592 1070,536 1024,574"/>
      ${happyEyes(995, 628, 22, 6, false)}
      <!-- Hero Girl wearing cat-ear headband & star overalls holding mini dollhouse -->
      <ellipse cx="556" cy="708" rx="34" ry="18"/><ellipse cx="644" cy="708" rx="34" ry="18"/>
      <rect x="538" y="618" width="38" height="86" rx="14"/>
      <rect x="624" y="618" width="38" height="86" rx="14"/>
      <!-- Striped shirt & star overalls -->
      <path d="M518 468 L682 468 L704 636 L496 636 Z"/>
      ${patternStrip(522, 474, 156, 36, 'stripes', 6)}
      <path d="M532 508 L668 508 L688 636 L512 636 Z"/>
      <polygon points="600,535 612,562 642,562 618,579 627,607 600,590 573,607 582,579 558,562 588,562"/>
      <!-- Left arm holding tiny cat dollhouse -->
      <path d="M522 482 Q445 505 426 558" fill="none" stroke-width="34"/>
      <path d="M522 482 Q445 505 426 558" fill="none" stroke="#FFFFFF" stroke-width="20"/>
      <g transform="translate(358,530)">
        <polygon points="-58,-18 -54,-62 -20,-34"/><polygon points="58,-18 54,-62 20,-34"/>
        <rect x="-56" y="-24" width="112" height="92" rx="8"/>
        <line x1="-56" y1="20" x2="56" y2="20"/><line x1="0" y1="-24" x2="0" y2="68"/>
        <rect x="-40" y="-8" width="24" height="18"/><rect x="16" y="-8" width="24" height="18"/>
        <path d="M-16 68 L-16 40 A16 16 0 0 1 16 40 L16 68 Z"/>
      </g>
      <!-- Right arm holding star wand -->
      <path d="M678 482 Q755 445 786 382" fill="none" stroke-width="34"/>
      <path d="M678 482 Q755 445 786 382" fill="none" stroke="#FFFFFF" stroke-width="20"/>
      <line x1="786" y1="382" x2="826" y2="292" stroke-width="8"/>
      <polygon points="834,252 848,282 880,285 856,306 863,338 834,321 805,338 812,306 788,285 820,282"/>
      <!-- Bouncy curly hair & cat-ear headband -->
      <circle cx="508" cy="368" r="44"/><circle cx="692" cy="368" r="44"/>
      <circle cx="520" cy="285" r="40"/><circle cx="680" cy="285" r="40"/>
      <circle cx="600" cy="260" r="48"/>
      <path d="M510 295 C525 205 675 205 690 295" fill="none" stroke-width="14"/>
      <polygon points="520,256 508,186 568,236"/><polygon points="680,256 692,186 632,236"/>
      <circle cx="600" cy="362" r="98"/>
      <path d="M506 346 Q550 288 600 322 Q650 288 694 346 Z"/>
      ${happyEyes(600, 366, 36, 12, true)}
      <ellipse cx="540" cy="398" rx="14" ry="8"/><ellipse cx="660" cy="398" rx="14" ry="8"/>
      <path d="M572 406 Q600 434 628 406" fill="none" stroke-width="5"/>
    `)
  },
  {
    id: 'dollhouse-cupcake-cat',
    category: 'dollhouse',
    title: 'Cupcake Baker Kitten',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Tiled kitchen backsplash -->
      ${tileFloor(14, 14, 1172, 470, 14, 6)}
      <!-- Wall shelf with jars & hanging utensils -->
      <rect x="65" y="138" width="290" height="20" rx="6"/>
      <rect x="92" y="72" width="54" height="66" rx="10"/><rect x="86" y="60" width="66" height="16" rx="5"/>
      <rect x="172" y="88" width="48" height="50" rx="8"/><rect x="166" y="76" width="60" height="14" rx="4"/>
      <rect x="250" y="64" width="62" height="74" rx="12"/><rect x="242" y="52" width="78" height="16" rx="6"/>
      <!-- Hanging rack: whisk, spatula, ladle -->
      <line x1="90" y1="226" x2="310" y2="226" stroke-width="7"/>
      <path d="M126 226 L126 292 M126 292 C104 316 106 364 126 368 C146 364 148 316 126 292 Z"/>
      <rect x="194" y="226" width="12" height="86"/><rect x="176" y="310" width="48" height="58" rx="6"/>
      <line x1="190" y1="322" x2="190" y2="356"/><line x1="210" y1="322" x2="210" y2="356"/>
      <rect x="268" y="226" width="12" height="106"/><ellipse cx="274" cy="342" rx="28" ry="18"/>
      <!-- Kitchen window on right -->
      ${framedWindow(855, 86, 260, 230, true)}
      <!-- Long kitchen countertop -->
      <rect x="14" y="476" width="1172" height="44"/>
      <rect x="14" y="520" width="1172" height="306"/>
      ${patternStrip(14, 535, 1172, 24, 'chevrons', 20)}
      <!-- Giant ruffled cupcake wrapper with happy baker kitten popping out! -->
      <path d="M400 478 L800 478 L742 785 L458 785 Z"/>
      ${[0,1,2,3,4,5,6].map(i => `<line x1="${445 + i*52}" y1="478" x2="${485 + i*38}" y2="785" stroke-width="4.5"/>`).join('')}
      <!-- Frosting swirl rim -->
      <path d="M365 480 C340 408 424 374 472 406 C518 352 682 352 728 406 C776 374 860 408 835 480 Z"/>
      <!-- Baker kitten head (tilted playful expression!) -->
      <g transform="translate(600,318) rotate(-4)">
        <!-- Tall pleated chef hat -->
        <path d="M-76 -110 C-118 -148 -98 -216 -46 -212 C-34 -258 34 -258 46 -212 C98 -216 118 -148 76 -110 Z"/>
        <rect x="-78" y="-122" width="156" height="36" rx="10"/>
        <line x1="-38" y1="-122" x2="-46" y2="-192"/><line x1="0" y1="-122" x2="0" y2="-204"/><line x1="38" y1="-122" x2="46" y2="-192"/>
        <!-- Ears & smiling tilted face -->
        <polygon points="-98,-48 -118,-132 -32,-88"/><polygon points="98,-48 118,-132 32,-88"/>
        <ellipse cx="0" cy="0" rx="126" ry="102"/>
        ${happyEyes(0, -10, 44, 14, true)}
        <polygon points="-12,18 12,18 0,34" fill="${INK}" stroke="none"/>
        <path d="M-28 44 Q0 68 0 36 Q0 68 28 44" fill="none" stroke-width="5.5"/>
        <line x1="-74" y1="16" x2="-132" y2="2"/><line x1="-74" y1="34" x2="-130" y2="42"/>
        <line x1="74" y1="16" x2="132" y2="2"/><line x1="74" y1="34" x2="130" y2="42"/>
      </g>
      <!-- Paws holding frosting bag & whisk -->
      <ellipse cx="412" cy="524" rx="46" ry="28" transform="rotate(-18 412 524)"/>
      <polygon points="348,472 288,392 380,418"/>
      <ellipse cx="788" cy="524" rx="46" ry="28" transform="rotate(18 788 524)"/>
      <!-- Foreground counter treats: tiered stand left, mixing bowl + rolling pin right -->
      <g transform="translate(185,680)">
        <rect x="-12" y="-120" width="24" height="190"/>
        <ellipse cx="0" cy="70" rx="86" ry="22"/>
        <ellipse cx="0" cy="-22" rx="120" ry="24"/>
        <ellipse cx="0" cy="-118" rx="76" ry="18"/>
        <path d="M-86 -36 L-50 -36 L-56 -88 L-80 -88 Z"/><path d="M-92 -88 C-92 -118 -44 -118 -44 -88 Z"/>
        <path d="M50 -36 L86 -36 L80 -88 L56 -88 Z"/><path d="M44 -88 C44 -118 92 -118 92 -88 Z"/>
        <path d="M-24 -132 L24 -132 L18 -178 L-18 -178 Z"/><path d="M-30 -178 C-30 -212 30 -212 30 -178 Z"/>
        <circle cx="0" cy="-214" r="10"/>
      </g>
      <g transform="translate(990,695)">
        <path d="M-112 -52 C-112 55 112 55 112 -52 Z"/>
        <ellipse cx="0" cy="-52" rx="112" ry="24"/>
        ${patternStrip(-96, -24, 192, 24, 'circles', 6)}
        <rect x="40" y="-138" width="20" height="106" rx="8" transform="rotate(24 50 -85)"/>
      </g>
      <rect x="868" y="758" width="240" height="36" rx="16"/>
      <rect x="832" y="768" width="38" height="16" rx="8"/><rect x="1106" y="768" width="38" height="16" rx="8"/>
    `)
  },
  {
    id: 'dollhouse-mercat',
    category: 'dollhouse',
    title: 'Mermaid Kitty Coral Spa',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Arched spa wall with mosaic tile dado -->
      ${tileFloor(14, 560, 1172, 266, 12, 4)}
      ${stainedGlassArch(600, 56, 360, 310, 7)}
      <!-- Pearl garlands across ceiling -->
      ${Array.from({length: 12}, (_, i) => `<circle cx="${80 + i*38}" cy="${65 + Math.sin(i*0.4)*38}" r="14"/>`).join('')}
      ${Array.from({length: 12}, (_, i) => `<circle cx="${725 + i*38}" cy="${65 + Math.sin(i*0.4)*38}" r="14"/>`).join('')}
      <!-- Vanity table on left with perfume bottles & mirror -->
      <rect x="48" y="458" width="188" height="164" rx="10"/>
      <ellipse cx="142" cy="348" rx="64" ry="86"/>
      <ellipse cx="142" cy="348" rx="48" ry="68"/>
      <rect x="76" y="410" width="34" height="48" rx="8"/><circle cx="93" cy="400" r="10"/>
      <path d="M138 458 L138 408 L184 408 L184 458 Z"/><circle cx="161" cy="396" r="12"/>
      <!-- Giant scalloped seashell clawfoot bathtub -->
      <path d="M295 478 L935 478 C925 695 795 758 615 758 C435 758 305 695 295 478 Z"/>
      ${[0,1,2,3,4,5,6].map(i => `<path d="M${355 + i*86} 478 Q${365 + i*86} 625 ${415 + i*66} 740" fill="none" stroke-width="4.5"/>`).join('')}
      <rect x="268" y="454" width="694" height="36" rx="18"/>
      <!-- Claw feet -->
      <ellipse cx="408" cy="762" rx="42" ry="22"/><ellipse cx="822" cy="762" rx="42" ry="22"/>
      <!-- Overflowing bubble mounds -->
      ${[[335,442,36],[392,418,46],[458,438,38],[762,434,42],[828,412,48],[886,440,34],[426,388,24],[796,382,26]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}
      <!-- Mermaid kitty relaxing sideways in tub + rubber ducky -->
      <g transform="translate(565,356) rotate(8)">
        <path d="M-82 -88 L-90 -158 L-28 -116 Z"/><path d="M82 -88 L90 -158 L28 -116 Z"/>
        <ellipse cx="0" cy="-16" rx="116" ry="92"/>
        <!-- Shell tiara -->
        <path d="M-40 -100 Q0 -164 40 -100 Z"/>
        <line x1="0" y1="-100" x2="0" y2="-142"/>
        <path d="M-54 -20 Q-34 -36 -14 -20 M14 -20 Q34 -36 54 -20" fill="none" stroke-width="5.5"/>
        <ellipse cx="-62" cy="14" rx="18" ry="10"/><ellipse cx="62" cy="14" rx="18" ry="10"/>
        <ellipse cx="0" cy="8" rx="14" ry="10" fill="${INK}" stroke="none"/>
        <path d="M-24 30 Q0 48 24 30" fill="none" stroke-width="5"/>
      </g>
      <!-- Scalloped fish tail draped over right tub rim -->
      <path d="M828 452 C925 368 1005 404 975 480 C1050 472 1068 532 1008 552 C978 525 942 496 922 480 Z"/>
      <path d="M905 426 Q940 442 960 422 M922 454 Q950 470 968 450" fill="none"/>
      <!-- Cute rubber ducky on left rim -->
      <ellipse cx="322" cy="412" rx="34" ry="22"/>
      <circle cx="348" cy="382" r="20"/>
      <polygon points="366,380 388,386 366,392"/>
      <circle cx="352" cy="378" r="4" fill="${INK}" stroke="none"/>
      <!-- Potted fern & towel rack on right -->
      <rect x="985" y="642" width="130" height="96" rx="12"/>
      ${coralFan(1050, 642, 0.9, false)}
      ${nautilusSpiral(1090, 260, 48)}
      <path d="M1015 340 L1145 340 L1145 435 Q1115 415 1085 435 Q1050 415 1015 435 Z"/>
      ${patternStrip(1015, 365, 130, 22, 'diamonds', 5)}
    `)
  },
  {
    id: 'dollhouse-pillow-cat',
    category: 'dollhouse',
    title: 'Canopy Bed Pillow Kitty',
    difficulty: 'medium',
    svg: wrapRichSvg(`
      <!-- Cozy night bedroom wall & arched starry window -->
      ${stainedGlassArch(205, 118, 220, 290, 5)}
      <path d="M210 175 A38 38 0 1 0 246 226 A28 28 0 1 1 210 175 Z"/>
      <!-- Draped canopy bed posts & scalloped valance -->
      <rect x="295" y="66" width="32" height="710" rx="8"/>
      <rect x="975" y="66" width="32" height="710" rx="8"/>
      <path d="M280 66 L1022 66 L1022 142 Q948 182 874 142 Q800 182 726 142 Q650 182 574 142 Q498 182 424 142 Q350 182 280 142 Z"/>
      ${patternStrip(295, 76, 712, 34, 'chevrons', 12)}
      <!-- Sweeping side curtains -->
      <path d="M327 142 L435 142 Q355 340 415 560 L327 560 Z"/>
      <path d="M975 142 L867 142 Q947 340 887 560 L975 560 Z"/>
      <!-- Hanging dreamcatcher centered above kitty -->
      <line x1="650" y1="162" x2="650" y2="215"/>
      <circle cx="650" cy="268" r="54"/>
      <polygon points="650,218 696,268 650,318 604,268"/>
      <circle cx="650" cy="268" r="18"/>
      <path d="M622 318 L612 365 M650 322 L650 378 M678 318 L688 365" stroke-width="4"/>
      <ellipse cx="612" cy="378" rx="8" ry="18"/><ellipse cx="650" cy="394" rx="8" ry="20"/><ellipse cx="688" cy="378" rx="8" ry="18"/>
      <!-- Towering stack of quilted patchwork cushions -->
      <rect x="365" y="555" width="570" height="190" rx="22"/>
      ${quiltPatches(385, 575, 530, 150, 6, 3)}
      <path d="M415 478 Q650 426 885 478 Q915 548 885 572 Q650 604 415 572 Q385 548 415 478 Z"/>
      <!-- Corner tassels -->
      <circle cx="395" cy="480" r="16"/><circle cx="905" cy="480" r="16"/>
      <!-- Curled sleeping kitten nestled atop cushions -->
      <g transform="translate(650,492)">
        <!-- Fluffy curled tail wrapped around -->
        <path d="M128 24 C210 24 218 -58 148 -68 C118 -72 108 -34 146 -26"/>
        <ellipse cx="0" cy="8" rx="158" ry="74"/>
        <!-- Tucked front paws -->
        <ellipse cx="-106" cy="52" rx="34" ry="18"/><ellipse cx="-48" cy="58" rx="34" ry="18"/>
        <!-- Sleepy head resting sideways -->
        <g transform="translate(-82,-22) rotate(-14)">
          <polygon points="-58,-28 -68,-94 -12,-58"/><polygon points="58,-28 68,-94 12,-58"/>
          <ellipse cx="0" cy="0" rx="74" ry="62"/>
          <path d="M-42 -4 Q-26 10 -10 -4 M10 -4 Q26 10 42 -4" fill="none" stroke-width="5"/>
          <ellipse cx="0" cy="14" rx="10" ry="7" fill="${INK}" stroke="none"/>
          <path d="M-16 26 Q0 38 16 26" fill="none" stroke-width="4.5"/>
        </g>
        <!-- Tiny zzz -->
        <path d="M18 -64 L40 -64 L18 -40 L40 -40 M52 -96 L68 -96 L52 -78 L68 -78" fill="none" stroke-width="4.5"/>
      </g>
      <!-- Bedside table on right with lamp & stack of storybooks -->
      <rect x="1032" y="545" width="128" height="218" rx="10"/>
      <rect x="1048" y="575" width="96" height="62" rx="6"/><circle cx="1096" cy="606" r="7"/>
      <rect x="1048" y="655" width="96" height="62" rx="6"/><circle cx="1096" cy="686" r="7"/>
      <polygon points="1044,485 1148,485 1126,412 1066,412"/>
      ${patternStrip(1056, 456, 80, 20, 'circles', 4)}
      <rect x="1086" y="485" width="20" height="60"/>
      <!-- Stacked books & slippers on floor -->
      <rect x="85" y="655" width="155" height="32" rx="6"/>
      <rect x="98" y="623" width="132" height="32" rx="6"/>
      <rect x="112" y="591" width="108" height="32" rx="6"/>
      <ellipse cx="145" cy="765" rx="46" ry="22"/><ellipse cx="222" cy="774" rx="46" ry="22"/>
    `)
  },
  {
    id: 'dollhouse-fairy-cat',
    category: 'dollhouse',
    title: 'Fairy Kitten Flower Garden',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Trellis arch draped with climbing roses -->
      <path d="M90 660 L90 290 C90 70 1110 70 1110 290 L1110 660" fill="none" stroke-width="26"/>
      <path d="M90 660 L90 290 C90 70 1110 70 1110 290 L1110 660" fill="none" stroke="#FFFFFF" stroke-width="14"/>
      ${roseBloom(160, 210, 26)}${roseBloom(340, 128, 28)}${roseBloom(600, 96, 32)}${roseBloom(860, 128, 28)}${roseBloom(1040, 210, 26)}
      <!-- Garden ground & winding stone path -->
      <path d="M14 600 Q350 560 600 605 T1186 585 L1186 826 L14 826 Z"/>
      <ellipse cx="420" cy="755" rx="88" ry="26"/><ellipse cx="595" cy="788" rx="96" ry="26"/><ellipse cx="780" cy="742" rx="76" ry="22"/>
      <!-- Carved garden bench right background -->
      <rect x="815" y="472" width="245" height="62" rx="8"/>
      <line x1="864" y1="472" x2="864" y2="534"/><line x1="914" y1="472" x2="914" y2="534"/><line x1="964" y1="472" x2="964" y2="534"/><line x1="1014" y1="472" x2="1014" y2="534"/>
      <rect x="805" y="534" width="265" height="22" rx="6"/>
      <rect x="830" y="556" width="18" height="72"/><rect x="1028" y="556" width="18" height="72"/>
      <!-- Wooden birdhouse on pole left -->
      <rect x="172" y="425" width="20" height="225"/>
      <rect x="128" y="315" width="108" height="110" rx="8"/>
      <polygon points="110,318 182,254 254,318"/>
      <circle cx="182" cy="368" r="22"/><circle cx="182" cy="398" r="6"/>
      <!-- Side-profile winged fairy kitten holding striped watering can! -->
      <g transform="translate(505,468)">
        <!-- Ornate butterfly fairy wings -->
        <path d="M-26 -24 C-165 -145 -242 -58 -144 26 C-198 72 -118 128 -26 42 Z"/>
        <path d="M-66 -46 C-135 -82 -152 -16 -96 14"/>
        <circle cx="-118" cy="-34" r="14"/><circle cx="-102" cy="54" r="10"/>
        <!-- Petal skirt dress & shoes -->
        <path d="M-54 12 L42 12 L78 164 L36 144 L0 176 L-36 144 L-88 164 Z"/>
        <ellipse cx="-20" cy="186" rx="26" ry="14"/><ellipse cx="32" cy="186" rx="26" ry="14"/>
        <!-- Head turned slightly right -->
        <polygon points="-58,-112 -64,-184 -4,-138"/><polygon points="24,-120 52,-184 68,-112"/>
        <ellipse cx="4" cy="-68" rx="82" ry="70"/>
        <!-- Leaf crown hat -->
        <path d="M-64 -116 Q4 -168 68 -116 Q4 -100 -64 -116 Z"/>
        ${roseBloom(4, -138, 16)}
        ${happyEyes(20, -68, 22, 8.5, true)}
        <ellipse cx="30" cy="-46" rx="9" ry="6" fill="${INK}" stroke="none"/>
        <path d="M12 -32 Q30 -18 46 -32" fill="none" stroke-width="4.5"/>
        <!-- Arm reaching out with watering can -->
        <path d="M40 30 L122 52" fill="none" stroke-width="26"/>
        <path d="M40 30 L122 52" fill="none" stroke="#FFFFFF" stroke-width="14"/>
        <g transform="translate(168,54) rotate(18)">
          <rect x="-44" y="-34" width="88" height="72" rx="10"/>
          ${patternStrip(-44, -10, 88, 20, 'stripes', 5)}
          <path d="M44 12 L106 -18 L112 2 L44 34 Z"/>
          <path d="M-44 -18 C-82 -20 -82 32 -44 30" fill="none" stroke-width="8"/>
        </g>
        <!-- Water droplets pouring onto giant tulips -->
        ${[[296,92],[312,118],[286,136],[328,154],[302,174]].map(([x,y])=>`<path d="M${x} ${y} Q${x-8} ${y+12} ${x} ${y+18} Q${x+8} ${y+12} ${x} ${y} Z"/>`).join('')}
      </g>
      <!-- Giant blooming tulips & strawberries on right + ferns on left -->
      ${tulipFlower(815, 725, 195, -8)}
      ${tulipFlower(925, 765, 215, 6)}
      ${tulipFlower(1065, 745, 165, -4)}
      ${fernCluster(130, 795, 175, false)}
      ${fernCluster(270, 790, 145, true)}
      <!-- Cute strawberry plant & ladybug -->
      <path d="M235 695 C235 645 315 645 315 695 C315 735 275 765 275 765 C275 765 235 735 235 695 Z"/>
      <polygon points="248,660 275,675 302,660 288,645 275,658 262,645"/>
      <circle cx="262" cy="700" r="4"/><circle cx="288" cy="708" r="4"/><circle cx="272" cy="728" r="4"/>
    `)
  },
  {
    id: 'dollhouse-box-cat',
    category: 'dollhouse',
    title: 'Crafty Art Box Kitty',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${buntingArch(30, 62, 1170, 62, 10, 56)}
      <!-- Taped mini drawings on wall -->
      <rect x="85" y="155" width="135" height="165" transform="rotate(-6 152 237)"/>
      <circle cx="152" cy="238" r="36"/><path d="M132 238 Q152 210 172 238 Q152 266 132 238 Z"/>
      <rect x="975" y="150" width="145" height="160" transform="rotate(6 1047 230)"/>
      ${roseBloom(1047, 230, 38)}
      <!-- Wide craft studio desk -->
      <rect x="14" y="612" width="1172" height="214"/>
      <line x1="14" y1="654" x2="1186" y2="654" stroke-width="5"/>
      <!-- Giant open patterned gift box in center -->
      <polygon points="365,425 235,365 305,288 432,370"/>
      <polygon points="835,425 965,365 895,288 768,370"/>
      <rect x="360" y="420" width="480" height="315" rx="14"/>
      ${patternStrip(360, 488, 480, 44, 'diamonds', 8)}
      ${patternStrip(360, 618, 480, 44, 'hearts', 8)}
      <!-- Vertical ribbon bow -->
      <rect x="572" y="420" width="56" height="315"/>
      <path d="M600 422 C524 368 486 462 600 448 C714 462 676 368 600 422 Z"/>
      <!-- Playful crafty kitten peeking & waving paintbrush -->
      <g transform="translate(600,322)">
        <polygon points="-92,-48 -108,-154 -24,-96"/><polygon points="92,-48 108,-154 24,-96"/>
        <ellipse cx="0" cy="0" rx="116" ry="96"/>
        <!-- Tiny beret artist hat -->
        <ellipse cx="28" cy="-98" rx="68" ry="26" transform="rotate(14 28 -98)"/>
        <circle cx="42" cy="-126" r="10"/>
        ${happyEyes(0, -10, 42, 13, true)}
        <ellipse cx="0" cy="18" rx="14" ry="10" fill="${INK}" stroke="none"/>
        <path d="M-24 36 Q0 58 24 36" fill="none" stroke-width="5"/>
        <!-- Left paw gripping box edge -->
        <ellipse cx="-142" cy="96" rx="42" ry="26"/>
        <!-- Right paw lifting giant paintbrush -->
        <ellipse cx="144" cy="92" rx="42" ry="26"/>
        <rect x="148" y="-128" width="18" height="220" rx="6" transform="rotate(18 157 -18)"/>
        <path d="M182 -140 C172 -184 216 -192 222 -142 Z"/>
      </g>
      <!-- Left desk props: mason jar of brushes & scissors & crayons -->
      <rect x="85" y="492" width="128" height="175" rx="22"/>
      <rect x="92" y="472" width="114" height="26" rx="8"/>
      <rect x="108" y="388" width="22" height="106" rx="6" transform="rotate(-12 119 441)"/>
      <rect x="144" y="378" width="24" height="114" rx="6"/>
      <rect x="176" y="394" width="22" height="98" rx="6" transform="rotate(12 187 443)"/>
      <!-- Giant scissors lying flat left foreground -->
      <circle cx="115" cy="744" r="24"/><circle cx="115" cy="788" r="24"/>
      <path d="M138 748 L285 776 L138 784 Z"/>
      <!-- Right desk props: paint palette, button jar, origami crane -->
      <ellipse cx="1015" cy="712" rx="115" ry="68"/>
      ${[[965,692],[1015,672],[1065,688],[1085,728],[1025,742]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="18"/>`).join('')}
      <rect x="955" y="478" width="128" height="142" rx="20"/>
      <rect x="962" y="458" width="114" height="24" rx="8"/>
      ${[[992,535],[1038,530],[1005,576],[1052,578],[984,600]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14"/><circle cx="${x-4}" cy="${y-2}" r="2"/><circle cx="${x+4}" cy="${y+2}" r="2"/>`).join('')}
    `)
  },
  {
    id: 'dollhouse-dj-cat',
    category: 'dollhouse',
    title: 'DJ Rainbow Kitty Concert',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Hanging stage curtains left & right -->
      <path d="M14 14 L235 14 Q165 245 195 540 L14 540 Z"/>
      <path d="M1186 14 L965 14 Q1035 245 1005 540 L1186 540 Z"/>
      <!-- Faceted hanging disco ball -->
      <line x1="600" y1="14" x2="600" y2="82" stroke-width="5"/>
      <circle cx="600" cy="142" r="64"/>
      <path d="M542 118 Q600 132 658 118 M536 142 L664 142 M542 166 Q600 152 658 166 M600 78 L600 206 M568 88 Q548 142 568 196 M632 88 Q652 142 632 196" fill="none" stroke-width="3.5"/>
      <!-- Stacked concert speakers left & right -->
      <rect x="44" y="340" width="166" height="440" rx="16"/>
      <circle cx="127" cy="438" r="56"/><circle cx="127" cy="438" r="24"/>
      <circle cx="127" cy="618" r="68"/><circle cx="127" cy="618" r="28"/>
      <rect x="990" y="340" width="166" height="440" rx="16"/>
      <circle cx="1073" cy="438" r="56"/><circle cx="1073" cy="438" r="24"/>
      <circle cx="1073" cy="618" r="68"/><circle cx="1073" cy="618" r="28"/>
      <!-- Musical notes & starburst lights -->
      <polygon points="340,140 352,168 382,172 360,192 366,222 340,206 314,222 320,192 298,172 328,168"/>
      <polygon points="860,140 872,168 902,172 880,192 886,222 860,206 834,222 840,192 818,172 848,168"/>
      <!-- Boombox-shaped dual-turntable DJ booth -->
      <rect x="250" y="485" width="700" height="295" rx="22"/>
      ${spokedWheel(395, 628, 92, 6)}
      <circle cx="395" cy="628" r="28"/>
      ${spokedWheel(805, 628, 92, 6)}
      <circle cx="805" cy="628" r="28"/>
      <!-- Equalizer sliders in center -->
      <rect x="524" y="542" width="152" height="172" rx="12"/>
      ${[0,1,2,3,4].map(i => `<rect x="${540 + i*26}" y="${630 - ((i*23)%50)}" width="14" height="${66 + ((i*23)%50)}" rx="4"/>`).join('')}
      <!-- Energetic DJ kitten leaning forward with headphones! -->
      <g transform="translate(600,368)">
        <ellipse cx="0" cy="112" rx="116" ry="62"/>
        <polygon points="-86,-42 -106,-142 -22,-88"/><polygon points="86,-42 106,-142 22,-88"/>
        <ellipse cx="0" cy="0" rx="112" ry="88"/>
        <!-- Star sunglasses! -->
        <rect x="-78" y="-28" width="66" height="44" rx="12"/>
        <rect x="12" y="-28" width="66" height="44" rx="12"/>
        <line x1="-12" y1="-10" x2="12" y2="-10" stroke-width="6"/>
        <ellipse cx="0" cy="30" rx="12" ry="8" fill="${INK}" stroke="none"/>
        <path d="M-26 44 Q0 68 26 44" fill="none" stroke-width="5.5"/>
        <!-- Chunky DJ headphones -->
        <path d="M-126 12 C-134 -146 134 -146 126 12" fill="none" stroke-width="24"/>
        <path d="M-126 12 C-134 -146 134 -146 126 12" fill="none" stroke="#FFFFFF" stroke-width="11"/>
        <rect x="-152" y="-36" width="46" height="86" rx="18"/>
        <rect x="106" y="-36" width="46" height="86" rx="18"/>
        <!-- Paws on turntables -->
        <ellipse cx="-192" cy="158" rx="44" ry="26" transform="rotate(-10 -192 158)"/>
        <ellipse cx="192" cy="158" rx="44" ry="26" transform="rotate(10 192 158)"/>
      </g>
      <!-- Two little dancing kittens bottom corners on stage -->
      <g transform="translate(310,378)">
        <polygon points="-24,-18 -26,-50 -6,-32"/><polygon points="24,-18 26,-50 6,-32"/>
        <ellipse cx="0" cy="0" rx="34" ry="28"/>
        <ellipse cx="0" cy="52" rx="30" ry="38"/>
        ${happyEyes(0, -2, 11, 4, false)}
      </g>
      <g transform="translate(890,378)">
        <polygon points="-24,-18 -26,-50 -6,-32"/><polygon points="24,-18 26,-50 6,-32"/>
        <ellipse cx="0" cy="0" rx="34" ry="28"/>
        <ellipse cx="0" cy="52" rx="30" ry="38"/>
        ${happyEyes(0, -2, 11, 4, false)}
      </g>
    `)
  },
  {
    id: 'dollhouse-tea-party',
    category: 'dollhouse',
    title: 'Garden Tea Party Kitties',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Ornate rose-covered garden pergola arch -->
      <path d="M52 790 L52 260 C52 54 1148 54 1148 260 L1148 790" fill="none" stroke-width="28"/>
      <path d="M52 790 L52 260 C52 54 1148 54 1148 260 L1148 790" fill="none" stroke="#FFFFFF" stroke-width="15"/>
      ${[140,290,460,600,740,910,1060].map((x,i)=>`${roseBloom(x, 120 + Math.abs(i-3)*28, 24)}`).join('')}
      ${ornateLantern(265, 226, 152)}${ornateLantern(935, 226, 152)}
      ${buntingArch(280, 158, 920, 158, 9, 44)}
      <!-- Two dressed-up kittens raising teacups left & right -->
      <g transform="translate(245,442)">
        <path d="M-66 40 L66 40 L92 178 L-92 178 Z"/>
        ${patternStrip(-76, 108, 152, 26, 'hearts', 5)}
        <polygon points="-68,-72 -76,-142 -12,-102"/><polygon points="68,-72 76,-142 12,-102"/>
        <ellipse cx="0" cy="-26" rx="84" ry="70"/>
        <rect x="-46" y="-120" width="92" height="32" rx="8"/>
        ${roseBloom(0, -104, 16)}
        ${happyEyes(0, -28, 28, 9, true)}
        <ellipse cx="0" cy="-8" rx="10" ry="7" fill="${INK}" stroke="none"/>
        <path d="M-18 8 Q0 24 18 8" fill="none" stroke-width="4.5"/>
      </g>
      <g transform="translate(955,442)">
        <path d="M-66 40 L66 40 L92 178 L-92 178 Z"/>
        ${patternStrip(-76, 108, 152, 26, 'diamonds', 5)}
        <polygon points="-68,-72 -76,-142 -12,-102"/><polygon points="68,-72 76,-142 12,-102"/>
        <ellipse cx="0" cy="-26" rx="84" ry="70"/>
        <polygon points="-32,-98 0,-138 32,-98"/>
        ${happyEyes(0, -28, 28, 9, true)}
        <ellipse cx="0" cy="-8" rx="10" ry="7" fill="${INK}" stroke="none"/>
        <path d="M-18 8 Q0 24 18 8" fill="none" stroke-width="4.5"/>
      </g>
      <!-- Scalloped lace garden tea tablecloth -->
      <path d="M128 575 L1072 575 L1072 795 Q990 735 908 795 Q826 735 744 795 Q662 735 580 795 Q498 735 416 795 Q334 735 252 795 Q170 735 128 795 Z"/>
      ${quiltPatches(165, 608, 870, 128, 10, 2)}
      <!-- Porcelain cat teapot left -->
      <g transform="translate(415,482)">
        <path d="M-92 -22 C-146 -22 -148 64 -82 64" fill="none" stroke-width="20"/>
        <path d="M-92 -22 C-146 -22 -148 64 -82 64" fill="none" stroke="#FFFFFF" stroke-width="9"/>
        <path d="M78 12 Q126 -14 146 -56 L160 -42 Q138 24 84 48 Z"/>
        <ellipse cx="0" cy="24" rx="92" ry="80"/>
        ${patternStrip(-78, 34, 156, 20, 'scallops', 6)}
        <path d="M-54 -44 L-44 -96 L-12 -56 Z"/><path d="M54 -44 L44 -96 L12 -56 Z"/>
        <circle cx="0" cy="-64" r="14"/>
        ${happyEyes(0, 6, 28, 8, false)}
      </g>
      <!-- Center 3-tier macaron & petit-four stand -->
      <g transform="translate(612,566)">
        <rect x="-10" y="-228" width="20" height="228"/>
        <ellipse cx="0" cy="0" rx="112" ry="20"/>
        <ellipse cx="0" cy="-98" rx="92" ry="18"/>
        <ellipse cx="0" cy="-190" rx="68" ry="14"/>
        ${[-64,-22,22,64].map(dx=>`<rect x="${dx-18}" y="-28" width="36" height="22" rx="10"/><line x1="${dx-18}" y1="-17" x2="${dx+18}" y2="-17"/>`).join('')}
        ${[-48,0,48].map(dx=>`<rect x="${dx-18}" y="-128" width="36" height="22" rx="10"/><line x1="${dx-18}" y1="-117" x2="${dx+18}" y2="-117"/>`).join('')}
        <path d="M-22 -202 L22 -202 L16 -240 L-16 -240 Z"/><path d="M-28 -240 C-28 -270 28 -270 28 -240 Z"/>
      </g>
      <!-- Ornate teacup & saucer right -->
      <g transform="translate(812,506)">
        <path d="M54 -22 C100 -22 100 38 52 38" fill="none" stroke-width="18"/>
        <path d="M54 -22 C100 -22 100 38 52 38" fill="none" stroke="#FFFFFF" stroke-width="8"/>
        <path d="M-66 -32 L66 -32 L52 46 C44 68 -44 68 -52 46 Z"/>
        <ellipse cx="0" cy="64" rx="82" ry="16"/>
        ${roseBloom(0, 12, 16)}
      </g>
      ${fernCluster(92, 795, 165, false)}${fernCluster(1108, 795, 165, true)}
    `)
  },
  {
    id: 'dollhouse-cat-balloon',
    category: 'dollhouse',
    title: 'Patchwork Cat Hot-Air Balloon',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${puffyCloud(190, 210, 1.05)}${puffyCloud(1015, 175, 0.95)}${puffyCloud(230, 445, 0.85)}
      <!-- Aerial patchwork countryside below -->
      <path d="M14 635 Q320 575 600 635 T1186 605 L1186 826 L14 826 Z"/>
      <!-- Winding river -->
      <path d="M14 720 Q280 680 510 735 T1050 725 L1186 735 L1186 785 Q980 765 760 795 T14 778 Z"/>
      <!-- Tiny cottages & windmill -->
      <rect x="135" y="620" width="76" height="58"/><polygon points="122,620 173,574 224,620"/>
      <rect x="160" y="644" width="24" height="34"/>
      <polygon points="945,622 965,515 1005,515 1025,622"/>
      <line x1="985" y1="525" x2="925" y2="475" stroke-width="5"/><line x1="985" y1="525" x2="1045" y2="475" stroke-width="5"/>
      <line x1="985" y1="525" x2="925" y2="575" stroke-width="5"/><line x1="985" y1="525" x2="1045" y2="575" stroke-width="5"/>
      <rect x="295" y="642" width="64" height="44"/><polygon points="285,642 327,604 369,642"/>
      <!-- Balloon ropes & sandbags -->
      <line x1="524" y1="458" x2="544" y2="545" stroke-width="5"/>
      <line x1="676" y1="458" x2="656" y2="545" stroke-width="5"/>
      <!-- Woven wicker basket with 2 waving kittens -->
      <g transform="translate(564,515)">
        <polygon points="-24,-18 -26,-48 -4,-30"/><polygon points="24,-18 26,-48 4,-30"/>
        <ellipse cx="0" cy="-2" rx="30" ry="26"/>
        ${happyEyes(0, -4, 10, 3.8, false)}
      </g>
      <g transform="translate(636,518)">
        <polygon points="-22,-16 -24,-46 -4,-28"/><polygon points="22,-16 24,-46 4,-28"/>
        <ellipse cx="0" cy="-2" rx="28" ry="24"/>
        ${happyEyes(0, -4, 9, 3.6, false)}
      </g>
      <rect x="524" y="544" width="152" height="92" rx="14"/>
      ${tileFloor(524, 544, 152, 92, 6, 3)}
      <circle cx="520" cy="585" r="14"/><circle cx="680" cy="585" r="14"/>
      <!-- Giant cat-ear patchwork hot-air balloon -->
      <polygon points="452,158 432,38 548,108"/><polygon points="472,144 456,72 528,116"/>
      <polygon points="748,158 768,38 652,108"/><polygon points="728,144 744,72 672,116"/>
      <path d="M600 68 C410 68 362 212 406 338 C438 424 500 456 524 462 L676 462 C700 456 762 424 794 338 C838 212 790 68 600 68 Z"/>
      <path d="M512 76 C446 210 462 365 548 462" fill="none"/>
      <path d="M688 76 C754 210 738 365 652 462" fill="none"/>
      <line x1="600" y1="68" x2="600" y2="462"/>
      ${patternStrip(392, 232, 416, 42, 'diamonds', 8)}
      ${patternStrip(404, 274, 392, 34, 'scallops', 8)}
      ${patternStrip(426, 342, 348, 30, 'hearts', 6)}
      ${buntingArch(396, 224, 804, 224, 7, 46)}
      <!-- Distant mini balloon -->
      <g transform="translate(888,332) scale(0.45)">
        <path d="M0 -130 C-95 -130 -95 45 0 80 C95 45 95 -130 0 -130 Z"/>
        <line x1="0" y1="-130" x2="0" y2="80"/>
        <rect x="-26" y="102" width="52" height="36" rx="6"/>
        <line x1="-18" y1="74" x2="-18" y2="102"/><line x1="18" y1="74" x2="18" y2="102"/>
      </g>
    `)
  }
];
