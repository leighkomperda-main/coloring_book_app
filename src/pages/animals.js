// 10 uniquely composed, richly detailed Cute Animals coloring pages.
// Every animal lives in its own world with distinct botanicals, props, and patterns!

import {
  INK, wrapRichSvg, mandalaRing, patternStrip, roseBloom, tulipFlower, sunflowerBloom,
  fernCluster, spottedToadstool, brickCourses, scallopGrid, spokedWheel, quiltPatches,
  ornateLantern, happyEyes, puffyCloud, tileFloor
} from './ornamentHelpers.js';

export const ANIMAL_PAGES = [
  {
    id: 'animal-farm-chicken',
    category: 'animals',
    title: 'Sunny Coop Hen & Chicks',
    difficulty: 'medium',
    svg: wrapRichSvg(`
      <circle cx="205" cy="148" r="56"/>
      ${Array.from({length:12},(_,i)=>{const a=i*30*Math.PI/180;return `<line x1="${(205+Math.cos(a)*68).toFixed(1)}" y1="${(148+Math.sin(a)*68).toFixed(1)}" x2="${(205+Math.cos(a)*92).toFixed(1)}" y2="${(148+Math.sin(a)*92).toFixed(1)}"/>`;}).join('')}
      ${puffyCloud(680, 128, 0.85)}
      <!-- Rolling meadow + distant barn silhouette right -->
      <path d="M14 552 Q360 510 715 556 T1186 520 L1186 826 L14 826 Z"/>
      <!-- Wooden clapboard hen coop left -->
      <rect x="64" y="346" width="320" height="232" rx="8"/>
      ${[0,1,2,3,4,5].map(i=>`<line x1="64" y1="${384+i*32}" x2="384" y2="${384+i*32}" stroke-width="3.5"/>`).join('')}
      <polygon points="34,352 224,232 414,352"/>
      ${scallopGrid(94, 304, 260, 48, 2, 7)}
      <path d="M180 578 L180 468 A44 44 0 0 1 268 468 L268 578 Z"/>
      <!-- Split-rail fence behind -->
      <rect x="384" y="458" width="802" height="18"/><rect x="384" y="508" width="802" height="18"/>
      ${[470,610,750,890,1030,1140].map(x=>`<rect x="${x}" y="424" width="24" height="132" rx="5"/>`).join('')}
      <!-- Giant Sunflowers right -->
      ${sunflowerBloom(1055, 290, 56, 625)}${sunflowerBloom(955, 368, 44, 610)}
      <!-- Plump mother hen with layered wing & tail plumage -->
      <g transform="translate(650,525)">
        <line x1="-28" y1="98" x2="-40" y2="178" stroke-width="10"/><path d="M-40 178 L-74 198 M-40 178 L-14 198" stroke-width="9"/>
        <line x1="58" y1="96" x2="68" y2="174" stroke-width="10"/><path d="M68 174 L38 194 M68 174 L98 192" stroke-width="9"/>
        <!-- Fan of layered tail feathers -->
        <path d="M-128 0 C-208 -54 -226 -18 -182 14 C-222 22 -208 62 -156 56 C-194 78 -164 108 -114 78 Z"/>
        <ellipse cx="14" cy="14" rx="146" ry="118"/>
        <!-- Layered feathered wing -->
        <path d="M-84 8 C-56 -56 76 -46 78 24 C74 86 -52 88 -84 8 Z"/>
        <path d="M-64 18 Q-36 42 -8 18 Q20 42 52 18 M-44 48 Q-14 72 22 48" fill="none" stroke-width="4.5"/>
        <!-- Neck ruff, head, comb, wattle -->
        <path d="M62 -64 L82 -198 C96 -236 196 -222 198 -158 L208 -56 Z"/>
        <path d="M66 -82 Q96 -62 126 -82 Q156 -62 186 -82 L206 -68" fill="none" stroke-width="5"/>
        <path d="M104 -216 C94 -264 140 -272 146 -234 C162 -276 210 -258 190 -216 C224 -226 232 -184 196 -178 Z"/>
        <polygon points="196,-162 254,-142 196,-122"/>
        <path d="M192 -122 C180 -92 214 -88 206 -122 Z"/>
        <circle cx="156" cy="-164" r="10" fill="${INK}" stroke="none"/>
        <circle cx="160" cy="-168" r="3.5" fill="#FFFFFF" stroke="none"/>
      </g>
      <!-- Woven nest of patterned eggs + 3 fluffy baby chicks -->
      <ellipse cx="320" cy="705" rx="132" ry="42"/>
      ${patternStrip(212, 686, 216, 30, 'chevrons', 8)}
      <ellipse cx="268" cy="672" rx="28" ry="36"/><path d="M242 668 L294 668" stroke-width="4"/>
      <ellipse cx="322" cy="664" rx="28" ry="36"/><circle cx="322" cy="656" r="8"/>
      <ellipse cx="376" cy="674" rx="26" ry="34"/>
      <!-- 3 baby chicks scurrying -->
      ${[[915,720],[1015,745],[1108,712]].map(([x,y])=>`<g transform="translate(${x},${y})"><circle cx="0" cy="0" r="30"/><circle cx="12" cy="-34" r="22"/><polygon points="32,-38 50,-32 32,-26"/><circle cx="18" cy="-38" r="4" fill="${INK}" stroke="none"/><path d="M-8 30 L-12 44 M8 30 L12 44" stroke-width="4.5"/></g>`).join('')}
      ${spottedToadstool(108, 772, 0.85)}
    `)
  },
  {
    id: 'animal-meadow-kitty',
    category: 'animals',
    title: 'Meadow Kitten & Picnic Basket',
    difficulty: 'medium',
    svg: wrapRichSvg(`
      ${puffyCloud(215, 132, 0.9)}${puffyCloud(975, 126, 0.95)}
      <!-- Curved garden gate & hedge backdrop -->
      <path d="M14 480 Q280 420 560 470 T1186 445 L1186 826 L14 826 Z"/>
      <path d="M840 465 L840 305 A112 96 0 0 1 1064 305 L1064 465 Z"/>
      <line x1="952" y1="209" x2="952" y2="465" stroke-width="6"/>
      ${[878,915,990,1026].map(x=>`<line x1="${x}" y1="242" x2="${x}" y2="465" stroke-width="4"/>`).join('')}
      <!-- Wicker picnic basket with checkered blanket left -->
      <path d="M82 655 L340 655 L302 795 L120 795 Z"/>
      ${tileFloor(106, 675, 208, 100, 6, 3)}
      <path d="M68 655 L354 655 L354 624 Q210 598 68 624 Z"/>
      <path d="M126 624 C126 510 296 510 296 624" fill="none" stroke-width="14"/>
      <path d="M126 624 C126 510 296 510 296 624" fill="none" stroke="#FFFFFF" stroke-width="6"/>
      <!-- Playful leaping fluffy kitten reaching up toward a swallowtail butterfly! -->
      <g transform="translate(598,512) rotate(-14)">
        <!-- Fluffy curving tail -->
        <path d="M-142 64 C-238 44 -264 -68 -192 -92 C-162 -100 -150 -58 -184 -42" fill="none" stroke-width="34"/>
        <path d="M-142 64 C-238 44 -264 -68 -192 -92 C-162 -100 -150 -58 -184 -42" fill="none" stroke="#FFFFFF" stroke-width="18"/>
        <!-- Hind & leaping front legs -->
        <ellipse cx="-102" cy="112" rx="34" ry="68" transform="rotate(24 -102 112)"/>
        <ellipse cx="-38" cy="116" rx="30" ry="66" transform="rotate(14 -38 116)"/>
        <ellipse cx="14" cy="24" rx="134" ry="86"/>
        <ellipse cx="144" cy="-38" rx="68" ry="26" transform="rotate(-38 144 -38)"/>
        <ellipse cx="112" cy="64" rx="62" ry="26" transform="rotate(-10 112 64)"/>
        <!-- Tabby stripes on body -->
        <path d="M-48 -42 Q-38 -12 -46 16 M0 -52 Q10 -22 2 8 M48 -44 Q56 -18 48 10" fill="none" stroke-width="5"/>
        <!-- Head looking up right at butterfly -->
        <g transform="translate(106,-106) rotate(12)">
          <polygon points="-74,-34 -88,-118 -14,-74"/><polygon points="74,-34 88,-118 14,-74"/>
          <ellipse cx="0" cy="0" rx="92" ry="76"/>
          ${happyEyes(12, -10, 30, 10, true)}
          <polygon points="4,14 20,14 12,26" fill="${INK}" stroke="none"/>
          <path d="M-10 34 Q12 52 34 34" fill="none" stroke-width="4.5"/>
          <line x1="-58" y1="14" x2="-106" y2="6"/><line x1="-56" y1="28" x2="-104" y2="36"/>
          <line x1="68" y1="12" x2="116" y2="4"/><line x1="66" y1="28" x2="114" y2="36"/>
        </g>
      </g>
      <!-- Detailed swallowtail butterfly upper right -->
      <g transform="translate(888,224) rotate(-18)">
        <path d="M-6 0 C-56 -82 -128 -44 -92 18 C-112 52 -54 78 -6 32 Z"/>
        <path d="M6 0 C56 -82 128 -44 92 18 C112 52 54 78 6 32 Z"/>
        <circle cx="-54" cy="-16" r="18"/><circle cx="54" cy="-16" r="18"/>
        <ellipse cx="-42" cy="36" rx="14" ry="10"/><ellipse cx="42" cy="36" rx="14" ry="10"/>
        <rect x="-8" y="-26" width="16" height="68" rx="8"/>
        <path d="M-4 -26 Q-22 -58 -40 -54 M4 -26 Q22 -58 40 -54" fill="none" stroke-width="4"/>
      </g>
      ${fernCluster(440, 795, 145, false)}${tulipFlower(965, 792, 130, -8)}${tulipFlower(1065, 800, 112, 10)}
      ${roseBloom(495, 756, 20)}${spottedToadstool(818, 780, 0.85)}
    `)
  },
  {
    id: 'animal-happy-puppy',
    category: 'animals',
    title: 'Puppy & Shingled Doghouse',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${puffyCloud(245, 118, 0.88)}${puffyCloud(920, 112, 0.82)}
      <!-- Flowering leafy tree left background -->
      <rect x="118" y="340" width="54" height="240"/>
      <path d="M40 342 C10 218 82 124 148 134 C194 64 316 102 318 198 C372 222 362 342 288 358 Z"/>
      ${roseBloom(115, 224, 18)}${roseBloom(225, 174, 20)}${roseBloom(256, 286, 18)}${roseBloom(146, 304, 16)}
      <!-- Meadow ground & picket fence -->
      <path d="M14 548 Q380 510 720 555 T1186 520 L1186 826 L14 826 Z"/>
      ${Array.from({length:12},(_,i)=>`<path d="M${320+i*42} 560 L${320+i*42} 458 L${334+i*42} 440 L${348+i*42} 458 L${348+i*42} 560 Z"/>`).join('')}
      <!-- Ornate shingled doghouse right -->
      <rect x="745" y="345" width="368" height="315" rx="10"/>
      ${brickCourses(745, 495, 368, 165, 5, 6)}
      <polygon points="695,358 929,182 1163,358"/>
      ${scallopGrid(765, 285, 328, 70, 3, 8)}
      <path d="M858 660 L858 492 A71 71 0 0 1 1000 492 L1000 660 Z"/>
      <!-- Bone signboard above doorway -->
      <rect x="854" y="378" width="150" height="42" rx="18"/>
      <circle cx="852" cy="382" r="14"/><circle cx="852" cy="416" r="14"/>
      <circle cx="1006" cy="382" r="14"/><circle cx="1006" cy="416" r="14"/>
      <!-- Cheerful sitting puppy in polka-dot bandana -->
      <g transform="translate(415,505)">
        <path d="M-126 112 Q-204 52 -176 -8" fill="none" stroke-width="32"/>
        <path d="M-126 112 Q-204 52 -176 -8" fill="none" stroke="#FFFFFF" stroke-width="17"/>
        <ellipse cx="0" cy="108" rx="132" ry="104"/>
        <rect x="-82" y="136" width="52" height="106" rx="22"/><rect x="30" y="136" width="52" height="106" rx="22"/>
        <!-- Bandana scarf -->
        <polygon points="-88,18 88,18 0,118"/>
        <circle cx="-28" cy="48" r="9"/><circle cx="24" cy="44" r="9"/><circle cx="0" cy="78" r="9"/>
        <!-- Floppy ears & joyful head -->
        <ellipse cx="-122" cy="-76" rx="44" ry="96" transform="rotate(18 -122 -76)"/>
        <ellipse cx="122" cy="-76" rx="44" ry="96" transform="rotate(-18 122 -76)"/>
        <circle cx="0" cy="-98" r="118"/>
        <ellipse cx="0" cy="-54" rx="64" ry="44"/>
        ${happyEyes(0, -112, 42, 13, false)}
        <ellipse cx="0" cy="-72" rx="22" ry="14" fill="${INK}" stroke="none"/>
        <path d="M-28 -44 Q0 -16 28 -44" fill="none" stroke-width="5.5"/>
      </g>
      <!-- Striped rubber ball & kibble bowl foreground -->
      <circle cx="672" cy="728" r="56"/>
      <path d="M622 706 Q672 728 722 706 M622 752 Q672 730 722 752" fill="none" stroke-width="6"/>
      <path d="M808 756 L992 756 L968 806 L832 806 Z"/>
      <ellipse cx="900" cy="756" rx="92" ry="20"/>
      ${[852,882,914,942].map(x=>`<circle cx="${x}" cy="750" r="10"/>`).join('')}
      ${tulipFlower(118, 796, 112, -10)}${tulipFlower(1088, 796, 108, 8)}
    `)
  },
  {
    id: 'animal-carrot-bunny',
    category: 'animals',
    title: 'Gardener Bunny Wheelbarrow',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Arched vine trellis & raised garden beds -->
      <path d="M805 630 L805 235 A155 125 0 0 1 1115 235 L1115 630" fill="none" stroke-width="22"/>
      <path d="M805 630 L805 235 A155 125 0 0 1 1115 235 L1115 630" fill="none" stroke="#FFFFFF" stroke-width="10"/>
      ${roseBloom(855, 195, 22)}${roseBloom(960, 125, 26)}${roseBloom(1065, 195, 22)}
      <path d="M14 585 Q420 538 820 582 T1186 558 L1186 826 L14 826 Z"/>
      <!-- Raised vegetable bed boxes background -->
      <rect x="70" y="485" width="310" height="105" rx="6"/>
      ${brickCourses(70, 485, 310, 105, 3, 5)}
      ${[125,205,285,345].map(x=>`<ellipse cx="${x}" cy="466" rx="28" ry="22"/>`).join('')}
      <!-- Bunny wearing stitched gardener vest pushing wooden wheelbarrow! -->
      <g transform="translate(362,482)">
        <ellipse cx="-82" cy="-228" rx="30" ry="96" transform="rotate(-14 -82 -228)"/>
        <ellipse cx="-82" cy="-226" rx="14" ry="62" transform="rotate(-14 -82 -226)"/>
        <ellipse cx="14" cy="-228" rx="30" ry="96" transform="rotate(8 14 -228)"/>
        <ellipse cx="14" cy="-226" rx="14" ry="62" transform="rotate(8 14 -226)"/>
        <!-- Straw sunhat -->
        <ellipse cx="-30" cy="-168" rx="92" ry="24"/>
        <path d="M-86 -170 C-82 -228 24 -228 28 -170 Z"/>
        <circle cx="-116" cy="146" r="34"/>
        <ellipse cx="-18" cy="112" rx="98" ry="118"/>
        <path d="M-86 38 L52 38 L66 176 L-100 176 Z"/>
        ${patternStrip(-84, 118, 140, 26, 'diamonds', 5)}
        <ellipse cx="-40" cy="242" rx="46" ry="22"/><ellipse cx="26" cy="242" rx="46" ry="22"/>
        <ellipse cx="-18" cy="-84" rx="102" ry="86"/>
        ${happyEyes(4, -92, 32, 11, true)}
        <ellipse cx="28" cy="-62" rx="12" ry="8" fill="${INK}" stroke="none"/>
        <path d="M0 -42 Q26 -24 52 -42" fill="none" stroke-width="5"/>
        <!-- Arms reaching onto wheelbarrow handles -->
        <path d="M52 52 L176 74" fill="none" stroke-width="32"/>
        <path d="M52 52 L176 74" fill="none" stroke="#FFFFFF" stroke-width="18"/>
      </g>
      <!-- Wooden spoked-wheel wheelbarrow overflowing with carrots, radishes, cabbages -->
      <g transform="translate(760,572)">
        <!-- Handle & frame -->
        <line x1="-242" y1="-22" x2="128" y2="96" stroke-width="16"/>
        <line x1="-186" y1="70" x2="-198" y2="152" stroke-width="14"/>
        <line x1="16" y1="68" x2="26" y2="148" stroke-width="14"/>
        <!-- Overflowing harvest pile -->
        <circle cx="-62" cy="-68" r="56"/><circle cx="38" cy="-58" r="52"/>
        <g transform="translate(-142,-92) rotate(-38)">
          <path d="M-24 -40 Q0 -58 24 -40 L4 68 Q0 78 -4 68 Z"/>
          <path d="M-8 -44 C-28 -86 -8 -94 0 -54 C8 -94 28 -86 8 -44 Z"/>
        </g>
        <g transform="translate(-4,-118) rotate(22)">
          <path d="M-26 -42 Q0 -62 26 -42 L4 74 Q0 84 -4 74 Z"/>
          <path d="M-10 -46 C-30 -88 -8 -98 0 -56 C8 -98 30 -88 10 -46 Z"/>
        </g>
        <g transform="translate(102,-88) rotate(44)">
          <path d="M-22 -36 Q0 -54 22 -36 L4 62 Q0 70 -4 62 Z"/>
        </g>
        <!-- Planked wooden tub -->
        <polygon points="-196,-54 166,-42 126,88 -154,88"/>
        <line x1="-174" y1="22" x2="146" y2="26" stroke-width="4.5"/>
        <!-- Big spoked wheel -->
        ${spokedWheel(132, 118, 66, 8)}
      </g>
      <!-- Watering can foreground left -->
      <g transform="translate(148,722)">
        <rect x="-48" y="-38" width="96" height="78" rx="10"/>
        <path d="M48 16 L112 -22 L118 -2 L48 36 Z"/>
        <path d="M-48 -24 C-86 -26 -86 28 -48 28" fill="none" stroke-width="9"/>
      </g>
      ${fernCluster(1088, 796, 155, true)}${spottedToadstool(475, 792, 0.9)}
    `)
  },
  {
    id: 'animal-baby-dino',
    category: 'animals',
    title: 'Prehistoric Dino Valley',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Soaring pterodactyls & terraced smoking volcano -->
      <path d="M195 162 Q235 122 276 162 Q315 122 356 162 Q302 158 276 190 Q248 158 195 162 Z"/>
      <path d="M510 118 Q542 86 574 118 Q606 86 638 118 Q592 114 574 138 Q556 114 510 118 Z"/>
      <!-- Terraced friendly volcano right -->
      <polygon points="825,575 955,224 1045,224 1175,575"/>
      <path d="M945 224 Q968 274 995 246 Q1022 280 1052 224" fill="none" stroke-width="6"/>
      ${puffyCloud(995, 134, 0.95)}${puffyCloud(1085, 84, 0.6)}
      <!-- Palm trees left & background -->
      <path d="M108 585 Q138 395 112 224 L144 224 Q172 395 148 585 Z"/>
      <path d="M128 228 C58 188 22 238 42 268 C68 238 106 238 128 228 Z"/>
      <path d="M128 228 C82 142 158 122 178 168 C154 188 136 206 128 228 Z"/>
      <path d="M128 228 C192 172 264 214 238 258 C206 232 162 232 128 228 Z"/>
      <path d="M14 568 Q340 508 660 562 T1186 530 L1186 826 L14 826 Z"/>
      <!-- Baby Brontosaurus left -->
      <g transform="translate(362,556)">
        <path d="M-158 12 C-288 8 -332 98 -276 122 C-222 142 -182 88 -116 74 Z"/>
        <rect x="-112" y="54" width="56" height="122" rx="22"/><rect x="44" y="54" width="56" height="122" rx="22"/>
        <ellipse cx="-16" cy="24" rx="142" ry="96"/>
        <circle cx="-78" cy="-22" r="20"/><circle cx="-12" cy="-38" r="24"/><circle cx="48" cy="-16" r="18"/>
        <path d="M62 -28 C88 -124 106 -224 128 -268 L196 -254 C178 -164 156 -68 128 18 Z"/>
        <ellipse cx="192" cy="-258" rx="76" ry="58"/>
        <circle cx="204" cy="-272" r="11" fill="${INK}" stroke="none"/>
        <circle cx="208" cy="-276" r="4" fill="#FFFFFF" stroke="none"/>
        <path d="M196 -236 Q226 -218 256 -242" fill="none" stroke-width="5"/>
      </g>
      <!-- Baby Triceratops right hatching beside cracked patterned eggs! -->
      <g transform="translate(828,608)">
        <path d="M118 14 C198 14 236 62 186 78 C154 88 126 54 96 42 Z"/>
        <rect x="-86" y="42" width="46" height="96" rx="18"/><rect x="44" y="42" width="46" height="96" rx="18"/>
        <ellipse cx="12" cy="18" rx="112" ry="74"/>
        <!-- Scalloped Triceratops frill & 3 horns -->
        <path d="M-124 -84 C-92 -178 16 -174 -4 -66 Z"/>
        <polygon points="-148,-46 -196,-92 -128,-74"/><polygon points="-112,-78 -124,-138 -88,-84"/>
        <ellipse cx="-102" cy="-24" rx="82" ry="58"/>
        <polygon points="-164,-12 -202,-32 -156,12"/>
        <circle cx="-122" cy="-32" r="10" fill="${INK}" stroke="none"/>
        <circle cx="-126" cy="-36" r="3.5" fill="#FFFFFF" stroke="none"/>
        <path d="M-148 4 Q-116 22 -86 2" fill="none" stroke-width="4.5"/>
      </g>
      <!-- Cracked patterned dino eggs foreground -->
      <g transform="translate(565,738)">
        <ellipse cx="0" cy="0" rx="48" ry="62"/>
        <polyline points="-48,-4 -24,14 0,-8 24,14 48,-4" fill="none" stroke-width="5"/>
        <circle cx="-16" cy="28" r="10"/><circle cx="20" cy="-28" r="11"/>
      </g>
      ${fernCluster(88, 796, 195, false)}${fernCluster(1112, 798, 190, true)}
      ${spottedToadstool(1022, 776, 0.9)}
    `)
  },
  {
    id: 'animal-butterfly-garden',
    category: 'animals',
    title: 'Butterfly Birdbath Garden',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <path d="M14 585 Q380 540 600 585 T1186 565 L1186 826 L14 826 Z"/>
      <!-- Ornate tiered stone birdbath centerpiece -->
      <ellipse cx="600" cy="748" rx="142" ry="38"/>
      <rect x="556" y="476" width="88" height="266" rx="16"/>
      ${patternStrip(556, 565, 88, 42, 'diamonds', 3)}
      <path d="M398 446 C398 518 802 518 802 446 Z"/>
      <ellipse cx="600" cy="446" rx="202" ry="38"/>
      <!-- Splashing rings & cute songbird perched on rim -->
      <ellipse cx="600" cy="446" rx="126" ry="22"/>
      <g transform="translate(746,396)">
        <ellipse cx="0" cy="8" rx="34" ry="22"/>
        <circle cx="-26" cy="-16" r="20"/>
        <polygon points="-44,-20 -66,-12 -44,-4"/>
        <circle cx="-30" cy="-20" r="4" fill="${INK}" stroke="none"/>
      </g>
      <!-- 1. Giant Monarch Butterfly upper-left -->
      <g transform="translate(268,248) rotate(-14)">
        <path d="M-8 0 C-102 -136 -214 -72 -154 24 C-192 92 -94 128 -8 44 Z"/>
        <path d="M8 0 C102 -136 214 -72 154 24 C192 92 94 128 8 44 Z"/>
        <path d="M-18 -14 L-126 -42 M-22 10 L-138 14 M-18 32 L-92 78 M18 -14 L126 -42 M22 10 L138 14 M18 32 L92 78" stroke-width="5"/>
        <circle cx="-92" cy="-26" r="18"/><circle cx="92" cy="-26" r="18"/>
        <rect x="-12" y="-36" width="24" height="92" rx="12"/>
        <path d="M-6 -36 Q-32 -82 -58 -76 M6 -36 Q32 -82 58 -76" fill="none" stroke-width="5"/>
      </g>
      <!-- 2. Ornate Swallowtail upper-right -->
      <g transform="translate(946,232) rotate(16)">
        <path d="M-8 0 C-94 -120 -186 -66 -136 16 C-152 68 -108 118 -86 126 L-58 84 C-32 82 -14 54 -8 32 Z"/>
        <path d="M8 0 C94 -120 186 -66 136 16 C152 68 108 118 86 126 L58 84 C32 82 14 54 8 32 Z"/>
        <circle cx="-78" cy="-16" r="22"/><circle cx="78" cy="-16" r="22"/>
        <circle cx="-80" cy="48" r="14"/><circle cx="80" cy="48" r="14"/>
        <rect x="-10" y="-32" width="20" height="82" rx="10"/>
      </g>
      <!-- 3. Luna Moth hovering bottom-center above flowers -->
      <g transform="translate(600,214)">
        <path d="M-6 0 C-74 -64 -136 -26 -100 22 C-122 68 -74 96 -52 130 L-36 74 C-18 66 -8 40 -6 22 Z"/>
        <path d="M6 0 C74 -64 136 -26 100 22 C122 68 74 96 52 130 L36 74 C18 66 8 40 6 22 Z"/>
        <circle cx="-54" cy="-6" r="14"/><circle cx="54" cy="-6" r="14"/>
        <rect x="-8" y="-22" width="16" height="58" rx="8"/>
      </g>
      <!-- Lush perimeter of roses, tulips, sunflowers, ferns -->
      ${sunflowerBloom(115, 595, 52, 815)}${tulipFlower(255, 796, 175, -8)}${tulipFlower(365, 804, 152, 6)}
      ${sunflowerBloom(1085, 588, 52, 815)}${tulipFlower(945, 798, 172, 8)}${tulipFlower(835, 806, 148, -6)}
      ${roseBloom(196, 738, 28)}${roseBloom(1012, 742, 28)}
      ${fernCluster(58, 805, 165, false)}${fernCluster(1142, 805, 165, true)}
    `)
  },
  {
    id: 'animal-baby-elephant',
    category: 'animals',
    title: 'Ceremonial Baby Elephant',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Savanna acacia trees & river reeds -->
      <path d="M14 580 Q320 538 640 578 T1186 555 L1186 826 L14 826 Z"/>
      <path d="M126 572 Q148 410 108 265 L142 265 Q176 410 158 572 Z"/>
      <ellipse cx="145" cy="250" rx="188" ry="44"/>
      <path d="M1018 565 Q998 420 1032 308 L1062 308 Q1034 420 1052 565 Z"/>
      <ellipse cx="1048" cy="296" rx="148" ry="38"/>
      <!-- Water spray fountain & floating bubbles/lotus -->
      <path d="M778 214 C720 108 588 86 544 152" fill="none" stroke-width="6" stroke-dasharray="12 10"/>
      <path d="M808 214 C878 112 992 102 1018 164" fill="none" stroke-width="6" stroke-dasharray="12 10"/>
      ${[[548,176,20],[636,120,24],[892,130,22],[976,178,18],[792,98,26]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}
      <!-- Baby Elephant wearing ornate ceremonial saddle blanket & head tassel -->
      <g transform="translate(538,495)">
        <path d="M-192 52 Q-252 88 -232 146" fill="none" stroke-width="10"/>
        <ellipse cx="-230" cy="154" rx="16" ry="20"/>
        <rect x="-152" y="96" width="72" height="148" rx="28"/><rect x="38" y="96" width="72" height="148" rx="28"/>
        <ellipse cx="-18" cy="54" rx="168" ry="128"/>
        <!-- Embroidered ceremonial blanket -->
        <path d="M-136 -58 L76 -58 L54 96 Q-30 132 -114 96 Z"/>
        ${patternStrip(-114, -22, 168, 34, 'diamonds', 5)}
        ${patternStrip(-104, 34, 148, 30, 'scallops', 5)}
        <!-- Floppy ornate ear -->
        <ellipse cx="-22" cy="-102" rx="92" ry="118" transform="rotate(-14 -22 -102)"/>
        <ellipse cx="-16" cy="-98" rx="56" ry="74" transform="rotate(-14 -16 -98)"/>
        <!-- Smiling head & raised trunk -->
        <circle cx="118" cy="-100" r="120"/>
        ${mandalaRing(118, -196, 12, 32, 8, false)}
        <path d="M202 -94 C296 -86 322 -192 268 -268 L224 -254 C252 -196 226 -142 178 -142 Z"/>
        <circle cx="156" cy="-126" r="14" fill="${INK}" stroke="none"/>
        <circle cx="161" cy="-131" r="5" fill="#FFFFFF" stroke="none"/>
        <path d="M168 -48 Q208 -30 228 -62" fill="none" stroke-width="5.5"/>
        <!-- Friendly bird perched on back -->
        <g transform="translate(-86,-96)">
          <ellipse cx="0" cy="0" rx="26" ry="18"/>
          <circle cx="22" cy="-18" r="15"/><polygon points="36,-20 52,-14 36,-8"/>
        </g>
      </g>
      <!-- River reeds & lotus blossoms -->
      <ellipse cx="215" cy="762" rx="108" ry="26"/>${roseBloom(215, 742, 24)}
      <ellipse cx="1018" cy="756" rx="96" ry="24"/>${roseBloom(1018, 738, 22)}
      ${fernCluster(72, 795, 165, false)}${fernCluster(1128, 795, 165, true)}
    `)
  },
  {
    id: 'animal-mama-duck',
    category: 'animals',
    title: 'Willow Pond Duck Family',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Arched wooden footbridge spanning pond background -->
      <path d="M14 420 Q340 375 680 415 T1186 385 L1186 826 L14 826 Z"/>
      <path d="M350 408 Q600 282 850 408 L850 448 Q600 326 350 448 Z"/>
      <path d="M380 398 L380 342 M460 356 L460 296 M540 330 L540 272 M620 324 L620 266 M700 338 L700 280 M780 368 L780 310" stroke-width="7"/>
      <path d="M350 356 Q600 228 850 356" fill="none" stroke-width="10"/>
      <!-- Weeping willow draping boughs left & right -->
      <path d="M14 14 L220 14 Q170 210 110 385 Q92 220 14 290 Z"/>
      <path d="M1186 14 L980 14 Q1030 210 1090 385 Q1108 220 1186 290 Z"/>
      <!-- Cattails & reeds -->
      ${[74,112,1076,1114].map(x=>`<line x1="${x}" y1="640" x2="${x}" y2="412" stroke-width="5"/><rect x="${x-10}" y="428" width="20" height="58" rx="9"/>`).join('')}
      <!-- Rippled water bands -->
      <path d="M14 622 Q160 600 310 622 T610 622 T910 622 T1186 616" fill="none" stroke-width="4.5"/>
      <path d="M14 708 Q180 682 360 708 T720 708 T1080 708 L1186 700" fill="none" stroke-width="4.5"/>
      <!-- Smiling frog on lily pad left -->
      <ellipse cx="176" cy="726" rx="96" ry="26"/>
      <g transform="translate(176,684)">
        <ellipse cx="0" cy="14" rx="44" ry="28"/>
        <circle cx="-22" cy="-16" r="16"/><circle cx="22" cy="-16" r="16"/>
        <circle cx="-22" cy="-16" r="6" fill="${INK}" stroke="none"/><circle cx="22" cy="-16" r="6" fill="${INK}" stroke="none"/>
        <path d="M-20 12 Q0 28 20 12" fill="none" stroke-width="4.5"/>
      </g>
      <!-- Graceful Mother Duck gliding left -->
      <g transform="translate(382,542)">
        <ellipse cx="0" cy="22" rx="146" ry="86"/>
        <path d="M-138 -6 L-204 -54 L-112 -22 Z"/>
        <path d="M-68 18 C-14 -32 72 -18 76 32 C64 76 -42 78 -68 18 Z"/>
        <path d="M-42 22 Q-12 42 18 22 Q42 42 66 22" fill="none" stroke-width="4"/>
        <circle cx="96" cy="-118" r="78"/>
        <polygon points="164,-128 236,-108 164,-82"/>
        <circle cx="114" cy="-130" r="11" fill="${INK}" stroke="none"/>
        <circle cx="118" cy="-134" r="4" fill="#FFFFFF" stroke="none"/>
      </g>
      <!-- Four adorable baby ducklings in a row -->
      ${[[668,572],[805,582],[938,572],[1062,584]].map(([x,y])=>`<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="46" ry="30"/><path d="M-20 0 Q0 -16 20 0 Q0 16 -20 0 Z"/><circle cx="28" cy="-42" r="28"/><polygon points="54,-44 78,-36 54,-28"/><circle cx="34" cy="-46" r="5" fill="${INK}" stroke="none"/></g>`).join('')}
      <!-- Blooming lotus flowers foreground -->
      <ellipse cx="520" cy="766" rx="88" ry="22"/>${roseBloom(520, 744, 28)}
      <ellipse cx="905" cy="768" rx="92" ry="24"/>${roseBloom(905, 744, 30)}
    `)
  },
  {
    id: 'animal-panda-bamboo',
    category: 'animals',
    title: 'Panda Pagoda Waterfall',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Distant misty mountains & tiered waterfall right -->
      <path d="M14 480 Q240 245 480 415 Q740 230 1005 395 L1186 355 L1186 826 L14 826 Z"/>
      <!-- Curved Asian pagoda gazebo background left -->
      <g transform="translate(262,388)">
        <rect x="-86" y="-22" width="172" height="108"/>
        <path d="M-136 -18 Q0 -96 136 -18 Z"/>
        <path d="M-102 -84 Q0 -142 102 -84 Z"/>
        <rect x="-36" y="16" width="72" height="70"/>
      </g>
      <!-- Cascading tiered waterfall right -->
      <path d="M915 385 Q995 365 1075 385 L1095 695 Q995 725 895 695 Z"/>
      <path d="M955 398 L955 680 M1005 398 L1005 688 M1045 398 L1045 676" fill="none" stroke-dasharray="16 12" stroke-width="5"/>
      <!-- Koi pond foreground -->
      <ellipse cx="985" cy="758" rx="185" ry="52"/>
      <path d="M915 752 C945 732 985 732 1005 752 C985 772 945 772 915 752 Z"/>
      <polygon points="1005,752 1030,738 1030,766"/>
      <!-- Segmented bamboo groves framing left & right -->
      ${[76,128,1084,1134].map((x,i)=>`<rect x="${x}" y="28" width="32" height="770" rx="6"/>${[180,340,500,660].map(y=>`<line x1="${x}" y1="${y}" x2="${x+32}" y2="${y}"/>`).join('')}<ellipse cx="${x+(i<2?58:-28)}" cy="${220+i*42}" rx="42" ry="14" transform="rotate(${i<2?-20:20} ${x+(i<2?58:-28)} ${220+i*42})"/>`).join('')}
      <!-- Hanging paper lanterns across upper branch -->
      ${ornateLantern(470, 148, 14)}${ornateLantern(730, 148, 14)}
      <!-- Playful giant panda munching bamboo on mossy stepping rocks -->
      <ellipse cx="565" cy="742" rx="265" ry="62"/>
      <g transform="translate(565,515)">
        <ellipse cx="0" cy="72" rx="156" ry="142"/><ellipse cx="0" cy="86" rx="102" ry="96"/>
        <ellipse cx="-116" cy="182" rx="54" ry="40"/><ellipse cx="116" cy="182" rx="54" ry="40"/>
        <ellipse cx="-126" cy="48" rx="44" ry="90" transform="rotate(34 -126 48)"/>
        <ellipse cx="126" cy="48" rx="44" ry="90" transform="rotate(-34 126 48)"/>
        <!-- Bamboo shoot snack -->
        <rect x="-86" y="-2" width="172" height="26" rx="9" transform="rotate(-18 0 11)"/>
        <line x1="-18" y1="-2" x2="-12" y2="24"/><line x1="32" y1="-16" x2="38" y2="10"/>
        <!-- Ears & smiling panda head -->
        <circle cx="-118" cy="-214" r="46"/><circle cx="118" cy="-214" r="46"/>
        <ellipse cx="0" cy="-116" rx="146" ry="122"/>
        <ellipse cx="-58" cy="-120" rx="38" ry="44" transform="rotate(14 -58 -120)"/>
        <ellipse cx="58" cy="-120" rx="38" ry="44" transform="rotate(-14 58 -120)"/>
        ${happyEyes(0, -120, 58, 14, false)}
        <ellipse cx="0" cy="-78" rx="18" ry="12" fill="${INK}" stroke="none"/>
        <path d="M-28 -54 Q0 -30 28 -54" fill="none" stroke-width="5.5"/>
      </g>
    `)
  },
  {
    id: 'animal-flower-llama',
    category: 'animals',
    title: 'Andean Tapestry Llama',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Layered Andean mountain peaks & soaring condor -->
      <polygon points="14,590 198,218 398,590"/>
      <polygon points="295,590 545,148 795,590"/>
      <polygon points="695,590 925,212 1186,590"/>
      <polyline points="142,330 198,356 258,324" fill="none"/>
      <polyline points="468,284 545,318 624,278" fill="none"/>
      <polyline points="852,332 925,362 998,326" fill="none"/>
      <path d="M845 142 Q895 102 945 142 Q995 102 1045 142 Q982 140 945 168 Q908 140 845 142 Z"/>
      <path d="M14 578 Q380 538 600 582 T1186 558 L1186 826 L14 826 Z"/>
      <!-- Blooming patterned cacti flanking both sides -->
      <g transform="translate(155,585)">
        <rect x="-26" y="-158" width="52" height="168" rx="26"/>
        <path d="M-26 -72 L-64 -72 L-64 -128" fill="none" stroke-width="34"/>
        <path d="M-26 -72 L-64 -72 L-64 -128" fill="none" stroke="#FFFFFF" stroke-width="20"/>
        <path d="M26 -96 L64 -96 L64 -144" fill="none" stroke-width="34"/>
        <path d="M26 -96 L64 -96 L64 -144" fill="none" stroke="#FFFFFF" stroke-width="20"/>
        ${roseBloom(0, -166, 20)}
      </g>
      <g transform="translate(1055,592)">
        <rect x="-24" y="-140" width="48" height="150" rx="24"/>
        <path d="M-24 -62 L-58 -62 L-58 -108" fill="none" stroke-width="30"/>
        <path d="M-24 -62 L-58 -62 L-58 -108" fill="none" stroke="#FFFFFF" stroke-width="17"/>
        ${roseBloom(0, -148, 18)}
      </g>
      <!-- Hero fluffy llama with geometric Andean tapestry blanket & flower crown! -->
      <g transform="translate(595,522)">
        <circle cx="-212" cy="14" r="38"/>
        <rect x="-152" y="84" width="46" height="148" rx="20"/><rect x="-78" y="96" width="46" height="136" rx="20"/>
        <rect x="46" y="84" width="46" height="148" rx="20"/><rect x="118" y="96" width="46" height="136" rx="20"/>
        <ellipse cx="-2" cy="24" rx="192" ry="118"/>
        <!-- Intricate woven geometric tapestry saddle blanket -->
        <path d="M-126 -72 L126 -72 L106 86 Q0 116 -106 86 Z"/>
        ${patternStrip(-112, -50, 224, 34, 'diamonds', 6)}
        ${patternStrip(-106, -12, 212, 34, 'chevrons', 6)}
        ${patternStrip(-100, 26, 200, 32, 'hearts', 5)}
        ${[-84,-42,0,42,84].map(dx=>`<circle cx="${dx}" cy="88" r="11"/>`).join('')}
        <!-- Tall fluffy neck & flower crown -->
        <rect x="86" y="-268" width="106" height="232" rx="48"/>
        <ellipse cx="106" cy="-348" rx="20" ry="62" transform="rotate(-18 106 -348)"/>
        <ellipse cx="182" cy="-348" rx="20" ry="62" transform="rotate(18 182 -348)"/>
        <ellipse cx="154" cy="-248" rx="92" ry="74"/>
        <ellipse cx="206" cy="-226" rx="46" ry="34"/>
        <!-- Ornate pom-pom halter & triple-rose crown -->
        <line x1="168" y1="-218" x2="232" y2="-202" stroke-width="6"/>
        <circle cx="164" cy="-196" r="12"/><circle cx="188" cy="-188" r="12"/>
        ${roseBloom(104, -304, 22)}${roseBloom(154, -314, 26)}${roseBloom(204, -302, 22)}
        <circle cx="138" cy="-258" r="11" fill="${INK}" stroke="none"/>
        <circle cx="142" cy="-262" r="4" fill="#FFFFFF" stroke="none"/>
        <path d="M194 -216 Q216 -198 236 -218" fill="none" stroke-width="5"/>
      </g>
      ${tulipFlower(252, 792, 118, -8)}${tulipFlower(942, 794, 122, 8)}
      ${roseBloom(352, 756, 22)}${roseBloom(852, 760, 22)}
    `)
  }
];
