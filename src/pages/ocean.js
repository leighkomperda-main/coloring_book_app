// 10 uniquely composed, richly detailed Ocean Explorers coloring pages.
// Features layered coral reefs, nautical engineering, patterned sea creatures, and varied scenes!

import {
  INK, wrapRichSvg, mandalaRing, patternStrip, coralFan, nautilusSpiral, seaAnemone,
  spokedWheel, tileFloor, happyEyes
} from './ornamentHelpers.js';

function oceanBed(yBase = 715) {
  return `<path d="M14 ${yBase} Q260 ${yBase - 46} 580 ${yBase} T1186 ${yBase - 18} L1186 826 L14 826 Z"/>`;
}

function bubbleTrail(list) {
  return list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x - r * 0.4} ${y - r * 0.35} A${r * 0.42} ${r * 0.42} 0 0 1 ${x} ${y - r * 0.56}" fill="none" stroke-width="3"/>`).join('');
}

function kelpStalk(x, baseY, h, flip = false) {
  const dir = flip ? -1 : 1;
  let out = `<path d="M${x} ${baseY} Q${x + dir * 24} ${baseY - h * 0.35} ${x - dir * 14} ${baseY - h * 0.68} T${x + dir * 16} ${baseY - h}" fill="none" stroke-width="5"/>`;
  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const lx = x + (i % 2 === 0 ? 18 : -18) * dir;
    const ly = baseY - t * h;
    out += `<ellipse cx="${lx}" cy="${ly.toFixed(1)}" rx="24" ry="10" transform="rotate(${i % 2 === 0 ? -24 : 24} ${lx} ${ly.toFixed(1)})"/>`;
  }
  return out;
}

function angelfish(cx, cy, s = 1, flip = false) {
  const dir = flip ? -1 : 1;
  return `<g transform="translate(${cx},${cy}) scale(${dir * s},${s})">
    <polygon points="-58,0 -88,-32 -76,0 -88,32"/>
    <path d="M-56 0 C-26 -54 24 -52 56 0 C24 52 -26 54 -56 0 Z"/>
    <path d="M-18 -36 Q-10 0 -18 36 M8 -38 Q16 0 8 38" fill="none" stroke-width="4.5"/>
    <circle cx="30" cy="-6" r="6" fill="${INK}" stroke="none"/>
  </g>`;
}

export const OCEAN_PAGES = [
  {
    id: 'ocean-octo-hq',
    category: 'ocean',
    title: 'Octopus Research Base',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${bubbleTrail([[130,150,24],[182,215,14],[1062,145,28],[1005,215,16],[600,72,22]])}
      ${angelfish(185, 365, 0.9, false)}${angelfish(1025, 345, 0.95, true)}
      ${oceanBed(708)}
      ${kelpStalk(92, 725, 290, false)}${kelpStalk(1108, 725, 305, true)}
      ${coralFan(218, 725, 1.0, false)}${coralFan(982, 725, 1.0, true)}
      <!-- Four riveted docking tentacle legs -->
      <path d="M352 528 C236 534 152 604 166 678 C178 738 264 742 288 688 C264 654 288 606 382 596 Z"/>
      <path d="M848 528 C964 534 1048 604 1034 678 C1022 738 936 742 912 688 C936 654 912 606 818 596 Z"/>
      <path d="M396 588 C320 640 300 738 356 768 C406 788 432 738 424 688 L466 618 Z"/>
      <path d="M804 588 C880 640 900 738 844 768 C794 788 768 738 776 688 L734 618 Z"/>
      <!-- Radar mast & dish atop dome -->
      <rect x="580" y="168" width="40" height="106" rx="8"/>
      <circle cx="600" cy="146" r="24"/>
      <line x1="654" y1="226" x2="718" y2="184" stroke-width="6"/>
      <path d="M698 164 A34 34 0 0 1 744 212 Z"/>
      <!-- Paneled main research dome -->
      <path d="M312 536 C312 228 888 228 888 536 Z"/>
      <path d="M412 292 Q390 412 396 536 M788 292 Q810 412 804 536 M504 252 Q504 394 504 536 M696 252 Q696 394 696 536" fill="none" stroke-width="4"/>
      <rect x="286" y="514" width="628" height="78" rx="34"/>
      ${patternStrip(330, 534, 540, 38, 'circles', 10)}
      <!-- Central panoramic observation window -->
      <circle cx="600" cy="390" r="102"/><circle cx="600" cy="390" r="78"/>
      ${mandalaRing(600, 390, 58, 76, 10, false)}
      ${happyEyes(600, 384, 24, 9, false)}
      <path d="M582 406 Q600 422 618 406" fill="none" stroke-width="4.5"/>
      <!-- Airlock hatch with spoked wheel -->
      <rect x="524" y="592" width="152" height="134" rx="26"/>
      ${spokedWheel(600, 662, 42, 6)}
      ${seaAnemone(302, 774, 46)}${nautilusSpiral(902, 774, 42)}
    `)
  },
  {
    id: 'ocean-polar-captain',
    category: 'ocean',
    title: 'Polar Bear Captain Helm',
    difficulty: 'medium',
    svg: wrapRichSvg(`
      <!-- Submarine wheelhouse interior walls & round porthole -->
      <rect x="14" y="14" width="1172" height="585"/>
      <rect x="14" y="599" width="1172" height="227"/>
      ${tileFloor(14, 599, 1172, 227, 10, 3)}
      <!-- Big round porthole on left revealing a smiling whale -->
      <circle cx="235" cy="260" r="146"/><circle cx="235" cy="260" r="120"/>
      <path d="M138 278 C178 214 275 210 315 266 C285 316 178 320 138 278 Z"/>
      <polygon points="310,264 340,238 336,268 348,292 312,282"/>
      <circle cx="176" cy="266" r="5" fill="${INK}" stroke="none"/>
      ${bubbleTrail([[198,215,10],[225,192,8]])}
      <!-- Right instrument console: brass compass, radar, depth dials -->
      <rect x="855" y="155" width="280" height="215" rx="18"/>
      <circle cx="935" cy="242" r="54"/><polygon points="935,196 946,242 935,288 924,242"/>
      <circle cx="1062" cy="242" r="54"/><line x1="1062" y1="242" x2="1096" y2="212" stroke-width="5"/>
      <line x1="1062" y1="242" x2="1062" y2="196" stroke-width="3.5"/>
      ${patternStrip(882, 316, 226, 30, 'diamonds', 6)}
      <!-- Control desk + nautical rope coils -->
      <rect x="820" y="458" width="330" height="175" rx="14"/>
      <rect x="858" y="425" width="18" height="36"/><circle cx="867" cy="418" r="12"/>
      <rect x="912" y="418" width="18" height="44"/><circle cx="921" cy="410" r="12"/>
      <ellipse cx="1055" cy="456" rx="68" ry="18"/>
      <ellipse cx="1055" cy="442" rx="54" ry="14"/>
      <!-- Hero Polar Bear Captain behind ship's wheel -->
      <g transform="translate(565,375)">
        <circle cx="-102" cy="-126" r="36"/><circle cx="102" cy="-126" r="36"/>
        <circle cx="0" cy="-68" r="112"/>
        <!-- Peaked naval captain cap -->
        <path d="M-112 -112 Q0 -238 112 -112 Z"/>
        <path d="M-128 -108 Q0 -142 128 -108 Q128 -86 0 -98 Q-128 -86 -128 -108 Z"/>
        <circle cx="0" cy="-164" r="18"/>
        <ellipse cx="0" cy="-26" rx="44" ry="32"/>
        ${happyEyes(0, -76, 40, 12, false)}
        <ellipse cx="0" cy="-38" rx="16" ry="11" fill="${INK}" stroke="none"/>
        <path d="M-20 -16 Q0 2 20 -16" fill="none" stroke-width="5"/>
        <!-- Buttoned naval jacket -->
        <path d="M-122 46 L122 46 L146 250 L-146 250 Z"/>
        <path d="M-64 46 L0 112 L64 46 Z"/>
        <circle cx="-24" cy="142" r="9"/><circle cx="24" cy="142" r="9"/>
        <circle cx="-24" cy="192" r="9"/><circle cx="24" cy="192" r="9"/>
        <!-- Grand wooden ship's wheel in foreground -->
        ${spokedWheel(0, 212, 138, 8)}
        <circle cx="0" cy="212" r="112" fill="none"/>
        <!-- Paws gripping wheel -->
        <ellipse cx="-122" cy="158" rx="34" ry="26" transform="rotate(-28 -122 158)"/>
        <ellipse cx="122" cy="158" rx="34" ry="26" transform="rotate(28 122 158)"/>
      </g>
    `)
  },
  {
    id: 'ocean-pirate-cat',
    category: 'ocean',
    title: 'Explorer Cat & Coral Map',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${bubbleTrail([[145,140,26],[215,205,14],[1045,165,24],[975,235,16]])}
      ${oceanBed(715)}
      <!-- Steep rocky reef ledge on left & coral canyon right -->
      <path d="M14 505 L280 515 L445 645 L495 826 L14 826 Z"/>
      ${coralFan(92, 508, 1.0, false)}${coralFan(1055, 712, 1.25, true)}
      ${kelpStalk(932, 718, 340, false)}${kelpStalk(1118, 725, 290, true)}
      <!-- Sunken lantern glowing on reef -->
      <g transform="translate(820,628)">
        <rect x="-26" y="-56" width="52" height="14" rx="4"/>
        <rect x="-32" y="-42" width="64" height="68" rx="8"/>
        <rect x="-38" y="26" width="76" height="14" rx="4"/>
        <path d="M0 -24 Q-16 -2 0 12 Q16 -2 0 -24 Z"/>
      </g>
      <!-- Playful crab foreground -->
      <g transform="translate(650,745)">
        <ellipse cx="0" cy="0" rx="52" ry="30"/>
        <path d="M-42 -12 L-72 -46 Q-92 -66 -74 -26 Z"/><path d="M42 -12 L72 -46 Q92 -66 74 -26 Z"/>
        <line x1="-22" y1="-26" x2="-28" y2="-48"/><circle cx="-28" cy="-52" r="8"/>
        <line x1="22" y1="-26" x2="28" y2="-48"/><circle cx="28" cy="-52" r="8"/>
      </g>
      <!-- Explorer cat perched on rocky ledge with spyglass & unfurled map -->
      <g transform="translate(385,372)">
        <!-- Curvy tail -->
        <path d="M-112 195 C-222 185 -236 62 -164 46 C-138 40 -132 76 -160 88" fill="none" stroke-width="30"/>
        <path d="M-112 195 C-222 185 -236 62 -164 46 C-138 40 -132 76 -160 88" fill="none" stroke="#FFFFFF" stroke-width="16"/>
        <!-- Boots & coat -->
        <rect x="-66" y="218" width="54" height="92" rx="18"/><rect x="16" y="218" width="54" height="92" rx="18"/>
        <path d="M-92 66 L92 66 L116 232 L-116 232 Z"/>
        ${patternStrip(-98, 162, 196, 26, 'stripes', 7)}
        <!-- Head, cat ears, bandana, eyepatch -->
        <polygon points="-86,-72 -106,-172 -18,-118"/><polygon points="86,-72 106,-172 18,-118"/>
        <ellipse cx="0" cy="-16" rx="108" ry="88"/>
        <path d="M-108 -34 Q0 -132 108 -34 Q0 -76 -108 -34 Z"/>
        <line x1="-102" y1="-36" x2="102" y2="-16" stroke-width="6"/>
        <circle cx="-38" cy="-20" r="22" fill="${INK}" stroke="none"/>
        <circle cx="40" cy="-18" r="12" fill="${INK}" stroke="none"/>
        <circle cx="44" cy="-23" r="4" fill="#FFFFFF" stroke="none"/>
        <ellipse cx="0" cy="14" rx="12" ry="8" fill="${INK}" stroke="none"/>
        <path d="M-24 28 Q0 48 24 28" fill="none" stroke-width="5"/>
        <!-- Raised arm holding brass spyglass -->
        <path d="M84 88 L206 38" fill="none" stroke-width="34"/>
        <path d="M84 88 L206 38" fill="none" stroke="#FFFFFF" stroke-width="20"/>
        <g transform="translate(262,14) rotate(-22)">
          <rect x="-54" y="-16" width="52" height="32" rx="4"/><rect x="-2" y="-22" width="56" height="44" rx="6"/>
          <ellipse cx="56" cy="0" rx="10" ry="24"/>
        </g>
      </g>
      <!-- Giant unfurled treasure map floating/held upper-right -->
      <g transform="translate(795,280) rotate(5)">
        <rect x="-120" y="-92" width="240" height="184" rx="10"/>
        <rect x="-132" y="-102" width="26" height="204" rx="12"/>
        <rect x="106" y="-102" width="26" height="204" rx="12"/>
        <path d="M-76 48 Q-20 8 24 38 T76 -42" fill="none" stroke-dasharray="10 10" stroke-width="5"/>
        <path d="M62 -56 L90 -28 M90 -56 L62 -28" stroke-width="7"/>
        <circle cx="-68" cy="-38" r="22"/>
      </g>
      ${angelfish(172, 275, 0.85, false)}
    `)
  },
  {
    id: 'ocean-penguin-medic',
    category: 'ocean',
    title: 'Penguin Medic Reef Clinic',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${bubbleTrail([[140,145,24],[210,205,12],[1050,155,26],[965,220,16]])}
      ${oceanBed(710)}
      ${kelpStalk(92, 720, 320, false)}${kelpStalk(1108, 720, 310, true)}
      <!-- Cozy coral apothecary shelf on right -->
      <path d="M848 250 L1052 250 M848 360 L1052 360" stroke-width="10"/>
      <rect x="875" y="182" width="38" height="68" rx="8"/><rect x="884" y="168" width="20" height="14"/>
      <circle cx="964" cy="216" r="30"/><rect x="954" y="176" width="20" height="14"/>
      <polygon points="1008,250 1028,184 1048,250"/>
      <rect x="886" y="294" width="44" height="66" rx="10"/><rect x="958" y="302" width="70" height="58" rx="10"/>
      <!-- Kelp-bed clinic table center-right -->
      <rect x="615" y="545" width="340" height="34" rx="12"/>
      <rect x="652" y="579" width="26" height="140"/><rect x="892" y="579" width="26" height="140"/>
      <!-- Smiling baby sea otter patient with bandaged flipper -->
      <g transform="translate(788,496)">
        <ellipse cx="-68" cy="18" rx="56" ry="26" transform="rotate(-12 -68 18)"/>
        <ellipse cx="0" cy="0" rx="88" ry="44"/>
        <circle cx="88" cy="-22" r="46"/>
        <circle cx="56" cy="-58" r="14"/><circle cx="116" cy="-56" r="14"/>
        ${happyEyes(88, -26, 16, 6, false)}
        <ellipse cx="88" cy="-8" rx="9" ry="6" fill="${INK}" stroke="none"/>
        <!-- Crossed bandage wrap on flipper -->
        <rect x="-18" y="18" width="44" height="22" rx="8"/>
        <line x1="-2" y1="22" x2="10" y2="36"/><line x1="10" y1="22" x2="-2" y2="36"/>
      </g>
      <!-- Penguin medic hero on left with nurse cap & medical kit -->
      <g transform="translate(362,482)">
        <ellipse cx="-52" cy="222" rx="54" ry="22"/><ellipse cx="52" cy="222" rx="54" ry="22"/>
        <ellipse cx="0" cy="52" rx="134" ry="172"/>
        <ellipse cx="0" cy="84" rx="92" ry="126"/>
        <ellipse cx="-142" cy="48" rx="34" ry="88" transform="rotate(24 -142 48)"/>
        <ellipse cx="144" cy="24" rx="34" ry="86" transform="rotate(-54 144 24)"/>
        <circle cx="0" cy="-148" r="98"/>
        <!-- Medic cap with emblem cross -->
        <path d="M-86 -208 L-68 -278 L68 -278 L86 -208 Z"/>
        <rect x="-10" y="-264" width="20" height="44"/><rect x="-22" y="-252" width="44" height="20"/>
        ${happyEyes(0, -148, 34, 11, false)}
        <path d="M-28 -124 Q0 -136 28 -124 Q0 -84 -28 -124 Z"/>
        <!-- Striped scarf -->
        <path d="M-76 -62 Q0 -38 76 -62 L76 -36 Q0 -12 -76 -36 Z"/>
      </g>
      <!-- Open medical kit foreground -->
      <rect x="495" y="655" width="166" height="114" rx="18"/>
      <path d="M542 655 L542 622 L614 622 L614 655" fill="none" stroke-width="10"/>
      <rect x="566" y="678" width="24" height="68" rx="5"/><rect x="544" y="700" width="68" height="24" rx="5"/>
      ${nautilusSpiral(210, 760, 44)}${coralFan(1015, 725, 0.9, true)}
      ${angelfish(185, 295, 0.85, false)}
    `)
  },
  {
    id: 'ocean-bunny-sub',
    category: 'ocean',
    title: 'Bunny Mini Submarine',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${bubbleTrail([[120,180,22],[185,120,14],[1100,150,24],[1025,220,16],[140,470,18],[240,560,12]])}
      ${oceanBed(724)}
      ${kelpStalk(92, 735, 390, false)}${kelpStalk(1108, 735, 380, true)}
      <!-- School of patterned angelfish -->
      ${angelfish(975, 240, 0.72, true)}${angelfish(1055, 315, 0.56, true)}${angelfish(945, 378, 0.62, true)}
      <!-- Mechanical grabber claw arm front -->
      <path d="M895 492 L1005 552 L1068 518" fill="none" stroke-width="18"/>
      <path d="M895 492 L1005 552 L1068 518" fill="none" stroke="#FFFFFF" stroke-width="8"/>
      <path d="M1066 518 L1112 486 M1066 518 L1112 548" stroke-width="10"/>
      <circle cx="1005" cy="552" r="14"/>
      <!-- Spinning rear propeller -->
      <rect x="195" y="422" width="76" height="44" rx="12"/>
      <ellipse cx="186" cy="390" rx="18" ry="52"/><ellipse cx="186" cy="498" rx="18" ry="52"/>
      <!-- Sleek paneled submarine hull -->
      <path d="M518 286 L518 205 L618 205 L652 286 Z"/>
      <rect x="556" y="142" width="22" height="64"/><path d="M556 142 L614 142 L614 166 L556 166 Z"/>
      <path d="M262 444 C262 272 938 272 938 446 C938 612 262 612 262 444 Z"/>
      ${patternStrip(308, 494, 594, 28, 'diamonds', 12)}
      <!-- Riveted hull portholes -->
      <circle cx="386" cy="412" r="46"/><circle cx="386" cy="412" r="30"/>
      <circle cx="848" cy="412" r="24"/>
      <!-- Glass canopy cockpit with goggle-wearing bunny engineer! -->
      <path d="M468 416 A156 142 0 0 1 780 416 Z"/>
      <g transform="translate(624,376)">
        <ellipse cx="-26" cy="-78" rx="16" ry="48" transform="rotate(-14 -26 -78)"/>
        <ellipse cx="26" cy="-78" rx="16" ry="48" transform="rotate(14 26 -78)"/>
        <circle cx="0" cy="-12" r="54"/>
        <!-- Engineer goggles on forehead -->
        <rect x="-42" y="-56" width="36" height="24" rx="10"/><rect x="6" y="-56" width="36" height="24" rx="10"/>
        ${happyEyes(0, -10, 18, 7, false)}
        <path d="M-14 10 Q0 24 14 10" fill="none" stroke-width="4.5"/>
        <!-- Control levers -->
        <line x1="-68" y1="38" x2="-82" y2="8" stroke-width="5"/><circle cx="-82" cy="4" r="8"/>
        <line x1="68" y1="38" x2="82" y2="8" stroke-width="5"/><circle cx="82" cy="4" r="8"/>
      </g>
      <!-- Headlight beams & seabed coral -->
      <path d="M936 446 L1120 398 L1120 494 Z" fill="none" stroke-dasharray="10 10" stroke-width="4"/>
      ${coralFan(272, 742, 0.95, false)}${seaAnemone(568, 774, 54)}${nautilusSpiral(815, 768, 48)}
    `)
  },
  {
    id: 'ocean-octopus-prof',
    category: 'ocean',
    title: 'Octopus Professor Library',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Arched underwater library cavern framing -->
      <path d="M14 745 L14 14 L1186 14 L1186 745 L1035 745 L1035 285 C1035 62 165 62 165 285 L165 745 Z"/>
      <!-- Embedded coral bookshelves on both cavern walls -->
      <rect x="44" y="295" width="108" height="310" rx="8"/>
      <line x1="44" y1="398" x2="152" y2="398"/><line x1="44" y1="502" x2="152" y2="502"/>
      ${[0,1,2].map(r=>[0,1,2,3].map(b=>`<rect x="${52+b*24}" y="${336+r*103}" width="18" height="${62-b*4}" rx="2"/>`).join('')).join('')}
      <rect x="1048" y="295" width="108" height="310" rx="8"/>
      <line x1="1048" y1="398" x2="1156" y2="398"/><line x1="1048" y1="502" x2="1156" y2="502"/>
      ${[0,1,2].map(r=>[0,1,2,3].map(b=>`<rect x="${1056+b*24}" y="${336+r*103}" width="18" height="${58+(b%2)*8}" rx="2"/>`).join('')).join('')}
      ${oceanBed(735)}
      ${bubbleTrail([[310,165,18],[885,155,20],[600,98,14]])}
      <!-- Eight expressive curling tentacles holding library items! -->
      <path d="M458 430 C320 448 242 542 292 612 C328 658 378 606 346 572 C368 530 434 498 486 482 Z"/>
      <path d="M742 430 C880 448 958 542 908 612 C872 658 822 606 854 572 C832 530 766 498 714 482 Z"/>
      <path d="M498 468 C408 552 385 688 455 724 C508 748 536 688 504 646 C498 592 528 532 552 486 Z"/>
      <path d="M702 468 C792 552 815 688 745 724 C692 748 664 688 696 646 C702 592 672 532 648 486 Z"/>
      <path d="M472 372 C350 318 282 332 272 288 C294 268 352 284 486 342 Z"/>
      <path d="M728 372 C850 318 918 332 928 288 C906 268 848 284 714 342 Z"/>
      <!-- Held items: magnifying glass left, glowing jelly jar right, scroll & book stack -->
      <circle cx="248" cy="245" r="46"/><circle cx="248" cy="245" r="32"/>
      <line x1="278" y1="276" x2="318" y2="316" stroke-width="10"/>
      <rect x="912" y="212" width="66" height="86" rx="14"/><rect x="920" y="196" width="50" height="16" rx="4"/>
      <path d="M926 254 C926 226 964 226 964 254 Z"/>
      <line x1="934" y1="254" x2="932" y2="278"/><line x1="946" y1="254" x2="948" y2="282"/><line x1="956" y1="254" x2="958" y2="276"/>
      <rect x="218" y="618" width="126" height="28" rx="6"/><rect x="228" y="590" width="110" height="28" rx="6"/>
      <rect x="855" y="608" width="122" height="32" rx="8"/><circle cx="855" cy="624" r="16"/><circle cx="977" cy="624" r="16"/>
      <!-- Wise bespectacled octopus professor head -->
      <ellipse cx="600" cy="316" rx="158" ry="146"/>
      ${mandalaRing(600, 224, 18, 42, 8, false)}
      <!-- Graduation/explorer mortar cap -->
      <polygon points="482,196 600,152 718,196 600,236"/>
      <line x1="718" y1="196" x2="736" y2="254" stroke-width="5"/><circle cx="736" cy="260" r="9"/>
      <!-- Round spectacles & bowtie -->
      <circle cx="536" cy="322" r="42"/><circle cx="664" cy="322" r="42"/>
      <line x1="578" y1="322" x2="622" y2="322" stroke-width="6"/>
      ${happyEyes(600, 322, 64, 12, false)}
      <path d="M566 392 Q600 422 634 392" fill="none" stroke-width="5.5"/>
      <polygon points="552,448 600,468 552,488"/><polygon points="648,448 600,468 648,488"/>
      <circle cx="600" cy="468" r="14"/>
      ${nautilusSpiral(600, 770, 48)}${coralFan(135, 745, 0.9, false)}${coralFan(1065, 745, 0.9, true)}
    `)
  },
  {
    id: 'ocean-veggie-buddies',
    category: 'ocean',
    title: 'Submarine Galley Kitchen',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Round submarine galley portholes -->
      <circle cx="215" cy="182" r="88"/><circle cx="215" cy="182" r="68"/>
      ${angelfish(210, 185, 0.56, false)}
      <circle cx="985" cy="182" r="88"/><circle cx="985" cy="182" r="68"/>
      ${angelfish(988, 184, 0.56, true)}
      <!-- Hanging copper pots & ladles rack -->
      <line x1="360" y1="126" x2="840" y2="126" stroke-width="8"/>
      <line x1="435" y1="126" x2="435" y2="188"/><circle cx="435" cy="212" r="28"/>
      <line x1="540" y1="126" x2="540" y2="205"/><path d="M510 205 L570 205 L562 248 L518 248 Z"/>
      <line x1="655" y1="126" x2="655" y2="195"/><rect x="646" y="195" width="18" height="58" rx="6"/>
      <line x1="760" y1="126" x2="760" y2="190"/><circle cx="760" cy="216" r="30"/>
      <!-- Checkered kitchen floor -->
      ${tileFloor(14, 588, 1172, 238, 12, 3)}
      <!-- Central galley stove counter -->
      <rect x="112" y="518" width="976" height="46" rx="10"/>
      <rect x="136" y="564" width="928" height="198" rx="14"/>
      ${patternStrip(156, 616, 888, 36, 'diamonds', 14)}
      <!-- Big bubbling kelp soup pot left -->
      <rect x="200" y="420" width="150" height="100" rx="14"/>
      <ellipse cx="275" cy="420" rx="75" ry="18"/>
      ${bubbleTrail([[248,376,16],[286,356,22],[318,382,12],[268,318,14]])}
      <!-- Trio of distinct smiling sea-veggie chef buddies! -->
      <!-- 1. Turnip Chef -->
      <g transform="translate(465,422)">
        <path d="M-32 -128 C-56 -178 -14 -192 0 -144 C14 -192 56 -178 32 -128 Z"/>
        <ellipse cx="0" cy="-22" rx="76" ry="88"/>
        <rect x="-46" y="-128" width="92" height="44" rx="10"/>
        <circle cx="-32" cy="-136" r="24"/><circle cx="0" cy="-148" r="28"/><circle cx="32" cy="-136" r="24"/>
        ${happyEyes(0, -28, 24, 8, false)}
        <path d="M-18 -6 Q0 12 18 -6" fill="none" stroke-width="4.5"/>
      </g>
      <!-- 2. Radish Baker -->
      <g transform="translate(650,432)">
        <path d="M-24 -100 C-56 -156 -8 -168 0 -116 C8 -168 56 -156 24 -100 Z"/>
        <ellipse cx="0" cy="-14" rx="68" ry="78"/>
        ${happyEyes(0, -22, 20, 7.5, false)}
        <path d="M-16 -2 Q0 14 16 -2" fill="none" stroke-width="4.5"/>
      </g>
      <!-- 3. Pea-pod Helper holding spoon -->
      <g transform="translate(822,438)">
        <ellipse cx="0" cy="-20" rx="54" ry="84" transform="rotate(-10 0 -20)"/>
        <circle cx="-4" cy="-64" r="26"/><circle cx="4" cy="-12" r="28"/><circle cx="12" cy="40" r="24"/>
        ${happyEyes(-4, -66, 9, 3.8, false)}
        ${happyEyes(4, -14, 10, 4, false)}
      </g>
      <!-- Tiered sea-cupcake tray right counter -->
      <rect x="920" y="420" width="124" height="98" rx="10"/>
      <path d="M936 420 L954 366 L1010 366 L1028 420 Z"/>
      <path d="M928 368 C924 328 966 312 982 328 C998 312 1040 328 1036 368 Z"/>
      <circle cx="982" cy="306" r="14"/>
    `)
  },
  {
    id: 'ocean-manta-sub',
    category: 'ocean',
    title: 'Manta Glider Reef Canyon',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Sunlit ocean surface waves + leaping dolphins -->
      <path d="M14 152 Q120 112 226 152 T438 152 T650 152 T862 152 T1074 152 L1186 144 L1186 14 L14 14 Z"/>
      <path d="M210 132 C250 48 345 48 386 128 C345 104 265 104 210 132 Z"/>
      <polygon points="376,118 408,92 396,124 416,144 378,132"/>
      <path d="M770 138 C808 58 900 58 942 134 C900 112 820 112 770 138 Z"/>
      ${bubbleTrail([[145,260,18],[195,335,12],[1055,270,22],[985,355,14]])}
      <!-- Rocky canyon walls flanking deep ocean -->
      <path d="M14 295 L220 355 L340 620 L380 826 L14 826 Z"/>
      <path d="M1186 285 L985 365 L865 615 L815 826 L1186 826 Z"/>
      ${coralFan(152, 545, 1.1, false)}${coralFan(1052, 560, 1.15, true)}
      ${oceanBed(735)}
      <!-- Giant open pearl clam & brain coral below -->
      <path d="M445 735 C445 628 605 628 605 735 Q525 768 445 735 Z"/>
      ${[0,1,2,3,4].map(i=>`<line x1="${465+i*30}" y1="738" x2="${490+i*18}" y2="652"/>`).join('')}
      <circle cx="525" cy="706" r="28"/>
      ${seaAnemone(725, 765, 56)}${nautilusSpiral(305, 772, 48)}
      <!-- Sleek paneled Manta-Ray Explorer Glider Sub zooming diagonally! -->
      <g transform="translate(595,418) rotate(-8)">
        <path d="M-292 0 C-170 -168 65 -186 204 -96 C320 -106 436 -56 462 0 C436 56 320 106 204 96 C65 186 -170 168 -292 0 Z"/>
        <path d="M-282 -14 L-418 -36 L-318 28 Z"/>
        <!-- Sweeping armored wing fins -->
        <path d="M-76 -108 C-128 -238 14 -248 92 -128 Z"/>
        <path d="M-76 108 C-128 238 14 248 92 128 Z"/>
        <!-- Wing geometric racing panels -->
        <path d="M-192 0 L-62 -56 L82 -44 L-12 0 L82 44 L-62 56 Z"/>
        <!-- Curved panoramic cockpit canopy -->
        <path d="M126 -38 A106 62 0 0 1 322 0 Q218 42 126 14 Z"/>
        <line x1="202" y1="-44" x2="202" y2="28" stroke-width="4.5"/>
        <line x1="262" y1="-34" x2="262" y2="22" stroke-width="4.5"/>
        <!-- Turbine vents -->
        <circle cx="-118" cy="0" r="36"/><circle cx="-118" cy="0" r="18"/>
        <circle cx="386" cy="0" r="16"/>
      </g>
    `)
  },
  {
    id: 'ocean-turtle-rescue',
    category: 'ocean',
    title: 'Mosaic Sea Turtle Family',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${bubbleTrail([[145,145,26],[215,215,14],[1065,165,28],[980,235,16],[600,85,18]])}
      ${oceanBed(718)}
      ${kelpStalk(92, 728, 360, false)}${kelpStalk(195, 738, 220, true)}
      ${kelpStalk(1108, 728, 345, true)}${coralFan(980, 725, 1.0, true)}
      <!-- Mama Sea Turtle with ornate mosaic geometric shell -->
      <g transform="translate(505,408)">
        <ellipse cx="-122" cy="96" rx="74" ry="34" transform="rotate(34 -122 96)"/>
        <ellipse cx="106" cy="96" rx="94" ry="40" transform="rotate(-30 106 96)"/>
        <ellipse cx="-192" cy="-2" rx="48" ry="24" transform="rotate(-22 -192 -2)"/>
        <!-- Dome shell filled with geometric hexagons/mandala -->
        <path d="M-205 16 C-205 -186 205 -186 205 16 C205 92 -205 92 -205 16 Z"/>
        <polygon points="0,-108 72,-66 72,-2 0,38 -72,-2 -72,-66"/>
        <polygon points="0,-78 44,-52 44,-14 0,12 -44,-14 -44,-52"/>
        <line x1="0" y1="-108" x2="0" y2="-160"/>
        <line x1="-72" y1="-66" x2="-142" y2="-104"/>
        <line x1="72" y1="-66" x2="142" y2="-104"/>
        <line x1="-72" y1="-2" x2="-172" y2="18"/>
        <line x1="72" y1="-2" x2="172" y2="18"/>
        <line x1="0" y1="38" x2="0" y2="76"/>
        <!-- Friendly smiling head -->
        <path d="M168 -16 C272 -62 365 -38 365 20 C365 72 268 78 190 42 Z"/>
        <circle cx="304" cy="2" r="13" fill="${INK}" stroke="none"/>
        <circle cx="309" cy="-3" r="4.5" fill="#FFFFFF" stroke="none"/>
        <path d="M298 34 Q326 48 348 28" fill="none" stroke-width="5"/>
      </g>
      <!-- Three distinct baby hatchlings swimming around! -->
      <g transform="translate(945,248) rotate(-10)">
        <ellipse cx="0" cy="0" rx="68" ry="42"/><polygon points="0,-24 26,0 0,24 -26,0"/>
        <circle cx="84" cy="-6" r="28"/><circle cx="92" cy="-12" r="6" fill="${INK}" stroke="none"/>
        <ellipse cx="-26" cy="40" rx="26" ry="12" transform="rotate(20 -26 40)"/>
      </g>
      <g transform="translate(268,238) rotate(8)">
        <ellipse cx="0" cy="0" rx="60" ry="38"/><polygon points="0,-20 22,0 0,20 -22,0"/>
        <circle cx="76" cy="-4" r="26"/><circle cx="82" cy="-10" r="5.5" fill="${INK}" stroke="none"/>
        <ellipse cx="-24" cy="36" rx="24" ry="11" transform="rotate(20 -24 36)"/>
      </g>
      <g transform="translate(925,525) rotate(12)">
        <ellipse cx="0" cy="0" rx="56" ry="36"/><polygon points="0,-18 20,0 0,18 -20,0"/>
        <circle cx="72" cy="-4" r="24"/><circle cx="78" cy="-10" r="5" fill="${INK}" stroke="none"/>
        <ellipse cx="-22" cy="34" rx="22" ry="10" transform="rotate(20 -22 34)"/>
      </g>
      <!-- Two ribbed scallop shells & cute seahorse -->
      ${nautilusSpiral(395, 768, 44)}${seaAnemone(688, 774, 48)}
    `)
  },
  {
    id: 'ocean-narwhal-friends',
    category: 'ocean',
    title: 'Narwhal & Arctic Ice Floes',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Crystalline arctic icebergs & hanging icicles along top -->
      <path d="M14 14 L1186 14 L1186 155 L1120 198 L1060 132 L985 210 L902 128 L790 165 L690 112 L590 185 L495 118 L390 175 L270 120 L160 195 L82 130 L14 175 Z"/>
      ${[160,390,590,790,985].map(x=>`<line x1="${x}" y1="14" x2="${x}" y2="120" stroke-width="3.5"/>`).join('')}
      <!-- Geometric snowflake bubbles -->
      ${[[150,295,22],[565,245,18],[1055,275,24]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/><path d="M${x-r*0.6} ${y} L${x+r*0.6} ${y} M${x} ${y-r*0.6} L${x} ${y+r*0.6}" stroke-width="3"/>`).join('')}
      ${oceanBed(738)}
      <!-- Playful smiling Narwhal swimming diagonally upward -->
      <g transform="translate(505,456) rotate(-10)">
        <path d="M-265 0 L-365 -64 L-326 0 L-365 64 Z"/>
        <!-- Spiraled tusk -->
        <path d="M238 -42 L485 -112 L252 -10 Z"/>
        ${[0,1,2,3,4].map(i=>`<line x1="${278+i*36}" y1="${-54-i*10}" x2="${290+i*36}" y2="${-24-i*12}" stroke-width="4"/>`).join('')}
        <ellipse cx="0" cy="0" rx="268" ry="122"/>
        <!-- Belly contour & polka spots -->
        <path d="M-168 68 Q0 112 168 68" fill="none" stroke-width="5"/>
        <circle cx="-110" cy="-42" r="18"/><circle cx="-35" cy="-64" r="24"/><circle cx="52" cy="-48" r="16"/>
        <ellipse cx="-18" cy="86" rx="76" ry="28" transform="rotate(-18 -18 86)"/>
        <circle cx="178" cy="-22" r="14" fill="${INK}" stroke="none"/>
        <circle cx="183" cy="-27" r="5" fill="#FFFFFF" stroke="none"/>
        <path d="M174 20 Q208 42 238 16" fill="none" stroke-width="5.5"/>
      </g>
      <!-- Two graceful frilly-tentacled jellyfish right & bottom-left -->
      <g transform="translate(972,462)">
        <path d="M-76 30 C-76 -68 76 -68 76 30 Q38 48 0 30 Q-38 48 -76 30 Z"/>
        <circle cx="-32" cy="-8" r="12"/><circle cx="32" cy="-8" r="12"/><circle cx="0" cy="-24" r="10"/>
        <path d="M-46 36 Q-64 92 -38 142 Q-20 185 -46 218 M0 34 Q18 96 -6 150 Q-20 192 8 228 M46 36 Q64 90 36 146 Q20 182 46 214" fill="none" stroke-width="6"/>
        ${happyEyes(0, 6, 18, 6, false)}
      </g>
      <!-- Diving arctic puffin upper right -->
      <g transform="translate(888,242)">
        <ellipse cx="0" cy="0" rx="48" ry="26" transform="rotate(24 0 0)"/>
        <polygon points="40,12 74,24 38,34"/>
        <path d="M-12 -18 Q-36 -56 2 -36"/>
        <circle cx="28" cy="4" r="5" fill="${INK}" stroke="none"/>
      </g>
      ${coralFan(165, 745, 0.95, false)}${nautilusSpiral(655, 774, 42)}${angelfish(240, 635, 0.65, false)}
    `)
  }
];
