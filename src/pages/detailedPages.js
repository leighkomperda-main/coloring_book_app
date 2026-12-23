// 20 richly intricate, storybook-quality coloring pages (4 per themed category, detailed: true)
// Unicorns #1 & #2 use processed 1200x840 B&W PNG art; the other 18 are bespoke ornate SVGs
// with ZERO miniUnicorn / miniKitty template reuse!

import {
  INK, wrapRichSvg, mandalaRing, scallopGrid, brickCourses, patternStrip,
  stainedGlassArch, roseBloom, tulipFlower, sunflowerBloom, fernCluster,
  spottedToadstool, buntingArch, ornateLantern, spokedWheel, coralFan,
  nautilusSpiral, seaAnemone, tileFloor, framedWindow, bookshelfUnit,
  quiltPatches, happyEyes, puffyCloud
} from './ornamentHelpers.js';

export const DETAILED_PAGES = [
  // ==================== UNICORNS (+4) ====================
  {
    id: 'unicorn-palace-garden',
    category: 'unicorns',
    title: 'Unicorn Palace Garden',
    difficulty: 'detailed',
    detailed: true,
    dataUrl: './pages/unicorn-palace-garden.png'
  },
  {
    id: 'unicorn-starlight-wings',
    category: 'unicorns',
    title: 'Starlight Pegasus Sky',
    difficulty: 'detailed',
    detailed: true,
    dataUrl: './pages/unicorn-starlight-wings.png'
  },
  {
    id: 'unicorn-royal-carriage',
    category: 'unicorns',
    title: 'Unicorn Royal Carriage',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${puffyCloud(205, 118, 0.85)}${puffyCloud(925, 108, 0.9)}
      <!-- Distant castle spires -->
      <rect x="655" y="258" width="215" height="218"/><polygon points="635,258 762,118 890,258"/>
      <rect x="598" y="218" width="58" height="258"/><polygon points="586,218 627,138 668,218"/>
      ${stainedGlassArch(762, 315, 76, 128, 5)}
      <!-- Winding cobblestone forest lane -->
      <path d="M14 636 Q380 578 720 634 T1186 608 L1186 826 L14 826 Z"/>
      ${brickCourses(14, 704, 1172, 122, 4, 12)}
      <!-- Harness shaft connecting royal coach to prancing unicorn -->
      <path d="M518 548 L825 512" fill="none" stroke-width="11"/>
      <!-- Ornate Pumpkin Royal Coach left -->
      <g transform="translate(318,448)">
        <path d="M-54 -226 L-64 -282 L-22 -246 L0 -296 L22 -246 L64 -282 L54 -226 Z"/>
        <path d="M-212 22 C-212 -208 212 -208 212 22 C212 182 -212 182 -212 22 Z"/>
        <path d="M-116 -172 C-162 -64 -162 96 -112 162" fill="none" stroke-width="5"/>
        <path d="M116 -172 C162 -64 162 96 112 162" fill="none" stroke-width="5"/>
        ${patternStrip(-182, 106, 364, 28, 'diamonds', 8)}
        <!-- Carriage arched window with tasseled curtains & waving princess -->
        <rect x="-86" y="-118" width="172" height="156" rx="52"/>
        <path d="M-86 -48 Q-44 -72 -26 -118" fill="none"/><path d="M86 -48 Q44 -72 26 -118" fill="none"/>
        <circle cx="0" cy="-58" r="42"/>
        <path d="M-22 -96 L0 -122 L22 -96 Z"/>
        ${happyEyes(0, -60, 15, 5.5, true)}
        <path d="M-14 -40 Q0 -26 14 -40" fill="none" stroke-width="4"/>
        <!-- Glowing carriage lanterns -->
        ${ornateLantern(-204, -44, -92)}${ornateLantern(204, -44, -92)}
      </g>
      <!-- Scrolled spoked carriage wheels -->
      ${spokedWheel(184, 646, 82, 10)}
      ${spokedWheel(456, 636, 98, 12)}
      <!-- Bespoke prancing unicorn wearing royal plume & jeweled harness -->
      <g transform="translate(888,488)">
        <path d="M-108 16 C-212 -14 -226 106 -136 122 C-166 86 -152 46 -102 48 Z"/>
        <path d="M-88 86 L-122 198 L-84 206 L-48 92 Z"/>
        <path d="M18 82 L68 188 L104 176 L58 70 Z"/>
        <ellipse cx="-14" cy="40" rx="122" ry="72"/>
        <path d="M-66 -18 L54 -18 L40 62 Q-6 84 -52 62 Z"/>
        ${patternStrip(-54, 4, 96, 26, 'hearts', 3)}
        <path d="M-42 88 L-28 202 L12 198 L0 84 Z"/>
        <path d="M74 68 L142 152 L176 132 L114 52 Z"/>
        <path d="M34 -6 L72 -136 L136 -112 L106 28 Z"/>
        <path d="M62 -142 C-16 -134 -28 -68 14 -44 C-18 -18 -4 28 38 18 Z"/>
        <path d="M102 -174 L162 -282 L144 -162 Z"/>
        <line x1="118" y1="-212" x2="148" y2="-202"/><line x1="134" y1="-246" x2="154" y2="-238"/>
        <ellipse cx="110" cy="-120" rx="68" ry="56"/>
        <ellipse cx="164" cy="-96" rx="44" ry="34"/>
        ${roseBloom(78, -172, 20)}${roseBloom(108, -182, 18)}
        <circle cx="114" cy="-122" r="11" fill="${INK}" stroke="none"/>
        <circle cx="119" cy="-127" r="4" fill="#FFFFFF" stroke="none"/>
        <path d="M148 -78 Q176 -58 198 -84" fill="none" stroke-width="5"/>
      </g>
      ${tulipFlower(68, 796, 112, -10)}${tulipFlower(1126, 796, 122, 8)}${fernCluster(642, 718, 120, false)}
    `)
  },
  {
    id: 'unicorn-fairy-treehouse',
    category: 'unicorns',
    title: 'Unicorn Fairy Treehouse',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${puffyCloud(205, 108, 0.85)}${puffyCloud(1020, 110, 0.88)}
      ${buntingArch(82, 268, 442, 232, 6, 42)}
      ${buntingArch(758, 224, 1118, 264, 6, 42)}
      <!-- Giant leafy canopy -->
      <path d="M148 398 C56 368 62 188 206 168 C228 58 432 30 526 106 C616 28 796 58 836 154 C976 162 1032 318 906 382 C846 436 226 436 148 398 Z"/>
      <!-- Thick oak trunk with bark lines & roots -->
      <path d="M352 368 L768 368 C768 515 808 608 874 688 L256 688 C322 608 352 515 352 368 Z"/>
      <path d="M418 395 Q404 510 356 648 M704 395 Q718 510 762 648 M468 422 Q462 496 446 570 M658 422 Q664 496 678 570" fill="none" stroke-width="4"/>
      <!-- Upper balcony & balustrade -->
      <rect x="308" y="344" width="504" height="32" rx="10"/>
      <rect x="328" y="294" width="464" height="16" rx="6"/>
      ${[376,436,496,556,616,676,736].map(x=>`<line x1="${x}" y1="310" x2="${x}" y2="344" stroke-width="5"/>`).join('')}
      <!-- Cozy wooden treehouse cabin with scalloped roof & leaded window -->
      <rect x="432" y="176" width="256" height="120" rx="14"/>
      <polygon points="400,182 560,72 720,182"/>
      ${scallopGrid(448, 146, 224, 34, 2, 7)}
      <circle cx="560" cy="236" r="38"/>
      <line x1="560" y1="198" x2="560" y2="274"/><line x1="522" y1="236" x2="598" y2="236"/>
      <!-- Hanging acorn lanterns -->
      ${ornateLantern(332, 434, 376)}${ornateLantern(788, 434, 376)}
      <!-- Arched stained-glass hobbit door with peeking unicorn! -->
      <circle cx="560" cy="568" r="96"/>
      <path d="M518 652 L532 544 L596 544 L610 652 Z"/>
      <path d="M542 544 L564 484 L578 544 Z"/>
      <ellipse cx="564" cy="564" rx="44" ry="38"/>
      ${happyEyes(564, 560, 14, 5, true)}
      <!-- Spiral bark steps & garden ground -->
      <path d="M14 676 Q320 632 600 672 T1186 650 L1186 826 L14 826 Z"/>
      <rect x="478" y="662" width="164" height="28" rx="8"/>
      <rect x="450" y="690" width="220" height="28" rx="8"/>
      <rect x="422" y="718" width="276" height="28" rx="8"/>
      <!-- Foreground toadstools, fern clusters, roses -->
      ${spottedToadstool(148, 765, 1.15)}${spottedToadstool(268, 782, 0.8)}
      ${spottedToadstool(965, 768, 1.1)}${spottedToadstool(1082, 782, 0.85)}
      ${fernCluster(76, 804, 165, false)}${fernCluster(1124, 804, 165, true)}
      ${roseBloom(388, 492, 20)}${roseBloom(732, 492, 20)}${tulipFlower(845, 788, 118, 10)}
    `)
  },

  // ==================== DOLLHOUSE KITTIES (+4) ====================
  {
    id: 'dollhouse-4room-interior',
    category: 'dollhouse',
    title: 'Grand 4-Room Dollhouse',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Scalloped cat-ear mansion roof -->
      <polygon points="122,172 168,38 308,140"/><polygon points="160,152 184,78 268,136"/>
      <polygon points="1078,172 1032,38 892,140"/><polygon points="1040,152 1016,78 932,136"/>
      <rect x="102" y="138" width="996" height="656" rx="26"/>
      ${patternStrip(102, 138, 996, 36, 'scallops', 18)}
      <!-- Cross dividers -->
      <rect x="102" y="458" width="996" height="24"/>
      <rect x="588" y="174" width="24" height="620"/>
      <!-- Room 1 (Top-Left): Quilted Bedroom -->
      ${framedWindow(150, 212, 128, 108, true)}
      <rect x="292" y="348" width="268" height="96" rx="12"/>
      ${quiltPatches(306, 360, 240, 72, 4, 2)}
      <rect x="282" y="302" width="32" height="142" rx="8"/>
      <ellipse cx="348" cy="338" rx="44" ry="20"/>
      <!-- Sleepy kitten in bed -->
      <polygon points="326,322 322,296 344,312"/><polygon points="370,322 374,296 352,312"/>
      <circle cx="348" cy="332" r="24"/>
      <!-- Room 2 (Top-Right): Music & Disco Attic -->
      <line x1="850" y1="174" x2="850" y2="226" stroke-width="5"/>
      <circle cx="850" cy="256" r="38"/>
      <line x1="812" y1="256" x2="888" y2="256"/><line x1="850" y1="218" x2="850" y2="294"/>
      ${buntingArch(630, 200, 1070, 200, 6, 32)}
      <!-- Upright piano + singing kitten -->
      <rect x="658" y="316" width="265" height="130" rx="10"/>
      <rect x="676" y="378" width="229" height="46" rx="4"/>
      ${[0,1,2,3,4,5,6,7].map(i=>`<line x1="${704+i*25}" y1="378" x2="${704+i*25}" y2="424"/>`).join('')}
      <rect x="955" y="376" width="92" height="72" rx="10"/>
      <!-- Room 3 (Bottom-Left): Tiled Baking Kitchen -->
      ${tileFloor(122, 706, 466, 88, 8, 2)}
      ${bookshelfUnit(142, 502, 136, 128, 2)}
      <rect x="165" y="624" width="380" height="82" rx="10"/>
      <rect x="195" y="644" width="128" height="48" rx="6"/>
      <path d="M405 624 L425 574 L485 574 L505 624 Z"/>
      <path d="M398 574 C394 536 436 524 455 540 C474 524 516 536 512 574 Z"/>
      <!-- Baker kitten with chef hat -->
      <circle cx="348" cy="568" r="32"/><polygon points="326,544 322,516 344,534"/><polygon points="370,544 374,516 352,534"/>
      <rect x="328" y="510" width="40" height="22" rx="6"/>
      ${happyEyes(348, 568, 11, 3.8, false)}
      <!-- Room 4 (Bottom-Right): Art Studio & Easel -->
      ${framedWindow(924, 508, 132, 108, true)}
      <line x1="686" y1="766" x2="736" y2="518" stroke-width="8"/><line x1="846" y1="766" x2="796" y2="518" stroke-width="8"/>
      <rect x="668" y="534" width="196" height="152" rx="10"/>
      ${roseBloom(766, 610, 38)}
      <ellipse cx="952" cy="712" rx="88" ry="38"/>
      <circle cx="918" cy="698" r="10"/><circle cx="952" cy="690" r="10"/><circle cx="988" cy="702" r="10"/>
      ${tileFloor(612, 742, 466, 52, 8, 1)}
    `)
  },
  {
    id: 'dollhouse-bakery-shop',
    category: 'dollhouse',
    title: 'French Kitty Patisserie',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${puffyCloud(142, 92, 0.72)}${puffyCloud(1058, 96, 0.75)}
      <rect x="78" y="148" width="1044" height="642" rx="22"/>
      <!-- Scalloped French patisserie striped awning -->
      <path d="M52 172 L1148 172 L1116 286 Q1054 324 992 286 Q930 324 868 286 Q806 324 744 286 Q682 324 620 286 Q558 324 496 286 Q434 324 372 286 Q310 324 248 286 Q186 324 124 286 Q82 314 52 286 Z"/>
      ${[1,2,3,4,5,6,7,8].map(i=>`<line x1="${52+i*122}" y1="172" x2="${52+i*122}" y2="296" stroke-width="5"/>`).join('')}
      <!-- Ornate rooftop bakery emblem -->
      <ellipse cx="600" cy="118" rx="198" ry="52"/>
      ${mandalaRing(600, 118, 22, 44, 10, false)}
      <!-- Curved glass pastry display case -->
      <rect x="136" y="340" width="628" height="328" rx="22"/>
      <line x1="136" y1="498" x2="764" y2="498" stroke-width="8"/>
      <!-- Top shelf: croissants, layer cake, eclairs -->
      <path d="M188 468 Q228 416 268 468 Q228 452 188 468 Z"/>
      <path d="M294 468 Q334 416 374 468 Q334 452 294 468 Z"/>
      <rect x="424" y="424" width="146" height="74" rx="10"/><rect x="454" y="376" width="86" height="48" rx="8"/>
      ${patternStrip(424, 452, 146, 20, 'scallops', 5)}
      <circle cx="497" cy="362" r="14"/>
      <circle cx="662" cy="438" r="44"/><circle cx="662" cy="438" r="16"/>
      <!-- Bottom shelf: donut wall & fruit tarts -->
      ${[208,318,428,538,648].map((x,i)=>`<circle cx="${x}" cy="586" r="42"/><circle cx="${x}" cy="586" r="14"/>${i%2===0?`<circle cx="${x-24}" cy="566" r="5"/><circle cx="${x+22}" cy="602" r="5"/>`:''}`).join('')}
      <!-- Checkered patio floor & brickwork below display -->
      ${brickCourses(136, 668, 628, 122, 3, 8)}
      <!-- Shop doorway with waving aproned baker kitten -->
      <rect x="814" y="340" width="248" height="450" rx="22"/>
      <rect x="844" y="372" width="188" height="248" rx="14"/>
      <polygon points="884,480 874,424 922,456"/><polygon points="992,480 1002,424 954,456"/>
      <ellipse cx="938" cy="508" rx="68" ry="54"/>
      <path d="M892 436 C878 386 926 376 938 402 C950 376 998 386 984 436 Z"/>
      ${happyEyes(938, 504, 24, 8, true)}
      <path d="M876 558 L1000 558 L1000 620 L876 620 Z"/>
      <circle cx="844" cy="686" r="12" fill="${INK}" stroke="none"/>
      ${roseBloom(192, 742, 22)}${roseBloom(448, 742, 22)}${roseBloom(708, 742, 22)}
    `)
  },
  {
    id: 'dollhouse-coral-salon',
    category: 'dollhouse',
    title: 'Nautilus Coral Spa Salon',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${ornateLantern(215, 250, 14)}${ornateLantern(985, 250, 14)}
      <!-- Mosaic tile underwater spa floor -->
      ${tileFloor(14, 652, 1172, 174, 12, 3)}
      ${coralFan(92, 668, 1.25, false)}${coralFan(1108, 668, 1.25, true)}
      <!-- Giant spiral nautilus arch mirror left -->
      ${nautilusSpiral(352, 356, 176)}
      <ellipse cx="352" cy="356" rx="108" ry="96"/>
      <!-- Vanity table + potion bottles -->
      <rect x="152" y="514" width="410" height="40" rx="16"/>
      <rect x="184" y="554" width="32" height="162" rx="10"/><rect x="498" y="554" width="32" height="162" rx="10"/>
      <rect x="208" y="454" width="44" height="60" rx="12"/><circle cx="230" cy="442" r="12"/>
      <path d="M294 514 L294 468 C272 444 344 444 322 468 L322 514 Z"/>
      <circle cx="448" cy="472" r="28"/>
      <!-- Scalloped shell salon chair & mermaid kitty right -->
      <path d="M674 596 C628 352 762 232 868 232 C974 232 1108 352 1062 596 Z"/>
      ${[0,1,2,3,4,5].map(i=>`<line x1="868" y1="596" x2="${704+i*66}" y2="${308+Math.abs(i-2.5)*16}"/>`).join('')}
      <ellipse cx="868" cy="596" rx="154" ry="38"/>
      <path d="M776 628 L960 628 L934 748 L802 748 Z"/>
      <!-- Mermaid Kitty relaxing in salon chair -->
      <path d="M876 558 C986 566 1044 640 1012 696 C1054 704 1062 752 1004 766 C974 742 962 718 960 692 C898 692 838 656 808 606 Z"/>
      <ellipse cx="848" cy="534" rx="76" ry="52"/>
      <polygon points="782,390 770,318 828,360"/><polygon points="914,390 926,318 868,360"/>
      <ellipse cx="848" cy="422" rx="84" ry="68"/>
      <path d="M808 356 Q848 296 888 356 Z"/>
      ${happyEyes(848, 420, 28, 9, true)}
      <path d="M824 450 Q848 470 872 450" fill="none" stroke-width="5"/>
      ${seaAnemone(636, 756, 52)}${nautilusSpiral(1018, 768, 38)}
    `)
  },
  {
    id: 'dollhouse-greenhouse',
    category: 'dollhouse',
    title: 'Victorian Botanical Conservatory',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <circle cx="1048" cy="108" r="46"/>
      <!-- Ornate arched ironwork glass conservatory -->
      <path d="M98 712 L98 340 C98 88 1102 88 1102 340 L1102 712 Z"/>
      ${[260,425,600,775,940].map(x=>`<line x1="${x}" y1="${x===600?110:155}" x2="${x}" y2="712" stroke-width="4.5"/>`).join('')}
      <path d="M98 340 Q600 295 1102 340" fill="none" stroke-width="5"/>
      <line x1="98" y1="518" x2="1102" y2="518" stroke-width="5"/>
      ${mandalaRing(600, 212, 22, 54, 12, false)}
      <!-- Hanging fern baskets -->
      <line x1="342" y1="162" x2="342" y2="262" stroke-width="4.5"/>
      <path d="M282 262 L402 262 Q342 332 282 262 Z"/>
      ${roseBloom(312, 246, 18)}${roseBloom(372, 246, 18)}
      <line x1="858" y1="162" x2="858" y2="262" stroke-width="4.5"/>
      <path d="M798 262 L918 262 Q858 332 798 262 Z"/>
      ${roseBloom(828, 246, 18)}${roseBloom(888, 246, 18)}
      <!-- Brick garden floor & stepping stones -->
      ${brickCourses(14, 704, 1172, 122, 3, 12)}
      <!-- Flanking potted botanical benches -->
      ${tulipFlower(195, 682, 168, -8)}${sunflowerBloom(318, 492, 42, 692)}
      ${tulipFlower(1005, 682, 168, 8)}${sunflowerBloom(882, 492, 42, 692)}
      ${fernCluster(118, 795, 168, false)}${fernCluster(1082, 795, 168, true)}
      <!-- Gardening kitten in center wearing sunhat holding terracotta pot -->
      <g transform="translate(600,520)">
        <path d="M-76 42 L76 42 L106 196 L-106 196 Z"/>
        ${patternStrip(-86, 128, 172, 28, 'hearts', 5)}
        <polygon points="-76,-78 -86,-156 -14,-112"/><polygon points="76,-78 86,-156 14,-112"/>
        <ellipse cx="0" cy="-26" rx="92" ry="74"/>
        <ellipse cx="0" cy="-102" rx="112" ry="24"/>
        ${roseBloom(0, -118, 20)}
        ${happyEyes(0, -28, 30, 10, true)}
        <path d="M-20 8 Q0 28 20 8" fill="none" stroke-width="5"/>
        <!-- Potted rose held in arms -->
        <path d="M-36 78 L36 78 L26 124 L-26 124 Z"/>
        ${roseBloom(0, 62, 18)}
      </g>
    `)
  },

  // ==================== OCEAN EXPLORERS (+4) ====================
  {
    id: 'ocean-pirate-shipwreck',
    category: 'ocean',
    title: 'Sunken Galleon & Treasure',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <path d="M14 708 Q280 656 600 702 T1186 682 L1186 826 L14 826 Z"/>
      ${coralFan(88, 725, 1.3, false)}${coralFan(1112, 725, 1.3, true)}
      <!-- Tilted sunken wooden pirate galleon with crow's nest & planks -->
      <g transform="rotate(-5 555 468)">
        <rect x="442" y="108" width="24" height="398" rx="6"/>
        <rect x="412" y="114" width="84" height="24" rx="6"/>
        <rect x="700" y="196" width="22" height="310" rx="6"/>
        <!-- Billowing paneled sails -->
        <path d="M332 178 Q452 210 572 178 Q544 312 578 392 Q452 422 336 392 Q368 298 332 178 Z"/>
        ${mandalaRing(452, 286, 22, 54, 8, false)}
        <path d="M622 246 Q720 268 808 246 Q788 346 812 406 Q720 428 628 406 Z"/>
        <!-- Wooden plank hull & gun ports -->
        <path d="M196 468 L908 452 C874 624 762 692 552 692 C342 692 232 624 196 468 Z"/>
        <path d="M214 522 Q552 544 892 512 M242 578 Q552 598 864 568" fill="none" stroke-width="4.5"/>
        ${[332,456,580,704].map(x=>`<circle cx="${x}" cy="586" r="28"/><circle cx="${x}" cy="586" r="14"/>`).join('')}
      </g>
      <!-- Iron anchor foreground left -->
      <path d="M172 562 L172 728 M132 598 L212 598 M104 686 Q172 778 240 686" fill="none" stroke-width="14"/>
      <circle cx="172" cy="542" r="18"/>
      <!-- Overflowing treasure chest of coins & goblets right -->
      <g transform="translate(918,680)">
        <rect x="-112" y="-28" width="224" height="114" rx="16"/>
        <path d="M-112 -28 C-118 -106 118 -106 112 -28 Z"/>
        ${patternStrip(-98, 22, 196, 26, 'diamonds', 6)}
        <rect x="-22" y="-12" width="44" height="46" rx="8"/>
        ${[-64,-34,-4,28,58].map((x,i)=>`<circle cx="${x}" cy="${-32-(i%2)*8}" r="15"/>`).join('')}
        <polygon points="0,-78 20,-54 0,-32 -20,-54"/>
      </g>
      ${nautilusSpiral(518, 768, 46)}${seaAnemone(686, 774, 52)}
    `)
  },
  {
    id: 'ocean-command-deck',
    category: 'ocean',
    title: 'Submarine Command Bridge',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Panoramic arched observation bridge showing whale & reef -->
      <path d="M72 478 C72 86 1128 86 1128 478 Z"/>
      <path d="M114 478 C114 134 1086 134 1086 478 Z"/>
      <line x1="600" y1="134" x2="600" y2="478" stroke-width="5"/>
      <path d="M358 178 Q386 332 372 478 M842 178 Q814 332 828 478" fill="none" stroke-width="5"/>
      <!-- Giant blue whale gliding outside -->
      <path d="M746 322 C822 214 988 214 1052 308 C992 384 824 388 746 322 Z"/>
      <polygon points="752,318 696,282 712,322 692,356 754,334"/>
      <circle cx="998" cy="306" r="7" fill="${INK}" stroke="none"/>
      ${coralFan(210, 478, 0.85, false)}${coralFan(1018, 478, 0.72, true)}
      <!-- Crew heads peeking over panoramic console -->
      <g transform="translate(322,424)">
        <circle cx="-46" cy="-46" r="22"/><circle cx="46" cy="-46" r="22"/>
        <circle cx="0" cy="0" r="56"/><path d="M-56 -24 Q0 -88 56 -24 Z"/>
        ${happyEyes(0, -4, 20, 7, false)}
      </g>
      <g transform="translate(600,428)">
        <polygon points="-46,-28 -54,-78 -12,-48"/><polygon points="46,-28 54,-78 12,-48"/>
        <ellipse cx="0" cy="0" rx="54" ry="44"/>
        ${happyEyes(0, -4, 18, 6.5, false)}
      </g>
      <g transform="translate(878,426)">
        <circle cx="0" cy="0" r="52"/><path d="M-50 -20 Q0 -76 50 -20 Z"/>
        ${happyEyes(0, -4, 18, 6.5, false)}
        <polygon points="-18,12 18,12 0,34"/>
      </g>
      <!-- High-tech instrument bridge dashboard -->
      <rect x="44" y="478" width="1112" height="316" rx="18"/>
      <rect x="92" y="514" width="268" height="162" rx="16"/>
      <polyline points="118,620 172,562 224,638 286,548 336,606" fill="none" stroke-width="6"/>
      <rect x="840" y="514" width="268" height="162" rx="16"/>
      <circle cx="974" cy="595" r="58"/>
      ${mandalaRing(974, 595, 22, 54, 8, false)}
      ${spokedWheel(600, 628, 122, 10)}
      ${[128,196,264,332,868,936,1004,1072].map(x=>`<circle cx="${x}" cy="732" r="24"/><circle cx="${x}" cy="732" r="10"/>`).join('')}
    `)
  },
  {
    id: 'ocean-bioluminescent-reef',
    category: 'ocean',
    title: 'Deep Sea Coral Kingdom',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <path d="M14 676 Q280 612 600 670 T1186 644 L1186 826 L14 826 Z"/>
      <!-- Arched kelp & coral pillars framing reef -->
      ${coralFan(108, 678, 1.45, false)}${coralFan(1092, 678, 1.45, true)}
      ${seaAnemone(242, 742, 58)}${seaAnemone(958, 742, 58)}
      <!-- Giant scalloped pearl oyster centerpiece -->
      <path d="M428 666 C392 442 808 442 772 666 Z"/>
      ${[0,1,2,3,4,5,6].map(i=>`<line x1="600" y1="666" x2="${468+i*44}" y2="${508+Math.abs(i-3)*14}" stroke-width="4.5"/>`).join('')}
      <ellipse cx="600" cy="672" rx="188" ry="52"/>
      <circle cx="600" cy="624" r="58"/>
      <!-- Ornate lionfish & seahorses -->
      <g transform="translate(278,368)">
        <path d="M0 -88 C58 -88 70 -10 20 14 C56 54 52 118 0 122 C-34 122 -42 84 -16 74 C2 70 8 92 -4 98 C28 100 22 48 -8 24 C-38 -2 -34 -54 0 -64 L-40 -52 L-40 -74 Z"/>
        <circle cx="14" cy="-54" r="6" fill="${INK}" stroke="none"/>
      </g>
      <g transform="translate(922,356) scale(-1,1)">
        <path d="M0 -88 C58 -88 70 -10 20 14 C56 54 52 118 0 122 C-34 122 -42 84 -16 74 C2 70 8 92 -4 98 C28 100 22 48 -8 24 C-38 -2 -34 -54 0 -64 L-40 -52 L-40 -74 Z"/>
        <circle cx="14" cy="-54" r="6" fill="${INK}" stroke="none"/>
      </g>
      <!-- Mandala jellyfish top-center -->
      <g transform="translate(600,224)">
        <path d="M-112 24 C-112 -106 112 -106 112 24 Z"/>
        ${mandalaRing(0, -18, 18, 46, 10, false)}
        ${[-74,-36,0,36,74].map(dx=>`<path d="M${dx} 24 Q${dx-18} 88 ${dx+8} 148 Q${dx+22} 188 ${dx-6} 218" fill="none" stroke-width="5.5"/>`).join('')}
      </g>
      ${nautilusSpiral(392, 768, 48)}${nautilusSpiral(808, 768, 48)}
    `)
  },
  {
    id: 'ocean-arctic-rescue',
    category: 'ocean',
    title: 'Arctic Aurora Expedition',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Swirling aurora ribbons & faceted icebergs -->
      <path d="M14 134 Q285 48 560 142 T1186 106" fill="none" stroke-width="20"/>
      <path d="M14 134 Q285 48 560 142 T1186 106" fill="none" stroke="#FFFFFF" stroke-width="10"/>
      <path d="M14 198 Q325 112 640 198 T1186 156" fill="none" stroke-width="14"/>
      <path d="M14 198 Q325 112 640 198 T1186 156" fill="none" stroke="#FFFFFF" stroke-width="6"/>
      <polygon points="14,548 156,246 302,386 436,222 572,548"/>
      <line x1="156" y1="246" x2="188" y2="548"/><line x1="436" y1="222" x2="394" y2="548"/>
      <polygon points="738,548 886,258 1024,376 1138,288 1186,548"/>
      <!-- Snowy bricked igloo station left -->
      <path d="M138 564 A174 162 0 0 1 486 564 Z"/>
      ${brickCourses(168, 456, 286, 108, 3, 6)}
      <path d="M254 564 L254 494 A58 58 0 0 1 370 494 L370 564 Z"/>
      <!-- Icebreaker rescue vessel right -->
      <path d="M686 602 L1132 602 L1076 704 L742 704 Z"/>
      <rect x="786" y="498" width="218" height="104" rx="10"/>
      <rect x="838" y="428" width="96" height="70" rx="8"/>
      <rect x="872" y="366" width="28" height="62"/>
      ${[816,866,916,966].map(x=>`<circle cx="${x}" cy="548" r="18"/>`).join('')}
      <!-- Ice shelf & baby seal foreground -->
      <path d="M14 552 Q300 598 586 552 L586 692 Q300 732 14 682 Z"/>
      <ellipse cx="322" cy="766" rx="154" ry="38"/>
      <ellipse cx="322" cy="722" rx="80" ry="40"/><circle cx="388" cy="694" r="34"/>
      ${happyEyes(392, 690, 12, 5, false)}
      <!-- Two penguins sliding down ramp -->
      ${[[122,608],[496,598]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="34" ry="46"/><circle cx="0" cy="-54" r="28"/>${happyEyes(0,-56,9,4,false)}<polygon points="-10,-42 10,-42 0,-28"/></g>`).join('')}
    `)
  },

  // ==================== CUTE ANIMALS (+4) ====================
  {
    id: 'animal-woodland-picnic',
    category: 'animals',
    title: 'Woodland Critters Picnic',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${buntingArch(135, 232, 1065, 224, 10, 44)}
      ${ornateLantern(296, 304, 242)}${ornateLantern(904, 304, 242)}
      <!-- Giant hollow oak tree canopy behind picnic -->
      <rect x="504" y="256" width="192" height="332" rx="22"/>
      <path d="M118 286 C32 246 66 72 256 76 C332 12 568 10 644 74 C766 10 996 42 1028 148 C1154 166 1142 326 972 326 L216 326 Z"/>
      <path d="M14 576 Q360 528 600 572 T1186 548 L1186 826 L14 826 Z"/>
      <!-- Checkered quilt picnic blanket -->
      <polygon points="212,796 364,578 836,578 988,796"/>
      ${quiltPatches(364, 594, 472, 178, 6, 3)}
      <!-- Berry pie, teapot, basket & jam jars -->
      <rect x="498" y="618" width="204" height="106" rx="14"/>
      <path d="M532 618 C532 512 668 512 668 618" fill="none" stroke-width="10"/>
      <ellipse cx="600" cy="756" rx="76" ry="26"/>
      <!-- Fox right & Bunny left + Hedgehog foreground -->
      <g transform="translate(966,536)">
        <polygon points="-64,-58 -76,-142 -10,-92"/><polygon points="64,-58 76,-142 10,-92"/>
        <ellipse cx="0" cy="-12" rx="72" ry="56"/>${happyEyes(0, -18, 24, 7.5, false)}
        <ellipse cx="0" cy="108" rx="68" ry="74"/>
        <path d="M64 118 C148 96 164 4 118 -14 C86 24 64 76 64 118 Z"/>
      </g>
      <g transform="translate(228,534)">
        <ellipse cx="-26" cy="-120" rx="22" ry="74" transform="rotate(-12 -26 -120)"/>
        <ellipse cx="26" cy="-120" rx="22" ry="74" transform="rotate(12 26 -120)"/>
        <circle cx="0" cy="-22" r="58"/>${happyEyes(0, -24, 20, 7.5, true)}
        <ellipse cx="0" cy="104" rx="66" ry="72"/>
      </g>
      ${fernCluster(76, 804, 172, false)}${fernCluster(1124, 804, 172, true)}
      ${spottedToadstool(152, 762, 0.95)}${spottedToadstool(1058, 766, 0.9)}
    `)
  },
  {
    id: 'animal-mandala-butterfly',
    category: 'animals',
    title: 'Mandala Butterfly Filigree',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Botanical rose-corner mandala frame -->
      ${roseBloom(112, 114, 48)}${roseBloom(1088, 114, 48)}
      ${roseBloom(112, 726, 48)}${roseBloom(1088, 726, 48)}
      ${fernCluster(64, 412, 176, false)}${fernCluster(1136, 412, 176, true)}
      <!-- Symmetrical intricate mandala butterfly centerpiece! -->
      <path d="M578 320 C394 76 82 152 174 390 C244 524 472 470 578 408 Z"/>
      <path d="M622 320 C806 76 1118 152 1026 390 C956 524 728 470 622 408 Z"/>
      <path d="M578 416 C386 456 228 584 352 678 C478 756 566 592 586 482 Z"/>
      <path d="M622 416 C814 456 972 584 848 678 C722 756 634 592 614 482 Z"/>
      <!-- Concentric mandala filigree rings inside both upper wings -->
      ${mandalaRing(364, 286, 44, 108, 12, true)}
      ${mandalaRing(836, 286, 44, 108, 12, true)}
      <!-- Ornate lower-wing mandala rosettes -->
      ${mandalaRing(428, 566, 28, 78, 10, true)}
      ${mandalaRing(772, 566, 28, 78, 10, true)}
      <!-- Center body & antennae -->
      <path d="M582 246 Q522 128 448 142" fill="none" stroke-width="7"/><circle cx="442" cy="142" r="14"/>
      <path d="M618 246 Q678 128 752 142" fill="none" stroke-width="7"/><circle cx="758" cy="142" r="14"/>
      <rect x="572" y="302" width="56" height="278" rx="28"/>
      ${patternStrip(574, 344, 52, 198, 'diamonds', 5)}
      <circle cx="600" cy="266" r="46"/>
      ${happyEyes(600, 260, 17, 7, false)}
    `)
  },
  {
    id: 'animal-cozy-barnyard',
    category: 'animals',
    title: 'Country Barn & Orchard',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${puffyCloud(472, 92, 0.85)}${puffyCloud(1022, 110, 0.9)}
      <!-- Tall lattice windmill right -->
      <polygon points="942,566 984,234 1038,234 1080,566"/>
      <line x1="958" y1="432" x2="1064" y2="432"/><line x1="972" y1="330" x2="1050" y2="330"/>
      ${spokedWheel(1011, 232, 96, 12)}
      <!-- Classic gambrel barn with brick silo -->
      <path d="M172 568 L172 364 L248 236 L422 172 L596 236 L672 364 L672 568 Z"/>
      ${scallopGrid(246, 240, 352, 74, 2, 8)}
      <rect x="372" y="252" width="100" height="86" rx="8"/>
      <line x1="372" y1="252" x2="472" y2="338"/><line x1="472" y1="252" x2="372" y2="338"/>
      <rect x="308" y="402" width="228" height="166" rx="6"/>
      <line x1="422" y1="402" x2="422" y2="568"/>
      <line x1="308" y1="402" x2="422" y2="568"/><line x1="422" y1="402" x2="308" y2="568"/>
      <line x1="422" y1="402" x2="536" y2="568"/><line x1="536" y1="402" x2="422" y2="568"/>
      <rect x="672" y="258" width="152" height="310"/>
      ${brickCourses(672, 258, 152, 310, 8, 4)}
      <path d="M672 258 A76 68 0 0 1 824 258 Z"/>
      <!-- Rolling meadow, tractor, sheep & duck pond -->
      <path d="M14 556 Q360 512 680 562 T1186 538 L1186 826 L14 826 Z"/>
      <ellipse cx="966" cy="726" rx="168" ry="64"/>
      <ellipse cx="952" cy="706" rx="44" ry="26"/><circle cx="984" cy="672" r="22"/>
      <!-- Vintage tractor center -->
      <rect x="492" y="650" width="148" height="66" rx="12"/><rect x="492" y="592" width="76" height="62" rx="10"/>
      <rect x="614" y="608" width="18" height="44" rx="5"/>
      ${spokedWheel(524, 728, 44, 6)}${spokedWheel(632, 742, 28, 5)}
      <!-- Fluffy sheep left -->
      <circle cx="242" cy="666" r="46"/><circle cx="282" cy="644" r="42"/><circle cx="322" cy="672" r="42"/>
      <circle cx="348" cy="676" r="34"/>${happyEyes(348, 672, 11, 4.5, false)}
      <rect x="234" y="712" width="20" height="44" rx="6"/><rect x="294" y="712" width="20" height="44" rx="6"/>
      ${sunflowerBloom(96, 628, 44, 804)}${tulipFlower(1124, 792, 108, 10)}
    `)
  },
  {
    id: 'animal-jungle-treehouse',
    category: 'animals',
    title: 'Rainforest Canopy Treehouse',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Tropical waterfall left -->
      <path d="M72 114 L268 114 L306 672 L42 672 Z"/>
      <line x1="138" y1="146" x2="128" y2="612"/><line x1="204" y1="146" x2="218" y2="612"/>
      <ellipse cx="174" cy="668" rx="154" ry="42"/>
      <!-- Hanging vine with hibiscus blooms -->
      <path d="M14 84 Q320 186 600 102 Q880 186 1186 92" fill="none" stroke-width="6"/>
      ${roseBloom(342, 134, 22)}${roseBloom(600, 104, 24)}${roseBloom(856, 134, 22)}
      <!-- Palm trunk & fronds right -->
      <path d="M1046 720 C1020 515 1036 334 1058 214 L1098 224 C1082 356 1072 520 1106 720 Z"/>
      <path d="M1072 214 C968 112 886 160 878 206 C950 184 1018 206 1072 224 Z"/>
      <path d="M1072 214 C990 66 1078 40 1128 88 C1086 130 1076 170 1072 214 Z"/>
      <path d="M1072 214 C1136 148 1178 186 1178 248 C1136 216 1106 216 1072 224 Z"/>
      <!-- Multi-level canopy treehouse -->
      <rect x="642" y="344" width="242" height="196" rx="16"/>
      <polygon points="596,356 763,210 930,356"/>
      ${scallopGrid(656, 294, 214, 52, 2, 6)}
      <circle cx="763" cy="436" r="44"/>
      <rect x="618" y="538" width="290" height="34" rx="8"/>
      <!-- Rope ladder -->
      <line x1="716" y1="572" x2="716" y2="714" stroke-width="6"/><line x1="810" y1="572" x2="810" y2="714" stroke-width="6"/>
      <line x1="716" y1="606" x2="810" y2="606"/><line x1="716" y1="646" x2="810" y2="646"/><line x1="716" y1="686" x2="810" y2="686"/>
      <path d="M14 696 Q360 650 720 696 T1186 676 L1186 826 L14 826 Z"/>
      <!-- Baby tiger & toucan + panda peeking inside treehouse -->
      <g transform="translate(424,598)">
        <rect x="-86" y="48" width="48" height="106" rx="18"/><rect x="38" y="48" width="48" height="106" rx="18"/>
        <ellipse cx="0" cy="8" rx="108" ry="86"/>
        <path d="M-42 -42 L-34 -12 M0 -54 L6 -22 M42 -42 L34 -12" stroke-width="5"/>
        <circle cx="-72" cy="-168" r="30"/><circle cx="72" cy="-168" r="30"/>
        <circle cx="0" cy="-102" r="88"/>
        ${happyEyes(0, -108, 30, 10, true)}
        <path d="M-20 -72 Q0 -54 20 -72" fill="none" stroke-width="5"/>
      </g>
      <circle cx="728" cy="402" r="18"/><circle cx="798" cy="402" r="18"/><circle cx="763" cy="436" r="36"/>
      ${happyEyes(763, 434, 13, 5, false)}
      ${fernCluster(104, 804, 178, false)}${fernCluster(956, 804, 168, true)}${roseBloom(1082, 742, 26)}
    `)
  },

  // ==================== PRINCESS & TREATS (+4) ====================
  {
    id: 'treat-princess-ballroom',
    category: 'princess-treats',
    title: 'Princess Ballroom Palace',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Grand stained-glass rose window behind princess -->
      ${stainedGlassArch(600, 92, 512, 470, 9)}
      ${mandalaRing(600, 290, 56, 138, 16, true)}
      <!-- Draped velvet curtains & crystal chandelier -->
      <path d="M14 14 L318 14 C298 192 224 278 14 334 Z"/><path d="M14 334 C150 394 162 554 14 614 Z"/>
      <path d="M1186 14 L882 14 C902 192 976 278 1186 334 Z"/><path d="M1186 334 C1050 394 1038 554 1186 614 Z"/>
      <line x1="600" y1="14" x2="600" y2="76" stroke-width="5"/>
      <path d="M468 104 Q600 156 732 104" fill="none" stroke-width="7"/>
      <ellipse cx="468" cy="90" rx="12" ry="18"/><ellipse cx="600" cy="116" rx="12" ry="18"/><ellipse cx="732" cy="90" rx="12" ry="18"/>
      <!-- Patterned marble ballroom floor -->
      ${tileFloor(14, 622, 1172, 204, 12, 3)}
      <!-- Princess in richly tiered scalloped diamond ballgown -->
      <path d="M510 420 L690 420 L878 766 Q600 818 322 766 Z"/>
      ${patternStrip(446, 520, 308, 34, 'hearts', 7)}
      ${patternStrip(392, 628, 416, 38, 'diamonds', 9)}
      ${patternStrip(342, 732, 516, 36, 'scallops', 10)}
      <circle cx="486" cy="426" r="38"/><circle cx="714" cy="426" r="38"/>
      <path d="M462 442 L368 390" fill="none" stroke-width="24"/><path d="M462 442 L368 390" stroke="#FFFFFF" stroke-width="13"/>
      <path d="M738 442 L842 384" fill="none" stroke-width="24"/><path d="M738 442 L842 384" stroke="#FFFFFF" stroke-width="13"/>
      <line x1="846" y1="380" x2="922" y2="270" stroke-width="6"/>
      <polygon points="938,214 950,246 982,250 958,270 964,302 938,286 912,302 918,270 894,250 926,246"/>
      <path d="M465 365 C430 224 504 144 600 144 C696 144 770 224 735 365 C756 416 710 446 600 446 C490 446 444 416 465 365 Z"/>
      <circle cx="600" cy="300" r="106"/><path d="M494 276 Q554 214 600 248 Q646 214 706 276 Z"/>
      <path d="M538 196 L526 128 L572 168 L600 108 L628 168 L674 128 L662 196 Z"/>
      ${happyEyes(600, 302, 38, 12, true)}
      <path d="M572 348 Q600 374 628 348" fill="none" stroke-width="5"/>
    `)
  },
  {
    id: 'treat-mermaid-palace',
    category: 'princess-treats',
    title: 'Mermaid Queen Shell Palace',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <path d="M14 676 Q300 622 600 672 T1186 650 L1186 826 L14 826 Z"/>
      ${coralFan(88, 686, 1.35, false)}${coralFan(1112, 686, 1.35, true)}
      <!-- Spiraled conch & shell castle right -->
      <rect x="646" y="340" width="376" height="336" rx="22"/>
      ${tileFloor(646, 560, 376, 116, 8, 2)}
      <path d="M758 350 C758 218 834 92 834 92 C834 92 910 218 910 350 Z"/>
      <path d="M776 286 Q834 306 892 286 M796 226 Q834 244 872 226" fill="none"/>
      <path d="M622 350 C606 232 674 182 716 234 C742 268 738 350 738 350 Z"/>
      <path d="M930 350 C930 268 926 234 952 234 C994 182 1062 232 1046 350 Z"/>
      <!-- Pearl archway -->
      <path d="M766 676 L766 544 A68 68 0 0 1 902 544 L902 676 Z"/>
      ${[0,1,2,3,4,5,6].map(i=>{const a=Math.PI+i*Math.PI/6;return `<circle cx="${(834+Math.cos(a)*78).toFixed(1)}" cy="${(544+Math.sin(a)*78).toFixed(1)}" r="10"/>`;}).join('')}
      ${nautilusSpiral(706, 434, 34)}${nautilusSpiral(962, 434, 34)}
      <!-- Mermaid Queen sitting on coral ledge left -->
      <path d="M118 788 C128 606 382 564 494 626 C576 662 586 736 586 788 Z"/>
      <path d="M352 546 C474 556 566 626 636 620 C672 570 728 560 742 596 C750 634 700 656 656 656 C696 682 722 730 688 748 C656 766 622 716 616 676 C488 688 368 646 312 596 Z"/>
      <path d="M442 572 Q456 608 422 626 M514 596 Q528 632 494 646" fill="none"/>
      <path d="M272 436 L362 436 L380 556 L256 556 Z"/>
      <path d="M182 436 C152 254 264 184 318 184 C412 184 472 264 436 404 C462 462 390 472 318 448 C238 468 172 458 182 436 Z"/>
      <circle cx="318" cy="336" r="96"/>
      <path d="M272 246 L282 198 L318 224 L354 198 L364 246 Z"/>
      ${happyEyes(318, 338, 34, 11, true)}
      <path d="M294 378 Q318 400 342 378" fill="none" stroke-width="5"/>
      ${seaAnemone(206, 764, 48)}${nautilusSpiral(998, 768, 42)}
    `)
  },
  {
    id: 'treat-candy-castle',
    category: 'princess-treats',
    title: 'Gingerbread Candy Kingdom',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${puffyCloud(146, 102, 0.82)}${puffyCloud(1054, 102, 0.85)}
      <!-- Gingerbread palace walls with wafer brick courses & icing drips -->
      <rect x="326" y="344" width="548" height="322" rx="18"/>
      ${brickCourses(326, 404, 548, 262, 6, 9)}
      <path d="M308 344 L892 344 L892 396 Q842 434 792 396 Q742 434 692 396 Q642 434 592 396 Q542 434 492 396 Q442 434 392 396 Q342 434 308 396 Z"/>
      <!-- Waffle-cone side turrets -->
      <rect x="234" y="252" width="118" height="414" rx="14"/>
      <polygon points="214,252 293,86 372,252"/>
      ${patternStrip(234, 256, 118, 28, 'diamonds', 4)}
      <rect x="848" y="252" width="118" height="414" rx="14"/>
      <polygon points="828,252 907,86 986,252"/>
      ${patternStrip(848, 256, 118, 28, 'diamonds', 4)}
      <!-- Center swirl tower -->
      <rect x="518" y="192" width="164" height="152" rx="14"/>
      <polygon points="492,192 600,62 708,192"/>
      <circle cx="600" cy="56" r="24"/>
      <!-- Peppermint-wheel windows -->
      ${mandalaRing(434, 492, 16, 44, 8, false)}
      ${mandalaRing(766, 492, 16, 44, 8, false)}
      <!-- Heart cookie door -->
      <path d="M524 666 L524 544 A76 76 0 0 1 676 544 L676 666 Z"/>
      <!-- Lollipop trees flanking sides -->
      <rect x="110" y="454" width="24" height="212" rx="8"/><circle cx="122" cy="408" r="74"/>
      <path d="M122 408 A16 16 0 0 1 138 408 A34 34 0 0 1 88 408 A52 52 0 0 1 172 408" fill="none" stroke-width="6"/>
      <rect x="1066" y="454" width="24" height="212" rx="8"/><circle cx="1078" cy="408" r="74"/>
      <path d="M1078 408 A16 16 0 0 1 1094 408 A34 34 0 0 1 1044 408 A52 52 0 0 1 1128 408" fill="none" stroke-width="6"/>
      <!-- Frosted hills & chocolate wafer bridge -->
      <path d="M14 658 Q300 622 600 658 T1186 636 L1186 826 L14 826 Z"/>
      <path d="M14 756 Q300 702 600 756 T1186 736 L1186 826 L14 826 Z"/>
      <rect x="492" y="666" width="216" height="82" rx="14"/>
      ${tileFloor(492, 666, 216, 82, 6, 2)}
      ${roseBloom(226, 742, 26)}${roseBloom(974, 742, 26)}
    `)
  },
  {
    id: 'treat-teapot-cottage',
    category: 'princess-treats',
    title: 'Porcelain Teapot Cottage',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${puffyCloud(178, 108, 0.82)}${puffyCloud(1022, 106, 0.88)}
      <path d="M14 584 Q300 492 600 578 T1186 550 L1186 826 L14 826 Z"/>
      <path d="M14 658 Q380 594 760 652 T1186 626 L1186 826 L14 826 Z"/>
      <!-- Giant ornate porcelain teapot handle & spout -->
      <path d="M366 342 C188 332 174 574 366 574" fill="none" stroke-width="48"/>
      <path d="M366 342 C188 332 174 574 366 574" fill="none" stroke="#FFFFFF" stroke-width="28"/>
      <path d="M822 442 Q934 388 992 276 L1042 302 Q974 468 826 538 Z"/>
      <!-- Main teapot cottage body with floral band -->
      <ellipse cx="600" cy="488" rx="272" ry="206"/>
      ${patternStrip(342, 512, 516, 40, 'diamonds', 10)}
      <!-- Scalloped lid roof & teacup finial -->
      <path d="M366 334 Q600 176 834 334 Z"/>
      ${scallopGrid(426, 266, 348, 66, 2, 8)}
      <circle cx="600" cy="190" r="38"/>
      <!-- Stained-glass round windows & heart door -->
      <circle cx="460" cy="444" r="46"/><line x1="460" y1="398" x2="460" y2="490"/><line x1="414" y1="444" x2="506" y2="444"/>
      <circle cx="740" cy="444" r="46"/><line x1="740" y1="398" x2="740" y2="490"/><line x1="694" y1="444" x2="786" y2="444"/>
      <path d="M532 678 L532 536 A68 68 0 0 1 668 536 L668 678 Z"/>
      <circle cx="642" cy="606" r="9" fill="${INK}" stroke="none"/>
      ${ornateLantern(376, 616, 540)}${ornateLantern(824, 616, 540)}
      <!-- Cobblestone path & toadstool tea garden -->
      <ellipse cx="600" cy="712" rx="80" ry="22"/><ellipse cx="556" cy="762" rx="88" ry="24"/><ellipse cx="644" cy="800" rx="92" ry="22"/>
      ${spottedToadstool(202, 774, 1.15)}${spottedToadstool(998, 774, 1.15)}
      ${fernCluster(76, 804, 154, false)}${fernCluster(1124, 804, 154, true)}
      ${roseBloom(112, 738, 24)}${roseBloom(1088, 738, 24)}
    `)
  }
];
