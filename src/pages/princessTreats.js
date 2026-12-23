// 10 uniquely composed, richly detailed Princess & Treats coloring pages.
// Intricate gowns, confectionery piping, ornate flat-lays, and fairytale scenes!

import {
  INK, wrapRichSvg, mandalaRing, patternStrip, roseBloom, tulipFlower, sunflowerBloom,
  fernCluster, scallopGrid, brickCourses, buntingArch, ornateLantern, tileFloor,
  stainedGlassArch, happyEyes, puffyCloud, coralFan, nautilusSpiral
} from './ornamentHelpers.js';

export const PRINCESS_TREAT_PAGES = [
  {
    id: 'treat-princess',
    category: 'princess-treats',
    title: 'Balcony Rose Princess',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Distant castle spires & rolling horizon -->
      <path d="M14 432 Q340 375 600 412 T1186 385 L1186 826 L14 826 Z"/>
      <rect x="920" y="218" width="96" height="195"/><polygon points="902,218 968,118 1034,218"/>
      <rect x="1035" y="268" width="68" height="145"/><polygon points="1024,268 1069,192 1114,268"/>
      <!-- Draped royal curtains framing balcony -->
      <path d="M14 14 L250 14 Q165 215 190 540 L14 540 Z"/>
      <path d="M1186 14 L950 14 Q1035 215 1010 540 L1186 540 Z"/>
      <!-- Grand stone palace balustrade -->
      <rect x="14" y="512" width="1172" height="28" rx="6"/>
      ${Array.from({length:12},(_,i)=>`<rect x="${58+i*98}" y="540" width="26" height="96" rx="6"/>`).join('')}
      <rect x="14" y="636" width="1172" height="190"/>
      ${tileFloor(14, 636, 1172, 190, 12, 3)}
      <!-- Two songbirds perched on stone rail -->
      <g transform="translate(268,488)"><ellipse cx="0" cy="0" rx="28" ry="18"/><circle cx="24" cy="-16" r="14"/><polygon points="36,-18 52,-12 36,-6"/></g>
      <g transform="translate(932,488)"><ellipse cx="0" cy="0" rx="28" ry="18"/><circle cx="-24" cy="-16" r="14"/><polygon points="-36,-18 -52,-12 -36,-6"/></g>
      <!-- Hero Storybook Princess in ornate diamond-paneled gown holding rose bouquet -->
      <g transform="translate(600,455)">
        <!-- Flowing ballgown with lace tiers & diamond strip -->
        <path d="M-86 -24 L86 -24 L258 312 Q0 368 -258 312 Z"/>
        <path d="M-136 104 Q0 156 136 104" fill="none" stroke-width="6"/>
        <path d="M-188 216 Q-94 178 0 216 Q94 178 188 216" fill="none" stroke-width="6"/>
        ${patternStrip(-166, 224, 332, 38, 'diamonds', 8)}
        ${patternStrip(-122, 114, 244, 30, 'hearts', 6)}
        <!-- Puffy sleeves & bouquet -->
        <circle cx="-102" cy="-20" r="42"/><circle cx="102" cy="-20" r="42"/>
        <path d="M-126 0 L-172 68 L-84 96" fill="none" stroke-width="26"/>
        <path d="M-126 0 L-172 68 L-84 96" fill="none" stroke="#FFFFFF" stroke-width="14"/>
        <path d="M126 0 L198 -68" fill="none" stroke-width="26"/>
        <path d="M126 0 L198 -68" fill="none" stroke="#FFFFFF" stroke-width="14"/>
        <line x1="202" y1="-72" x2="256" y2="-168" stroke-width="7"/>
        <polygon points="268,-212 280,-182 312,-178 288,-158 294,-128 268,-144 242,-128 248,-158 224,-178 256,-182"/>
        <!-- Rose bouquet cradled left -->
        <polygon points="-136,144 -68,144 -102,226"/>
        ${roseBloom(-128, 122, 18)}${roseBloom(-98, 108, 20)}${roseBloom(-72, 126, 17)}
        <!-- Flowing hair, crown, smiling face -->
        <path d="M-132 -84 C-166 -224 -94 -304 0 -304 C94 -304 166 -224 132 -84 C150 -36 104 -10 0 -10 C-104 -10 -150 -36 -132 -84 Z"/>
        <circle cx="0" cy="-148" r="106"/>
        <path d="M-104 -172 Q-42 -232 0 -198 Q42 -232 104 -172 Z"/>
        <path d="M-64 -248 L-72 -316 L-28 -276 L0 -336 L28 -276 L72 -316 L64 -248 Z"/>
        <circle cx="0" cy="-274" r="10"/><circle cx="-36" cy="-266" r="8"/><circle cx="36" cy="-266" r="8"/>
        ${happyEyes(0, -144, 38, 12, true)}
        <path d="M-26 -104 Q0 -76 26 -104" fill="none" stroke-width="5.5"/>
      </g>
    `)
  },
  {
    id: 'treat-mermaid',
    category: 'princess-treats',
    title: 'Coral Throne Mermaid',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Framed kelp arches & coral garden -->
      <path d="M14 735 Q360 668 600 726 T1186 704 L1186 826 L14 826 Z"/>
      ${coralFan(115, 725, 1.35, false)}${coralFan(1085, 725, 1.35, true)}
      ${nautilusSpiral(245, 772, 48)}${nautilusSpiral(955, 772, 48)}
      <!-- Grand scalloped clam-shell coral throne behind mermaid -->
      <path d="M272 628 C252 248 424 128 538 128 C652 128 824 248 804 628 Z"/>
      ${[0,1,2,3,4,5,6].map(i=>`<path d="M${316+i*74} 628 Q${342+i*64} 388 538 136" fill="none" stroke-width="4.5"/>`).join('')}
      <!-- Mermaid Princess with braided pearl hair & scalloped scale tail -->
      <g transform="translate(538,448)">
        <path d="M62 88 C212 96 312 182 396 172 C438 114 508 98 524 136 C536 184 472 214 426 214 C470 244 504 298 462 322 C422 342 384 282 376 232 C226 254 78 206 10 144 Z"/>
        <!-- Tail scale pattern rows -->
        ${[0,1,2,3,4].map(i=>`<path d="M${122+i*54} ${118+i*18} Q${136+i*54} ${160+i*18} ${104+i*54} ${186+i*18}" fill="none" stroke-width="4"/>`).join('')}
        <path d="M-58 2 L58 2 L76 126 L-76 126 Z"/>
        <!-- Ornate shell bodice -->
        <path d="M-52 38 Q-28 2 -6 38 Q-28 56 -52 38 Z"/><path d="M6 38 Q28 2 52 38 Q28 56 6 38 Z"/>
        <!-- Waving arms -->
        <path d="M-64 18 L-148 64" fill="none" stroke-width="26"/>
        <path d="M-64 18 L-148 64" fill="none" stroke="#FFFFFF" stroke-width="14"/>
        <path d="M64 18 L156 -24" fill="none" stroke-width="26"/>
        <path d="M64 18 L156 -24" fill="none" stroke="#FFFFFF" stroke-width="14"/>
        <!-- Braided hair studded with pearls -->
        <path d="M-136 -38 C-166 -212 -64 -268 0 -268 C88 -268 148 -202 122 -52 C146 -4 68 8 0 -16 C-68 8 -144 4 -136 -38 Z"/>
        <circle cx="0" cy="-126" r="98"/>
        <circle cx="-110" cy="-94" r="14"/><circle cx="-122" cy="-54" r="14"/><circle cx="114" cy="-84" r="14"/>
        <!-- Pearl tiara -->
        <path d="M-52 -218 L-42 -266 L0 -238 L42 -266 L52 -218 Z"/>
        ${happyEyes(0, -124, 34, 12, true)}
        <path d="M-24 -86 Q0 -62 24 -86" fill="none" stroke-width="5"/>
      </g>
      <!-- Cute seahorses flanking throne -->
      ${[[215,320,1],[945,295,-1]].map(([x,y,d])=>`<g transform="translate(${x},${y}) scale(${d},1)"><path d="M0 -64 C32 -64 36 -22 14 -12 C42 18 32 76 0 92 C-22 104 -18 136 8 128 C28 122 22 96 4 98" fill="none" stroke-width="18"/><path d="M0 -64 C32 -64 36 -22 14 -12 C42 18 32 76 0 92" fill="none" stroke="#FFFFFF" stroke-width="9"/><polygon points="24,-46 58,-38 24,-30"/><circle cx="8" cy="-46" r="4.5" fill="${INK}" stroke="none"/></g>`).join('')}
    `)
  },
  {
    id: 'treat-tiara-wand',
    category: 'princess-treats',
    title: 'Royal Vanity Jewels',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      <!-- Ornate lace doily centerpiece on royal vanity tabletop -->
      <ellipse cx="600" cy="436" rx="512" ry="332"/>
      ${mandalaRing(600, 436, 360, 428, 28, false)}
      <ellipse cx="600" cy="436" rx="368" ry="236"/>
      <!-- Filigree jeweled tiara top-center -->
      <g transform="translate(600,256)">
        <path d="M-196 68 L-212 -46 L-122 16 L-82 -82 L-34 6 L0 -122 L34 6 L82 -82 L122 16 L212 -46 L196 68 Z"/>
        <rect x="-196" y="68" width="392" height="32" rx="10"/>
        ${[-140,-70,0,70,140].map(x=>`<circle cx="${x}" cy="84" r="10"/>`).join('')}
        <polygon points="0,-68 18,-36 0,-4 -18,-36"/>
        <circle cx="-82" cy="-24" r="14"/><circle cx="82" cy="-24" r="14"/>
      </g>
      <!-- Ornate antique oval hand mirror left -->
      <g transform="translate(278,448) rotate(-18)">
        <ellipse cx="0" cy="-78" rx="96" ry="126"/>
        <ellipse cx="0" cy="-78" rx="70" ry="96"/>
        <rect x="-18" y="42" width="36" height="176" rx="16"/>
        ${roseBloom(0, 62, 18)}
      </g>
      <!-- Open gemstone jewelry chest bottom-center overflowing with pearls -->
      <g transform="translate(600,568)">
        <rect x="-152" y="-16" width="304" height="132" rx="12"/>
        <path d="M-152 -16 L-126 -108 L126 -108 L152 -16 Z"/>
        ${patternStrip(-136, 18, 272, 32, 'diamonds', 7)}
        <!-- Spilling pearl necklace -->
        ${Array.from({length:12},(_,i)=>`<circle cx="${-122+i*22}" cy="${-12+Math.sin(i*0.55)*16}" r="11"/>`).join('')}
        <rect x="-24" y="60" width="48" height="34" rx="6"/>
      </g>
      <!-- Ribbon-wrapped star scepter wand diagonal right -->
      <g transform="translate(916,448) rotate(22)">
        <rect x="-16" y="-76" width="32" height="310" rx="16"/>
        ${patternStrip(-16, -24, 32, 198, 'stripes', 5)}
        <path d="M-24 -64 C-92 -106 -64 -26 -18 -46 Z"/><path d="M24 -64 C92 -106 64 -26 18 -46 Z"/>
        <polygon points="0,-228 24,-166 90,-162 40,-118 56,-54 0,-92 -56,-54 -40,-118 -90,-162 -24,-166"/>
        <circle cx="0" cy="-140" r="24"/>
      </g>
      <!-- Faceted perfume bottles & loose diamonds -->
      <rect x="330" y="622" width="76" height="86" rx="16"/><rect x="352" y="592" width="32" height="30"/><circle cx="368" cy="582" r="14"/>
      <polygon points="815,612 875,612 902,648 845,716 788,648"/>
      <line x1="788" y1="648" x2="902" y2="648"/><line x1="815" y1="612" x2="845" y2="716"/><line x1="875" y1="612" x2="845" y2="716"/>
    `)
  },
  {
    id: 'treat-ice-cream',
    category: 'princess-treats',
    title: 'Parlor Ice Cream Sundae',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Retro soda-fountain striped wallpaper & checkered counter -->
      ${patternStrip(14, 14, 1172, 575, 'stripes', 18)}
      ${tileFloor(14, 589, 1172, 237, 12, 3)}
      <!-- Two macarons & wafer jar flanking base -->
      <g transform="translate(215,645)">
        <rect x="-56" y="-44" width="112" height="32" rx="16"/><rect x="-56" y="-12" width="112" height="32" rx="16"/>
        <rect x="-46" y="-82" width="108" height="30" rx="15"/><rect x="-46" y="-52" width="108" height="24" rx="12"/>
      </g>
      <g transform="translate(975,618)">
        <rect x="-56" y="-126" width="112" height="162" rx="18"/><rect x="-46" y="-154" width="92" height="28" rx="8"/>
        <line x1="-22" y1="-108" x2="-22" y2="18"/><line x1="18" y1="-108" x2="18" y2="18"/>
      </g>
      <!-- Fluted glass sundae pedestal bowl -->
      <path d="M352 442 L848 442 C822 612 722 668 600 668 C478 668 378 612 352 442 Z"/>
      ${[420,492,564,636,708,780].map(x=>`<line x1="${x}" y1="442" x2="${600+(x-600)*0.48}" y2="660" stroke-width="4.5"/>`).join('')}
      <rect x="556" y="666" width="88" height="72" rx="12"/>
      <ellipse cx="600" cy="744" rx="146" ry="30"/>
      <!-- Wafer rolls & umbrella straw sticking out -->
      <rect x="336" y="198" width="28" height="225" rx="8" transform="rotate(-24 350 310)"/>
      <rect x="378" y="182" width="28" height="235" rx="8" transform="rotate(-14 392 299)"/>
      <line x1="782" y1="398" x2="862" y2="148" stroke-width="10"/>
      <path d="M776 168 Q862 66 942 162 Z"/>
      <!-- Five differently textured ice-cream scoops with fudge drip -->
      <circle cx="468" cy="392" r="96"/>
      <circle cx="728" cy="392" r="96"/>
      <circle cx="600" cy="356" r="108"/>
      <circle cx="516" cy="242" r="88"/>
      <circle cx="688" cy="248" r="84"/>
      <circle cx="600" cy="148" r="82"/>
      <!-- Fudge drip cap & cherry on top -->
      <path d="M518 152 C518 68 682 68 682 152 Q652 192 632 152 Q600 202 568 152 Q542 190 518 152 Z"/>
      <circle cx="600" cy="68" r="28"/>
      <path d="M604 42 Q642 10 682 24" fill="none" stroke-width="6"/>
      <!-- Cute sprinkles across scoops -->
      ${[[448,376],[492,412],[698,378],[748,408],[576,348],[632,332],[512,232],[678,242]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="24" height="10" rx="5" transform="rotate(${i*35-45} ${x+12} ${y+5})"/>`).join('')}
      ${happyEyes(600, 146, 26, 9, false)}
    `)
  },
  {
    id: 'treat-birthday-cake',
    category: 'princess-treats',
    title: 'Grand Celebration Cake',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${buntingArch(28, 66, 1172, 66, 11, 56)}
      <!-- Patterned balloons left & right -->
      <line x1="165" y1="296" x2="215" y2="575" stroke-width="5"/>
      <ellipse cx="165" cy="218" rx="68" ry="86"/>${patternStrip(102, 200, 126, 28, 'chevrons', 4)}
      <line x1="1035" y1="296" x2="985" y2="575" stroke-width="5"/>
      <ellipse cx="1035" cy="218" rx="68" ry="86"/>${patternStrip(972, 200, 126, 28, 'hearts', 4)}
      <!-- Stacked ribboned gift boxes base left & right -->
      <rect x="86" y="618" width="168" height="156" rx="10"/><rect x="156" y="618" width="28" height="156"/><rect x="86" y="684" width="168" height="24"/>
      <path d="M170 618 C132 574 114 622 170 618 C226 622 208 574 170 618 Z"/>
      <rect x="946" y="638" width="162" height="136" rx="10"/><rect x="1014" y="638" width="26" height="136"/>
      <path d="M1027 638 C988 594 974 640 1027 638 C1080 640 1066 594 1027 638 Z"/>
      <!-- Pedestal cake platter -->
      <ellipse cx="600" cy="744" rx="340" ry="38"/>
      <!-- 3-Tier elaborately piped birthday cake -->
      <rect x="336" y="558" width="528" height="178" rx="22"/>
      ${patternStrip(336, 616, 528, 48, 'diamonds', 10)}
      <path d="M336 590 Q380 622 424 590 Q468 622 512 590 Q556 622 600 590 Q644 622 688 590 Q732 622 776 590 Q820 622 864 590" fill="none" stroke-width="6"/>
      <rect x="408" y="408" width="384" height="152" rx="20"/>
      ${patternStrip(408, 466, 384, 42, 'scallops', 8)}
      <rect x="478" y="286" width="244" height="126" rx="18"/>
      ${patternStrip(478, 336, 244, 34, 'hearts', 5)}
      <!-- Piped roses along tiers -->
      ${[385,495,600,705,815].map(x=>roseBloom(x, 706, 18)).join('')}
      ${[456,600,744].map(x=>roseBloom(x, 536, 18)).join('')}
      <!-- Five striped birthday candles & glowing flames -->
      ${[508,554,600,646,692].map((x,i)=>`<rect x="${x-11}" y="${198+(i%2)*14}" width="22" height="${88-(i%2)*14}" rx="5"/><line x1="${x-11}" y1="${222+(i%2)*14}" x2="${x+11}" y2="${214+(i%2)*14}"/><line x1="${x-11}" y1="${252+(i%2)*14}" x2="${x+11}" y2="${244+(i%2)*14}"/><path d="M${x} ${188+(i%2)*14} C${x-16} ${172+(i%2)*14} ${x-6} ${140+(i%2)*14} ${x} ${136+(i%2)*14} C${x+6} ${140+(i%2)*14} ${x+16} ${172+(i%2)*14} ${x} ${188+(i%2)*14} Z"/>`).join('')}
    `)
  },
  {
    id: 'treat-donut-lollipop',
    category: 'princess-treats',
    title: 'Candy Shop Display Window',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      <!-- Scalloped candy-shop cafe awning across top -->
      <path d="M14 14 L1186 14 L1186 126 Q1122 178 1058 126 Q994 178 930 126 Q866 178 802 126 Q738 178 674 126 Q610 178 546 126 Q482 178 418 126 Q354 178 290 126 Q226 178 162 126 Q98 178 14 126 Z"/>
      ${[1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*118}" y1="14" x2="${i*118}" y2="148" stroke-width="5"/>`).join('')}
      <!-- Checkered counter -->
      ${tileFloor(14, 650, 1172, 176, 12, 3)}
      <!-- Left apothecary jar full of swirled lollipops & candy canes -->
      <rect x="86" y="458" width="186" height="218" rx="34"/>
      <rect x="116" y="424" width="126" height="36" rx="10"/>
      <g transform="translate(132,336) rotate(-14)"><rect x="-8" y="44" width="16" height="125"/><circle cx="0" cy="-8" r="56"/><path d="M0 -8 A14 14 0 0 1 14 -8 A28 28 0 0 1 -16 -8 A42 42 0 0 1 28 -8" fill="none" stroke-width="5.5"/></g>
      <g transform="translate(226,312) rotate(16)"><rect x="-8" y="44" width="16" height="150"/><circle cx="0" cy="-8" r="50"/><path d="M0 -8 A12 12 0 0 1 12 -8 A24 24 0 0 1 -14 -8 A36 36 0 0 1 24 -8" fill="none" stroke-width="5.5"/></g>
      <!-- Right apothecary jar with peppermint wheels & wrapped bonbons -->
      <rect x="928" y="478" width="186" height="198" rx="32"/>
      <rect x="958" y="444" width="126" height="36" rx="10"/>
      ${[[985,545],[1058,552],[1018,618],[968,622],[1066,626]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="28"/><path d="M${x} ${y-28} L${x} ${y+28} M${x-28} ${y} L${x+28} ${y}" stroke-width="3.5"/>`).join('')}
      <!-- Center tiered donut stand with 4 uniquely decorated donuts -->
      <ellipse cx="600" cy="708" rx="236" ry="30"/>
      <rect x="578" y="446" width="44" height="262" rx="8"/>
      <ellipse cx="600" cy="562" rx="218" ry="26"/>
      <!-- Big centerpiece smiling frosted donut on top tier -->
      <g transform="translate(600,356)">
        <circle cx="0" cy="0" r="144"/>
        <path d="M-136 0 C-112 52 -66 28 -36 74 C0 120 42 74 74 62 C108 42 132 42 136 0 C136 -96 76 -138 0 -138 C-76 -138 -136 -96 -136 0 Z"/>
        <circle cx="0" cy="0" r="46"/>
        ${[[-76,-72],[72,-68],[0,-96],[-96,0],[96,8]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="24" height="10" rx="5" transform="rotate(${i*38-30} ${x+12} ${y+5})"/>`).join('')}
        ${happyEyes(0, -68, 32, 9, false)}
      </g>
      <!-- Two smaller donuts on middle shelf -->
      ${[[468,538],[732,538]].map(([x,y])=>`<g transform="translate(${x},${y})"><circle cx="0" cy="0" r="68"/><circle cx="0" cy="0" r="24"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${(Math.cos(a*Math.PI/180)*46).toFixed(1)}" cy="${(Math.sin(a*Math.PI/180)*46).toFixed(1)}" r="7"/>`).join('')}</g>`).join('')}
      <!-- Wrapped bonbons foreground -->
      ${[[376,756],[824,756]].map(([x,y])=>`<g transform="translate(${x},${y})"><polygon points="-64,-24 -30,0 -64,24"/><polygon points="64,-24 30,0 64,24"/><ellipse cx="0" cy="0" rx="38" ry="26"/></g>`).join('')}
    `)
  },
  {
    id: 'treat-mushroom-house',
    category: 'princess-treats',
    title: 'Two-Story Toadstool Cottage',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${puffyCloud(185, 118, 0.85)}${puffyCloud(985, 116, 0.9)}
      <!-- Garden hill & cobblestone stepping path -->
      <path d="M14 606 Q360 556 600 606 T1186 582 L1186 826 L14 826 Z"/>
      <ellipse cx="600" cy="708" rx="76" ry="22"/><ellipse cx="565" cy="756" rx="86" ry="24"/><ellipse cx="635" cy="802" rx="92" ry="22"/>
      <!-- Curved chimney puffing heart smoke -->
      <path d="M775 215 L775 112 Q775 88 806 88 L832 88 L832 238 Z"/>
      <path d="M824 62 C808 42 826 24 842 42 C858 24 876 42 860 62 L842 78 Z"/>
      <!-- Two-story tapered mushroom stem walls -->
      <path d="M402 418 L798 418 C816 558 846 628 860 688 L340 688 C354 628 384 558 402 418 Z"/>
      ${brickCourses(392, 608, 416, 80, 3, 6)}
      <!-- Giant polka-dot mushroom cap roof with scalloped overhang -->
      <path d="M222 436 C222 142 978 142 978 436 Q856 474 734 436 Q600 478 466 436 Q344 474 222 436 Z"/>
      ${[[408,292,44],[588,218,54],[778,302,42],[338,378,30],[862,386,28],[625,356,34]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}
      <!-- Upper round dormer window & arched wooden door -->
      <circle cx="600" cy="496" r="46"/><circle cx="600" cy="496" r="34"/>
      <line x1="600" y1="462" x2="600" y2="530"/><line x1="566" y1="496" x2="634" y2="496"/>
      <path d="M526 688 L526 592 A74 74 0 0 1 674 592 L674 688 Z"/>
      <line x1="576" y1="538" x2="576" y2="688"/><line x1="624" y1="538" x2="624" y2="688"/>
      <circle cx="648" cy="634" r="9" fill="${INK}" stroke="none"/>
      ${ornateLantern(476, 594, 520)}${ornateLantern(724, 594, 520)}
      <!-- Cute garden mailbox left + wooden picket fence & ferns -->
      <rect x="235" y="655" width="16" height="118"/><path d="M206 655 L206 620 A34 26 0 0 1 274 620 L274 655 Z"/>
      ${fernCluster(112, 796, 175, false)}${fernCluster(1088, 796, 175, true)}
      ${tulipFlower(942, 772, 130, 8)}${tulipFlower(152, 782, 124, -10)}
      ${roseBloom(312, 725, 22)}${roseBloom(892, 718, 22)}
    `)
  },
  {
    id: 'treat-rainbow-balloon',
    category: 'princess-treats',
    title: 'Patchwork Sky Festival Balloon',
    difficulty: 'detailed',
    detailed: true,
    svg: wrapRichSvg(`
      ${puffyCloud(178, 225, 0.95)}${puffyCloud(1022, 198, 1.0)}
      <!-- Fairytale hilltop village & winding river below -->
      <path d="M14 662 Q300 598 600 662 T1186 635 L1186 826 L14 826 Z"/>
      <rect x="132" y="658" width="76" height="58"/><polygon points="118,658 170,612 222,658"/>
      <rect x="238" y="672" width="64" height="44"/><polygon points="228,672 270,636 312,672"/>
      <rect x="928" y="646" width="84" height="64"/><polygon points="914,646 970,592 1026,646"/>
      <path d="M14 756 Q340 715 620 772 T1186 742 L1186 812 Q840 782 540 822 Z"/>
      <!-- Distant mini balloons -->
      ${[[235,392,0.44],[968,365,0.48]].map(([x,y,s])=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -130 C-95 -130 -95 45 0 80 C95 45 95 -130 0 -130 Z"/><path d="M-44 -116 Q-56 0 0 80 M44 -116 Q56 0 0 80" fill="none"/><rect x="-28" y="102" width="56" height="40" rx="6"/><line x1="-18" y1="74" x2="-18" y2="102"/><line x1="18" y1="74" x2="18" y2="102"/></g>`).join('')}
      <!-- Hero giant patchwork festival hot-air balloon! -->
      <line x1="528" y1="498" x2="544" y2="578" stroke-width="5.5"/>
      <line x1="672" y1="498" x2="656" y2="578" stroke-width="5.5"/>
      <rect x="526" y="578" width="148" height="94" rx="14"/>
      ${tileFloor(526, 578, 148, 94, 6, 3)}
      <circle cx="600" cy="552" r="24"/><circle cx="600" cy="526" r="18"/>
      <!-- Giant ornate balloon envelope divided into rich pattern panels -->
      <path d="M600 46 C386 46 326 218 370 364 C402 464 492 496 528 504 L672 504 C708 496 798 464 830 364 C874 218 814 46 600 46 Z"/>
      <path d="M500 62 C416 202 436 378 548 504" fill="none"/>
      <path d="M700 62 C784 202 764 378 652 504" fill="none"/>
      <line x1="600" y1="46" x2="600" y2="504"/>
      ${patternStrip(364, 198, 472, 42, 'diamonds', 9)}
      ${patternStrip(376, 240, 448, 38, 'scallops', 9)}
      ${patternStrip(398, 314, 404, 38, 'chevrons', 8)}
      ${patternStrip(434, 388, 332, 34, 'hearts', 7)}
      ${mandalaRing(600, 134, 18, 42, 10, false)}
      ${buntingArch(368, 286, 832, 286, 8, 48)}
    `)
  },
  {
    id: 'treat-teddy-balloons',
    category: 'princess-treats',
    title: 'Park Bench Patchwork Teddy',
    difficulty: 'medium',
    svg: wrapRichSvg(`
      ${puffyCloud(215, 118, 0.85)}${puffyCloud(980, 114, 0.9)}
      <!-- Park ground & vintage curved lamppost -->
      <path d="M14 585 Q380 540 600 582 T1186 555 L1186 826 L14 826 Z"/>
      <rect x="995" y="198" width="18" height="398"/>
      <path d="M920 198 L1088 198 L1068 258 L940 258 Z"/>
      <polygon points="908,198 1004,132 1100,198"/>
      <!-- Bouquet of 5 patterned balloons held left -->
      ${[[235,232,'heart'],[342,148,'star'],[436,216,'stripe'],[156,318,'dot'],[282,306,'stripe']].map(([x,y,t])=>`<line x1="${x}" y1="${y+66}" x2="496" y2="522" stroke-width="4.5"/><ellipse cx="${x}" cy="${y}" rx="54" ry="66"/>${t==='stripe'?`<path d="M${x-54} ${y} L${x+54} ${y}" stroke-width="6"/><path d="M${x-48} ${y-24} L${x+48} ${y-24}" stroke-width="4"/>`:t==='heart'?`<path d="M${x} ${y+18} C${x-26} ${y-4} ${x-20} ${y-28} ${x} ${y-10} C${x+20} ${y-28} ${x+26} ${y-4} ${x} ${y+18} Z"/>`:t==='star'?`<polygon points="${x},${y-26} ${x+8},${y-8} ${x+26},${y-6} ${x+12},${y+6} ${x+16},${y+24} ${x},${y+14} ${x-16},${y+24} ${x-12},${y+6} ${x-26},${y-6} ${x-8},${y-8}"/>`:`<circle cx="${x-14}" cy="${y-14}" r="9"/><circle cx="${x+16}" cy="${y+8}" r="11"/>`}`).join('')}
      <!-- Slatted wooden park bench -->
      <rect x="295" y="458" width="625" height="28" rx="6"/>
      <rect x="295" y="502" width="625" height="28" rx="6"/>
      <rect x="275" y="546" width="665" height="32" rx="8"/>
      <rect x="330" y="578" width="22" height="156"/><rect x="862" y="578" width="22" height="156"/>
      <!-- Stitched patchwork teddy bear wearing plaid bow-tie! -->
      <g transform="translate(612,512)">
        <ellipse cx="-82" cy="116" rx="48" ry="38"/><ellipse cx="82" cy="116" rx="48" ry="38"/>
        <ellipse cx="0" cy="8" rx="126" ry="118"/><ellipse cx="0" cy="20" rx="76" ry="72"/>
        <!-- Stitched patchwork seam line -->
        <line x1="-22" y1="-44" x2="-22" y2="86" stroke-dasharray="10 8" stroke-width="3.5"/>
        <ellipse cx="-116" cy="-14" rx="38" ry="74" transform="rotate(38 -116 -14)"/>
        <ellipse cx="116" cy="-14" rx="38" ry="74" transform="rotate(-38 116 -14)"/>
        <!-- Plaid bow-tie -->
        <polygon points="-46,-96 0,-76 -46,-56"/><polygon points="46,-96 0,-76 46,-56"/>
        <circle cx="0" cy="-76" r="13"/>
        <!-- Ears & smiling stitched head -->
        <circle cx="-98" cy="-254" r="44"/><circle cx="-98" cy="-254" r="24"/>
        <circle cx="98" cy="-254" r="44"/><circle cx="98" cy="-254" r="24"/>
        <ellipse cx="0" cy="-174" rx="116" ry="98"/>
        <ellipse cx="0" cy="-140" rx="48" ry="34"/>
        ${happyEyes(0, -186, 40, 12, false)}
        <ellipse cx="0" cy="-152" rx="16" ry="11" fill="${INK}" stroke="none"/>
        <path d="M-20 -130 Q0 -112 20 -130" fill="none" stroke-width="5"/>
      </g>
      ${tulipFlower(132, 796, 136, -8)}${tulipFlower(236, 804, 118, 6)}${sunflowerBloom(1088, 650, 48, 812)}
      ${roseBloom(856, 768, 24)}
    `)
  },
  {
    id: 'treat-happy-tulip',
    category: 'princess-treats',
    title: 'Windmill Tulip Garden',
    difficulty: 'storybook',
    svg: wrapRichSvg(`
      ${puffyCloud(210, 118, 0.88)}${puffyCloud(945, 112, 0.82)}
      <!-- Dutch windmill on horizon right with lattice sails -->
      <g transform="translate(868,365)">
        <polygon points="-86,185 -54,-65 54,-65 86,185"/>
        <path d="M-58 -65 A58 58 0 0 1 58 -65 Z"/>
        <rect x="-24" y="102" width="48" height="83"/>
        ${[-45,45,135,225].map(a=>`<g transform="rotate(${a})"><rect x="-6" y="-212" width="12" height="212"/><rect x="6" y="-204" width="38" height="162"/>${[0,1,2,3,4].map(r=>`<line x1="6" y1="${-176+r*32}" x2="44" y2="${-176+r*32}" stroke-width="3.5"/>`).join('')}</g>`).join('')}
        <circle cx="0" cy="0" r="18"/>
      </g>
      <!-- Rolling flower hills & winding cobblestone canal bridge -->
      <path d="M14 522 Q340 468 620 522 T1186 492 L1186 826 L14 826 Z"/>
      <path d="M14 662 Q380 618 720 662 T1186 645 L1186 732 Q760 720 420 752 T14 736 Z"/>
      <!-- Arched stone canal bridge left-center -->
      <path d="M196 668 Q342 548 488 668 L488 738 Q342 622 196 738 Z"/>
      ${brickCourses(226, 616, 232, 46, 2, 5)}
      <!-- Giant ruffled tulip centerpiece rows foreground -->
      ${tulipFlower(118, 804, 195, -10)}
      ${tulipFlower(252, 810, 165, 6)}
      ${tulipFlower(575, 812, 238, -2)}
      ${tulipFlower(712, 806, 178, 8)}
      ${tulipFlower(1055, 804, 198, -8)}
      ${sunflowerBloom(412, 448, 46, 600)}
      <!-- Cute painted wooden clog planter foreground right -->
      <g transform="translate(888,754)">
        <path d="M-84 0 C-94 -48 -18 -56 26 -38 C76 -26 98 16 68 38 L-72 38 Z"/>
        ${patternStrip(-52, -16, 98, 22, 'diamonds', 4)}
        ${roseBloom(-16, -54, 22)}${roseBloom(28, -50, 18)}
      </g>
    `)
  }
];
