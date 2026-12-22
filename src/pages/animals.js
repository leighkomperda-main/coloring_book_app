import {
  wrapSvg, INK, cloud, sun, hills, doubleHills, star, heart, daisy,
  kawaiiEyes, picketFence, butterfly, waves
} from './svgHelpers.js';

export const ANIMAL_PAGES = [
  {
    id: 'animal-farm-chicken',
    category: 'animals',
    title: 'Sunny Farm Chicken',
    svg: wrapSvg(`
      ${sun(250, 185, 78, false)}
      ${cloud(960, 145, 1.05)}
      ${picketFence(515, -10, 11, 78)}
      <!-- Rolling grassy farm hill -->
      <path d="M-20 560 Q320 620 650 545 Q960 475 1220 390 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
      <!-- Cute Farm Chicken (tribute to her very first screenshot!) -->
      <!-- Legs -->
      <line x1="720" y1="620" x2="710" y2="700" stroke-width="11"/>
      <line x1="710" y1="700" x2="670" y2="722" stroke-width="10"/>
      <line x1="710" y1="700" x2="740" y2="725" stroke-width="10"/>
      <line x1="815" y1="615" x2="825" y2="690" stroke-width="11"/>
      <line x1="825" y1="690" x2="790" y2="712" stroke-width="10"/>
      <line x1="825" y1="690" x2="862" y2="708" stroke-width="10"/>
      <!-- Tail -->
      <path d="M625 495 L540 430 Q575 495 612 535 Z" fill="#FFFFFF"/>
      <!-- Body -->
      <ellipse cx="765" cy="515" rx="152" ry="125" fill="#FFFFFF"/>
      <!-- Wing -->
      <path d="M665 495 C695 435 815 445 810 515 C805 568 685 572 665 495 Z" fill="#FFFFFF"/>
      <!-- Comb -->
      <path d="M775 268 C765 225 815 215 820 250 C835 212 885 225 868 265 C900 255 910 298 875 305 Z" fill="#FFFFFF"/>
      <!-- Neck & head -->
      <path d="M740 425 L765 280 C775 245 885 255 885 320 L895 435 Z" fill="#FFFFFF"/>
      <path d="M742 395 Q765 418 790 398 Q815 418 840 398 Q865 418 892 398" fill="none" stroke-width="6"/>
      <!-- Beak -->
      <polygon points="884,322 945,342 884,368" fill="#FFFFFF"/>
      <circle cx="836" cy="318" r="10" fill="${INK}" stroke="none"/>
      <circle cx="840" cy="314" r="3.5" fill="#FFFFFF" stroke="none"/>
      ${daisy(190, 705, 34, true, 835)}
    `)
  },
  {
    id: 'animal-meadow-kitty',
    category: 'animals',
    title: 'Playful Meadow Kitty',
    svg: wrapSvg(`
      ${sun(1040, 125, 56)}
      ${cloud(245, 235, 1.35)}
      ${cloud(800, 160, 0.85)}
      <!-- Smooth meadow horizon -->
      <path d="M-20 580 Q460 530 1220 590 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
      <!-- Cute Meadow Kitty (tribute to her cat screenshots!) -->
      <!-- Curvy tail -->
      <path d="M775 515 C895 505 905 340 835 315 C805 305 795 345 825 360" fill="none" stroke-width="32"/>
      <path d="M775 515 C895 505 905 340 835 315 C805 305 795 345 825 360" fill="none" stroke="#FFFFFF" stroke-width="17"/>
      <!-- Paws/legs -->
      <rect x="485" y="545" width="46" height="145" rx="20" fill="#FFFFFF"/>
      <rect x="555" y="555" width="46" height="135" rx="20" fill="#FFFFFF"/>
      <rect x="670" y="545" width="46" height="145" rx="20" fill="#FFFFFF"/>
      <rect x="735" y="555" width="46" height="135" rx="20" fill="#FFFFFF"/>
      <!-- Kitty body -->
      <ellipse cx="635" cy="520" rx="175" ry="118" fill="#FFFFFF"/>
      <!-- Ears & head -->
      <polygon points="365,335 350,185 458,278" fill="#FFFFFF"/>
      <polygon points="565,278 670,185 655,335" fill="#FFFFFF"/>
      <polygon points="384,315 372,222 440,282" fill="#FFFFFF"/>
      <polygon points="582,282 648,222 636,315" fill="#FFFFFF"/>
      <ellipse cx="510" cy="390" rx="158" ry="132" fill="#FFFFFF"/>
      <!-- Big cute kitty face -->
      ${kawaiiEyes(510, 368, 56, 16)}
      <ellipse cx="510" cy="412" rx="18" ry="12" fill="${INK}" stroke="none"/>
      <path d="M472 442 Q510 472 510 432 Q510 472 548 442" fill="none" stroke-width="6.5"/>
      <!-- Whiskers -->
      <line x1="395" y1="405" x2="315" y2="388" stroke-width="6"/>
      <line x1="392" y1="432" x2="318" y2="442" stroke-width="6"/>
      <line x1="625" y1="405" x2="705" y2="388" stroke-width="6"/>
      <line x1="628" y1="432" x2="702" y2="442" stroke-width="6"/>
      ${butterfly(965, 345, 0.85, -14)}
      ${daisy(200, 695, 34, true, 835)}
      ${daisy(1025, 695, 34, true, 835)}
    `)
  },
  {
    id: 'animal-happy-puppy',
    category: 'animals',
    title: 'Happy Puppy & Bone',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(990, 140, 1.0)}
      ${hills(600, 580)}
      <!-- Cozy Doghouse on right -->
      <rect x="780" y="380" width="290" height="255" fill="#FFFFFF"/>
      <polygon points="735,390 925,245 1115,390" fill="#FFFFFF"/>
      <path d="M870 635 L870 500 A55 55 0 0 1 980 500 L980 635 Z" fill="#FFFFFF"/>
      <!-- Happy Puppy on left -->
      <path d="M275 565 Q205 510 230 455" fill="none" stroke-width="28"/>
      <path d="M275 565 Q205 510 230 455" fill="none" stroke="#FFFFFF" stroke-width="14"/>
      <ellipse cx="420" cy="575" rx="142" ry="118" fill="#FFFFFF"/>
      <rect x="330" y="610" width="54" height="120" rx="24" fill="#FFFFFF"/>
      <rect x="465" y="610" width="54" height="120" rx="24" fill="#FFFFFF"/>
      <!-- Collar -->
      <rect x="355" y="455" width="135" height="34" rx="16" fill="#FFFFFF"/>
      <circle cx="422" cy="495" r="20" fill="#FFFFFF"/>
      <!-- Floppy puppy ears -->
      <ellipse cx="290" cy="365" rx="48" ry="102" transform="rotate(18 290 365)" fill="#FFFFFF"/>
      <ellipse cx="554" cy="365" rx="48" ry="102" transform="rotate(-18 554 365)" fill="#FFFFFF"/>
      <!-- Puppy head -->
      <circle cx="422" cy="345" r="130" fill="#FFFFFF"/>
      <ellipse cx="422" cy="395" rx="68" ry="50" fill="#FFFFFF"/>
      ${kawaiiEyes(422, 326, 48, 15)}
      <ellipse cx="422" cy="378" rx="24" ry="16" fill="${INK}" stroke="none"/>
      <path d="M395 408 Q422 436 449 408" fill="none" stroke-width="6"/>
      <!-- Giant Dog Bone on grass -->
      <g transform="translate(760, 725) rotate(-6)">
        <circle cx="-78" cy="-16" r="24" fill="#FFFFFF"/>
        <circle cx="-78" cy="16" r="24" fill="#FFFFFF"/>
        <circle cx="78" cy="-16" r="24" fill="#FFFFFF"/>
        <circle cx="78" cy="16" r="24" fill="#FFFFFF"/>
        <rect x="-76" y="-18" width="152" height="36" fill="#FFFFFF" stroke="none"/>
        <line x1="-68" y1="-18" x2="68" y2="-18"/>
        <line x1="-68" y1="18" x2="68" y2="18"/>
      </g>
    `)
  },
  {
    id: 'animal-carrot-bunny',
    category: 'animals',
    title: 'Fluffy Bunny & Carrot',
    svg: wrapSvg(`
      ${sun(1045, 130, 52)}
      ${cloud(215, 135, 1.0)}
      ${butterfly(260, 325, 0.85, -14)}
      ${doubleHills()}
      <!-- Long floppy bunny ears -->
      <ellipse cx="520" cy="195" rx="46" ry="145" transform="rotate(-10 520 195)" fill="#FFFFFF"/>
      <ellipse cx="520" cy="200" rx="22" ry="96" transform="rotate(-10 520 200)" fill="#FFFFFF"/>
      <ellipse cx="680" cy="195" rx="46" ry="145" transform="rotate(10 680 195)" fill="#FFFFFF"/>
      <ellipse cx="680" cy="200" rx="22" ry="96" transform="rotate(10 680 200)" fill="#FFFFFF"/>
      <!-- Fluffy puff tail -->
      <circle cx="445" cy="645" r="46" fill="#FFFFFF"/>
      <!-- Bunny body -->
      <ellipse cx="600" cy="595" rx="145" ry="155" fill="#FFFFFF"/>
      <ellipse cx="525" cy="725" rx="58" ry="30" fill="#FFFFFF"/>
      <ellipse cx="675" cy="725" rx="58" ry="30" fill="#FFFFFF"/>
      <!-- Head -->
      <ellipse cx="600" cy="368" rx="145" ry="125" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 355, 52, 16)}
      <ellipse cx="600" cy="396" rx="18" ry="13" fill="#FFFFFF"/>
      <path d="M568 422 Q600 448 600 410 Q600 448 632 422" fill="none" stroke-width="6"/>
      <!-- Giant happy carrot being hugged -->
      <g transform="translate(650, 565) rotate(-25)">
        <path d="M-20 -115 C-55 -165 -15 -185 0 -128 C10 -195 55 -170 20 -118 Z" fill="#FFFFFF"/>
        <path d="M-48 -110 Q0 -132 48 -110 L8 125 Q0 142 -8 125 Z" fill="#FFFFFF"/>
        <line x1="-28" y1="-65" x2="10" y2="-65"/>
        <line x1="-18" y1="-15" x2="22" y2="-15"/>
        <line x1="-12" y1="35" x2="12" y2="35"/>
      </g>
      <!-- Paws holding carrot -->
      <ellipse cx="545" cy="585" rx="44" ry="30" fill="#FFFFFF"/>
      <ellipse cx="705" cy="565" rx="44" ry="30" fill="#FFFFFF"/>
      ${daisy(185, 695, 36, true, 835)}
      ${daisy(1015, 695, 36, true, 835)}
    `)
  },
  {
    id: 'animal-baby-dino',
    category: 'animals',
    title: 'Friendly Baby Dinosaur',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(620, 120, 0.95)}
      <!-- Smiling friendly volcano in background -->
      <polygon points="845,595 955,285 1045,285 1155,595" fill="#FFFFFF"/>
      <path d="M945 290 C975 325 1015 325 1055 290" fill="none" stroke-width="6"/>
      ${cloud(1000, 175, 0.72)}
      ${hills(605, 585)}
      <!-- Baby Brontosaurus -->
      <!-- Tail -->
      <path d="M355 570 C205 565 135 660 195 690 C255 715 315 655 395 640 Z" fill="#FFFFFF"/>
      <!-- Back legs -->
      <rect x="375" y="615" width="76" height="140" rx="28" fill="#FFFFFF"/>
      <rect x="575" y="615" width="76" height="140" rx="28" fill="#FFFFFF"/>
      <!-- Body -->
      <ellipse cx="515" cy="565" rx="185" ry="125" fill="#FFFFFF"/>
      <!-- Cute big round spots on back -->
      <circle cx="435" cy="505" r="24" fill="#FFFFFF"/>
      <circle cx="515" cy="482" r="28" fill="#FFFFFF"/>
      <circle cx="592" cy="515" r="20" fill="#FFFFFF"/>
      <!-- Long friendly neck -->
      <path d="M605 495 C635 395 665 305 685 250 L775 265 C755 365 725 465 695 545 Z" fill="#FFFFFF"/>
      <!-- Dino head -->
      <ellipse cx="775" cy="255" rx="95" ry="74" fill="#FFFFFF"/>
      <circle cx="775" cy="238" r="15" fill="${INK}" stroke="none"/>
      <circle cx="780" cy="232" r="5.5" fill="#FFFFFF" stroke="none"/>
      <ellipse cx="732" cy="272" rx="20" ry="12" fill="#FFFFFF"/>
      <path d="M775 282 Q815 305 855 278" fill="none" stroke-width="6"/>
      ${heart(890, 175, 24)}
      ${daisy(155, 745, 30, true, 835)}
      ${daisy(1045, 745, 30, true, 835)}
    `)
  },
  {
    id: 'animal-butterfly-garden',
    category: 'animals',
    title: 'Pretty Butterfly Garden',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(1020, 135, 0.95)}
      ${doubleHills()}
      <!-- Giant symmetrical butterfly! -->
      <!-- Upper wings -->
      <path d="M582 340 C425 145 195 215 265 385 C310 475 495 455 582 405 Z" fill="#FFFFFF"/>
      <path d="M618 340 C775 145 1005 215 935 385 C890 475 705 455 618 405 Z" fill="#FFFFFF"/>
      <!-- Lower wings -->
      <path d="M582 410 C425 445 315 560 405 635 C495 690 565 565 588 470 Z" fill="#FFFFFF"/>
      <path d="M618 410 C775 445 885 560 795 635 C705 690 635 565 612 470 Z" fill="#FFFFFF"/>
      <!-- Decorative wing patterns -->
      <circle cx="385" cy="305" r="46" fill="#FFFFFF"/>
      <circle cx="815" cy="305" r="46" fill="#FFFFFF"/>
      ${heart(425, 395, 26)}
      ${heart(775, 395, 26)}
      <circle cx="455" cy="548" r="32" fill="#FFFFFF"/>
      <circle cx="745" cy="548" r="32" fill="#FFFFFF"/>
      <!-- Antennae -->
      <path d="M585 260 Q545 165 495 165" fill="none" stroke-width="8"/>
      <circle cx="492" cy="165" r="14" fill="#FFFFFF"/>
      <path d="M615 260 Q655 165 705 165" fill="none" stroke-width="8"/>
      <circle cx="708" cy="165" r="14" fill="#FFFFFF"/>
      <!-- Smiling body & head -->
      <rect x="572" y="310" width="56" height="235" rx="28" fill="#FFFFFF"/>
      <circle cx="600" cy="278" r="48" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 272, 18, 8)}
      <path d="M584 294 Q600 308 616 294" fill="none" stroke-width="4.5"/>
      <!-- Big blooming flowers below -->
      ${daisy(185, 650, 48, true, 835)}
      ${daisy(1015, 650, 48, true, 835)}
    `)
  },
  {
    id: 'animal-baby-elephant',
    category: 'animals',
    title: 'Happy Baby Elephant',
    svg: wrapSvg(`
      ${sun(1045, 130, 52)}
      ${cloud(215, 135, 1.0)}
      ${hills(625, 605)}
      <!-- Spraying water fountain & hearts! -->
      <path d="M775 235 C740 165 655 145 645 185" fill="none" stroke-width="8"/>
      <path d="M795 235 C835 165 925 145 935 185" fill="none" stroke-width="8"/>
      ${heart(600, 145, 28)}
      ${heart(965, 145, 28)}
      ${heart(785, 120, 24)}
      <!-- Tiny tail -->
      <path d="M355 575 Q305 605 320 655" fill="none" stroke-width="10"/>
      <!-- Sturdy elephant legs -->
      <rect x="375" y="610" width="76" height="145" rx="28" fill="#FFFFFF"/>
      <rect x="555" y="610" width="76" height="145" rx="28" fill="#FFFFFF"/>
      <!-- Round body -->
      <ellipse cx="505" cy="555" rx="165" ry="135" fill="#FFFFFF"/>
      <!-- Giant floppy ears -->
      <ellipse cx="485" cy="395" rx="95" ry="118" transform="rotate(-15 485 395)" fill="#FFFFFF"/>
      <ellipse cx="490" cy="400" rx="58" ry="76" transform="rotate(-15 490 400)" fill="#FFFFFF"/>
      <!-- Head -->
      <circle cx="630" cy="400" r="128" fill="#FFFFFF"/>
      <!-- Cheerful curved-up trunk! -->
      <path d="M715 405 C815 415 845 315 795 255 L750 268 C780 315 755 365 695 365 Z" fill="#FFFFFF"/>
      <circle cx="665" cy="368" r="16" fill="${INK}" stroke="none"/>
      <circle cx="670" cy="362" r="5.5" fill="#FFFFFF" stroke="none"/>
      <ellipse cx="622" cy="415" rx="24" ry="14" fill="#FFFFFF"/>
      <path d="M685 452 Q725 468 745 438" fill="none" stroke-width="6"/>
      ${daisy(185, 710, 34, true, 835)}
      ${daisy(1015, 710, 34, true, 835)}
    `)
  },
  {
    id: 'animal-mama-duck',
    category: 'animals',
    title: 'Mama Duck & Ducklings',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(620, 125, 0.9)}
      ${cloud(1010, 150, 0.95)}
      <!-- Pond hills behind -->
      <path d="M-20 495 Q420 420 820 495 T1220 465 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
      ${waves(580, 18, 6)}
      <!-- Mama Duck on left -->
      <ellipse cx="385" cy="545" rx="155" ry="96" fill="#FFFFFF"/>
      <path d="M235 520 L175 465 L270 495 Z" fill="#FFFFFF"/>
      <path d="M315 540 C365 495 455 505 460 555 C445 595 340 595 315 540 Z" fill="#FFFFFF"/>
      <circle cx="485" cy="385" r="88" fill="#FFFFFF"/>
      <polygon points="562,375 638,395 562,422" fill="#FFFFFF"/>
      <circle cx="505" cy="370" r="13" fill="${INK}" stroke="none"/>
      <circle cx="510" cy="365" r="4.5" fill="#FFFFFF" stroke="none"/>
      <!-- 3 Baby Ducklings in a row! -->
      ${duckling(725, 555)}
      ${duckling(895, 560)}
      ${duckling(1065, 565)}
      ${waves(640, 20, 5)}
      ${heart(600, 275, 28)}
      ${daisy(155, 435, 32, true, 540)}
    `)
  },
  {
    id: 'animal-panda-bamboo',
    category: 'animals',
    title: 'Happy Bamboo Panda',
    svg: wrapSvg(`
      ${cloud(215, 130, 0.9)}
      ${cloud(990, 135, 0.95)}
      ${hills(650, 620)}
      <!-- Tall bamboo stalks on both sides -->
      <rect x="135" y="100" width="38" height="680" rx="8" fill="#FFFFFF"/>
      <line x1="135" y1="260" x2="173" y2="260"/>
      <line x1="135" y1="430" x2="173" y2="430"/>
      <line x1="135" y1="600" x2="173" y2="600"/>
      <ellipse cx="220" cy="240" rx="52" ry="18" transform="rotate(-22 220 240)" fill="#FFFFFF"/>
      <ellipse cx="215" cy="400" rx="48" ry="16" transform="rotate(18 215 400)" fill="#FFFFFF"/>
      <rect x="1025" y="80" width="38" height="700" rx="8" fill="#FFFFFF"/>
      <line x1="1025" y1="240" x2="1063" y2="240"/>
      <line x1="1025" y1="420" x2="1063" y2="420"/>
      <line x1="1025" y1="600" x2="1063" y2="600"/>
      <ellipse cx="975" cy="260" rx="54" ry="18" transform="rotate(20 975 260)" fill="#FFFFFF"/>
      <!-- Panda body & belly -->
      <ellipse cx="600" cy="595" rx="165" ry="155" fill="#FFFFFF"/>
      <ellipse cx="600" cy="610" rx="108" ry="102" fill="#FFFFFF"/>
      <!-- Feet -->
      <ellipse cx="475" cy="725" rx="56" ry="42" fill="#FFFFFF"/>
      <ellipse cx="725" cy="725" rx="56" ry="42" fill="#FFFFFF"/>
      <!-- Arms hugging bamboo -->
      <ellipse cx="455" cy="565" rx="48" ry="96" transform="rotate(35 455 565)" fill="#FFFFFF"/>
      <ellipse cx="745" cy="565" rx="48" ry="96" transform="rotate(-35 745 565)" fill="#FFFFFF"/>
      <!-- Bamboo snack stick -->
      <rect x="520" y="515" width="160" height="28" rx="10" transform="rotate(-18 600 529)" fill="#FFFFFF"/>
      <!-- Panda ears & round head -->
      <circle cx="465" cy="225" r="52" fill="#FFFFFF"/>
      <circle cx="735" cy="225" r="52" fill="#FFFFFF"/>
      <ellipse cx="600" cy="340" rx="165" ry="138" fill="#FFFFFF"/>
      <!-- Eye patches -->
      <ellipse cx="535" cy="335" rx="42" ry="48" transform="rotate(15 535 335)" fill="#FFFFFF"/>
      <ellipse cx="665" cy="335" rx="42" ry="48" transform="rotate(-15 665 335)" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 336, 65, 16)}
      <ellipse cx="600" cy="382" rx="22" ry="14" fill="${INK}" stroke="none"/>
      <path d="M565 408 Q600 436 635 408" fill="none" stroke-width="6"/>
      ${heart(855, 225, 26)}
    `)
  },
  {
    id: 'animal-flower-llama',
    category: 'animals',
    title: 'Flower Crown Llama',
    svg: wrapSvg(`
      ${sun(155, 130, 52)}
      ${cloud(1010, 140, 0.95)}
      ${doubleHills()}
      <!-- Llama tail -->
      <circle cx="385" cy="530" r="42" fill="#FFFFFF"/>
      <!-- Legs -->
      <rect x="440" y="610" width="46" height="145" rx="20" fill="#FFFFFF"/>
      <rect x="515" y="620" width="46" height="135" rx="20" fill="#FFFFFF"/>
      <rect x="645" y="610" width="46" height="145" rx="20" fill="#FFFFFF"/>
      <rect x="720" y="620" width="46" height="135" rx="20" fill="#FFFFFF"/>
      <!-- Fluffy scalloped body -->
      <ellipse cx="600" cy="545" rx="195" ry="118" fill="#FFFFFF"/>
      <!-- Pretty woven blanket saddle -->
      <path d="M475 450 L725 450 L705 565 Q600 595 495 565 Z" fill="#FFFFFF"/>
      <line x1="485" y1="505" x2="715" y2="505"/>
      <circle cx="535" cy="535" r="14" fill="#FFFFFF"/>
      <circle cx="600" cy="542" r="14" fill="#FFFFFF"/>
      <circle cx="665" cy="535" r="14" fill="#FFFFFF"/>
      <!-- Tall fluffy neck -->
      <rect x="675" y="255" width="108" height="235" rx="50" fill="#FFFFFF"/>
      <!-- Ears -->
      <ellipse cx="695" cy="175" rx="20" ry="62" transform="rotate(-18 695 175)" fill="#FFFFFF"/>
      <ellipse cx="775" cy="175" rx="20" ry="62" transform="rotate(18 775 175)" fill="#FFFFFF"/>
      <!-- Head & snout -->
      <ellipse cx="745" cy="275" rx="92" ry="74" fill="#FFFFFF"/>
      <ellipse cx="798" cy="296" rx="46" ry="34" fill="#FFFFFF"/>
      ${daisy(695, 212, 26)}
      ${daisy(745, 204, 28)}
      ${daisy(795, 214, 26)}
      <circle cx="728" cy="265" r="12" fill="${INK}" stroke="none"/>
      <circle cx="732" cy="260" r="4.5" fill="#FFFFFF" stroke="none"/>
      <ellipse cx="818" cy="285" rx="10" ry="7" fill="${INK}" stroke="none"/>
      <path d="M785 305 Q805 322 825 302" fill="none" stroke-width="5"/>
      ${daisy(185, 700, 34, true, 835)}
      ${daisy(1015, 700, 34, true, 835)}
      ${star(330, 225, 24, 11)}
    `)
  }
];

function duckling(cx, cy) {
  return `<g>
    <ellipse cx="${cx}" cy="${cy}" rx="54" ry="36" fill="#FFFFFF"/>
    <circle cx="${cx + 28}" cy="${cy - 54}" r="34" fill="#FFFFFF"/>
    <polygon points="${cx + 58},${cy - 56} ${cx + 88},${cy - 48} ${cx + 58},${cy - 38}" fill="#FFFFFF"/>
    <circle cx="${cx + 38}" cy="${cy - 60}" r="6" fill="${INK}" stroke="none"/>
  </g>`;
}
