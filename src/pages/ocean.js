import {
  wrapSvg, INK, star, sparkle, heart, kawaiiEyes, bubbles, seaweed, shell, starfish, fish
} from './svgHelpers.js';

function oceanFloor() {
  return `<path d="M-20 715 Q260 660 580 715 T1220 695 L1220 860 L-20 860 Z" fill="#FFFFFF"/>`;
}

// 10 Octonauts-inspired original ocean explorer coloring pages!
export const OCEAN_PAGES = [
  {
    id: 'ocean-octo-hq',
    category: 'ocean',
    title: 'Octopus Undersea HQ',
    svg: wrapSvg(`
      ${bubbles([[135, 165, 34], [215, 250, 18], [1055, 160, 36], [965, 230, 20], [585, 85, 26]])}
      ${fish(175, 395, 0.85, false)}
      ${fish(1035, 395, 0.85, true)}
      ${seaweed(90, 745, 230, 24)}
      ${seaweed(1110, 745, 245, 26)}
      ${oceanFloor()}
      <!-- Giant Undersea Octopus HQ Base tentacles -->
      <path d="M350 560 C235 555 155 615 165 690 C172 745 255 755 280 705 C260 675 285 630 375 620 Z" fill="#FFFFFF"/>
      <path d="M850 560 C965 555 1045 615 1035 690 C1028 745 945 755 920 705 C940 675 915 630 825 620 Z" fill="#FFFFFF"/>
      <path d="M380 615 C305 660 285 755 345 785 C395 805 425 755 415 705 L445 640 Z" fill="#FFFFFF"/>
      <path d="M820 615 C895 660 915 755 855 785 C805 805 775 755 785 705 L755 640 Z" fill="#FFFFFF"/>
      <!-- Main dome pod -->
      <path d="M320 555 C320 265 880 265 880 555 Z" fill="#FFFFFF"/>
      <rect x="295" y="535" width="610" height="82" rx="38" fill="#FFFFFF"/>
      <!-- Big round panoramic dome window -->
      <circle cx="600" cy="405" r="108" fill="#FFFFFF"/>
      <circle cx="600" cy="405" r="82" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 392, 30, 11)}
      <path d="M578 422 Q600 442 622 422" fill="none" stroke-width="5.5"/>
      <!-- Side portholes -->
      <circle cx="425" cy="465" r="34" fill="#FFFFFF"/>
      <circle cx="775" cy="465" r="34" fill="#FFFFFF"/>
      <!-- Top antenna beacon -->
      <rect x="572" y="195" width="56" height="82" rx="20" fill="#FFFFFF"/>
      <circle cx="600" cy="175" r="24" fill="#FFFFFF"/>
      <!-- Front submarine hatch -->
      <rect x="528" y="612" width="144" height="120" rx="28" fill="#FFFFFF"/>
      <circle cx="600" cy="672" r="34" fill="#FFFFFF"/>
      ${starfish(265, 780, 36, 12)}
      ${shell(945, 785, 0.72)}
    `)
  },
  {
    id: 'ocean-polar-captain',
    category: 'ocean',
    title: 'Polar Bear Captain',
    svg: wrapSvg(`
      ${bubbles([[160, 180, 32], [1030, 195, 34], [240, 320, 20], [950, 330, 22]])}
      ${fish(175, 520, 0.8, false)}
      ${oceanFloor()}
      ${seaweed(105, 735, 220, 24)}
      ${seaweed(1090, 735, 240, 24)}
      <!-- Captain legs & boots -->
      <rect x="505" y="635" width="76" height="125" rx="28" fill="#FFFFFF"/>
      <rect x="619" y="635" width="76" height="125" rx="28" fill="#FFFFFF"/>
      <ellipse cx="535" cy="755" rx="52" ry="26" fill="#FFFFFF"/>
      <ellipse cx="665" cy="755" rx="52" ry="26" fill="#FFFFFF"/>
      <!-- Explorer suit torso -->
      <ellipse cx="600" cy="545" rx="135" ry="125" fill="#FFFFFF"/>
      <!-- Belt & compass buckle -->
      <rect x="468" y="575" width="264" height="36" rx="14" fill="#FFFFFF"/>
      <circle cx="600" cy="593" r="28" fill="#FFFFFF"/>
      ${star(600, 593, 16, 7)}
      <!-- Arms waving & holding spyglass/compass -->
      <path d="M475 505 L360 445" fill="none" stroke-width="48"/>
      <path d="M475 505 L360 445" stroke="#FFFFFF" stroke-width="32"/>
      <circle cx="348" cy="438" r="32" fill="#FFFFFF"/>
      <path d="M725 505 L825 545" fill="none" stroke-width="48"/>
      <path d="M725 505 L825 545" stroke="#FFFFFF" stroke-width="32"/>
      <circle cx="842" cy="552" r="32" fill="#FFFFFF"/>
      <!-- Collar -->
      <rect x="515" y="420" width="170" height="44" rx="20" fill="#FFFFFF"/>
      <!-- Polar bear ears & head -->
      <circle cx="485" cy="245" r="40" fill="#FFFFFF"/>
      <circle cx="715" cy="245" r="40" fill="#FFFFFF"/>
      <circle cx="600" cy="315" r="126" fill="#FFFFFF"/>
      <!-- Captain explorer hat -->
      <path d="M480 245 Q600 115 720 245 Z" fill="#FFFFFF"/>
      <path d="M460 250 Q600 205 740 250 Q745 278 600 266 Q455 278 460 250 Z" fill="#FFFFFF"/>
      <circle cx="600" cy="196" r="22" fill="#FFFFFF"/>
      <!-- Snout & friendly bear face -->
      <ellipse cx="600" cy="358" rx="48" ry="36" fill="#FFFFFF"/>
      ${kawaiiEyes(600, 308, 46, 13)}
      <ellipse cx="600" cy="346" rx="18" ry="12" fill="${INK}" stroke="none"/>
      <path d="M578 368 Q600 388 622 368" fill="none" stroke-width="5.5"/>
      ${starfish(965, 760, 42, 14)}
    `)
  },
  {
    id: 'ocean-pirate-cat',
    category: 'ocean',
    title: 'Brave Explorer Cat',
    svg: wrapSvg(`
      ${bubbles([[180, 175, 32], [1035, 165, 30], [260, 295, 18]])}
      ${oceanFloor()}
      ${seaweed(105, 745, 210, 24)}
      ${fish(1025, 495, 0.85, true)}
      <!-- Tail -->
      <path d="M715 625 C835 615 865 505 805 475 C775 460 765 515 785 535" fill="none" stroke-width="34"/>
      <path d="M715 625 C835 615 865 505 805 475 C775 460 765 515 785 535" fill="none" stroke="#FFFFFF" stroke-width="19"/>
      <!-- Boots -->
      <rect x="512" y="635" width="66" height="118" rx="26" fill="#FFFFFF"/>
      <rect x="622" y="635" width="66" height="118" rx="26" fill="#FFFFFF"/>
      <!-- Explorer tunic & belt -->
      <ellipse cx="600" cy="545" rx="126" ry="118" fill="#FFFFFF"/>
      <rect x="478" y="575" width="244" height="34" rx="14" fill="#FFFFFF"/>
      <circle cx="600" cy="592" r="24" fill="#FFFFFF"/>
      <!-- Arm holding spyglass -->
      <path d="M485 505 L360 465" fill="none" stroke-width="44"/>
      <path d="M485 505 L360 465" stroke="#FFFFFF" stroke-width="28"/>
      <g transform="translate(320, 445) rotate(-25)">
        <rect x="-78" y="-20" width="108" height="40" rx="10" fill="#FFFFFF"/>
        <ellipse cx="-78" cy="0" rx="14" ry="28" fill="#FFFFFF"/>
      </g>
      <circle cx="355" cy="462" r="28" fill="#FFFFFF"/>
      <!-- Right arm on hip -->
      <path d="M715 510 L805 565 L735 605" fill="none" stroke-width="40"/>
      <path d="M715 510 L805 565 L735 605" fill="none" stroke="#FFFFFF" stroke-width="24"/>
      <!-- Cat ears & head -->
      <polygon points="480,270 465,140 555,220" fill="#FFFFFF"/>
      <polygon points="720,270 735,140 645,220" fill="#FFFFFF"/>
      <ellipse cx="600" cy="332" rx="134" ry="115" fill="#FFFFFF"/>
      <!-- Bandana / pirate explorer hat -->
      <path d="M452 275 Q600 135 748 275 Q600 225 452 275 Z" fill="#FFFFFF"/>
      <!-- Cute eye patch & smiling eye -->
      <line x1="478" y1="292" x2="722" y2="312" stroke-width="7"/>
      <circle cx="554" cy="322" r="26" fill="${INK}" stroke="none"/>
      <circle cx="648" cy="322" r="15" fill="${INK}" stroke="none"/>
      <circle cx="653" cy="316" r="5.5" fill="#FFFFFF" stroke="none"/>
      <!-- Nose, whiskers, grin -->
      <ellipse cx="600" cy="355" rx="16" ry="11" fill="${INK}" stroke="none"/>
      <path d="M565 375 Q600 404 635 375" fill="none" stroke-width="6"/>
      <line x1="490" y1="352" x2="435" y2="342" stroke-width="5.5"/>
      <line x1="492" y1="370" x2="438" y2="380" stroke-width="5.5"/>
      <line x1="710" y1="352" x2="765" y2="342" stroke-width="5.5"/>
      <line x1="708" y1="370" x2="762" y2="380" stroke-width="5.5"/>
      ${shell(245, 765, 0.85)}
      ${starfish(965, 760, 42, -14)}
    `)
  },
  {
    id: 'ocean-penguin-medic',
    category: 'ocean',
    title: 'Penguin Medic Hero',
    svg: wrapSvg(`
      ${bubbles([[180, 165, 30], [1020, 185, 36], [925, 290, 20]])}
      ${oceanFloor()}
      ${seaweed(105, 740, 235, 26)}
      ${seaweed(1105, 740, 210, 24)}
      <!-- Penguin feet -->
      <ellipse cx="525" cy="752" rx="64" ry="26" fill="#FFFFFF"/>
      <ellipse cx="675" cy="752" rx="64" ry="26" fill="#FFFFFF"/>
      <!-- Round penguin body -->
      <ellipse cx="600" cy="545" rx="155" ry="195" fill="#FFFFFF"/>
      <ellipse cx="600" cy="575" rx="108" ry="145" fill="#FFFFFF"/>
      <!-- Flippers -->
      <ellipse cx="420" cy="535" rx="44" ry="102" transform="rotate(24 420 535)" fill="#FFFFFF"/>
      <ellipse cx="785" cy="540" rx="44" ry="102" transform="rotate(-24 785 540)" fill="#FFFFFF"/>
      <!-- Medic helmet & head -->
      <circle cx="600" cy="305" r="118" fill="#FFFFFF"/>
      <path d="M482 285 Q600 165 718 285 Q600 245 482 285 Z" fill="#FFFFFF"/>
      <circle cx="600" cy="212" r="24" fill="#FFFFFF"/>
      <line x1="600" y1="198" x2="600" y2="226" stroke-width="6"/>
      <line x1="586" y1="212" x2="614" y2="212" stroke-width="6"/>
      <!-- Penguin eyes & cute beak -->
      ${kawaiiEyes(600, 308, 42, 14)}
      <path d="M565 335 Q600 322 635 335 Q600 392 565 335 Z" fill="#FFFFFF"/>
      <!-- First-aid rescue bag on floor beside penguin -->
      <rect x="820" y="595" width="168" height="126" rx="22" fill="#FFFFFF"/>
      <path d="M865 595 L865 560 L943 560 L943 595" fill="none" stroke-width="10"/>
      <rect x="888" y="622" width="32" height="72" rx="6" fill="#FFFFFF"/>
      <rect x="868" y="642" width="72" height="32" rx="6" fill="#FFFFFF"/>
      <!-- Cute starfish friend -->
      ${starfish(265, 695, 56, 8)}
      ${fish(215, 360, 0.85, false)}
    `)
  },
  {
    id: 'ocean-bunny-sub',
    category: 'ocean',
    title: 'Bunny Mini Submarine',
    svg: wrapSvg(`
      ${bubbles([[160, 185, 30], [230, 125, 18], [985, 195, 36], [910, 290, 20], [180, 440, 24], [1045, 425, 22]])}
      ${oceanFloor()}
      ${seaweed(120, 745, 250, 28)}
      ${seaweed(1080, 745, 230, 26)}
      <!-- Propeller back -->
      <rect x="200" y="425" width="80" height="44" rx="14" fill="#FFFFFF"/>
      <ellipse cx="192" cy="400" rx="18" ry="48" fill="#FFFFFF"/>
      <ellipse cx="192" cy="494" rx="18" ry="48" fill="#FFFFFF"/>
      <!-- Top shark fin & periscope -->
      <path d="M510 278 Q555 155 645 278 Z" fill="#FFFFFF"/>
      <!-- Submarine sleek body -->
      <path d="M270 445 C270 280 945 280 945 455 C945 615 270 615 270 445 Z" fill="#FFFFFF"/>
      <!-- Friendly submarine smile -->
      <path d="M845 505 Q895 520 925 485" fill="none" stroke-width="6"/>
      <!-- Giant clear cockpit bubble dome -->
      <path d="M475 415 A155 155 0 0 1 785 415 Z" fill="#FFFFFF"/>
      <!-- Bunny engineer peeking inside dome! -->
      <ellipse cx="595" cy="295" rx="22" ry="62" transform="rotate(-12 595 295)" fill="#FFFFFF"/>
      <ellipse cx="665" cy="295" rx="22" ry="62" transform="rotate(12 665 295)" fill="#FFFFFF"/>
      <circle cx="630" cy="368" r="62" fill="#FFFFFF"/>
      ${kawaiiEyes(630, 360, 22, 9)}
      <path d="M614 385 Q630 400 646 385" fill="none" stroke-width="5"/>
      <!-- Side submarine fins & portholes -->
      <ellipse cx="565" cy="545" rx="68" ry="26" fill="#FFFFFF"/>
      <circle cx="385" cy="448" r="42" fill="#FFFFFF"/>
      <circle cx="385" cy="448" r="24" fill="#FFFFFF"/>
      <!-- Front spotlight -->
      <circle cx="945" cy="445" r="24" fill="#FFFFFF"/>
      ${fish(885, 195, 0.72, true)}
      ${starfish(460, 760, 40, -10)}
      ${shell(760, 765, 0.78)}
    `)
  },
  {
    id: 'ocean-octopus-prof',
    category: 'ocean',
    title: 'Octopus Professor Reef',
    svg: wrapSvg(`
      ${bubbles([[180, 175, 34], [1020, 170, 32], [585, 110, 22]])}
      ${oceanFloor()}
      ${seaweed(90, 745, 250, 28)}
      ${seaweed(1110, 745, 255, 28)}
      <!-- Coral branches -->
      <path d="M180 735 L180 570 C180 520 220 520 220 570 L220 620 L255 585 C280 555 315 585 288 615 L235 675 L235 735 Z" fill="#FFFFFF"/>
      <path d="M975 735 L975 560 C975 510 1020 510 1020 560 L1020 615 L930 570 C900 555 880 595 915 612 L960 655 L960 735 Z" fill="#FFFFFF"/>
      <!-- Curvy octopus tentacles -->
      <path d="M465 485 C345 505 295 620 355 685 C385 715 435 675 415 640 C430 605 470 575 505 555 Z" fill="#FFFFFF"/>
      <path d="M735 485 C855 505 905 620 845 685 C815 715 765 675 785 640 C770 605 730 575 695 555 Z" fill="#FFFFFF"/>
      <path d="M515 525 C465 595 450 715 515 745 C565 765 580 705 555 660 L575 550 Z" fill="#FFFFFF"/>
      <path d="M685 525 C735 595 750 715 685 745 C635 765 620 705 645 660 L625 550 Z" fill="#FFFFFF"/>
      <!-- Big round octopus head -->
      <ellipse cx="600" cy="365" rx="175" ry="165" fill="#FFFFFF"/>
      <!-- Smart monocle & magnifying glass -->
      <circle cx="535" cy="368" r="20" fill="${INK}" stroke="none"/>
      <circle cx="542" cy="360" r="7" fill="#FFFFFF" stroke="none"/>
      <circle cx="665" cy="368" r="20" fill="${INK}" stroke="none"/>
      <circle cx="672" cy="360" r="7" fill="#FFFFFF" stroke="none"/>
      <circle cx="665" cy="368" r="46" fill="none" stroke-width="8"/>
      <path d="M711 382 Q730 435 700 475" fill="none" stroke-width="5"/>
      <!-- Cheerful bow-tie & smile -->
      <path d="M565 442 Q600 472 635 442" fill="none" stroke-width="6"/>
      <polygon points="555,500 600,520 555,540" fill="#FFFFFF"/>
      <polygon points="645,500 600,520 645,540" fill="#FFFFFF"/>
      <circle cx="600" cy="520" r="14" fill="#FFFFFF"/>
      <!-- Tiny explorer cap -->
      <ellipse cx="600" cy="210" rx="110" ry="26" fill="#FFFFFF"/>
      <path d="M520 210 Q600 135 680 210 Z" fill="#FFFFFF"/>
      ${fish(245, 295, 0.8, false)}
      ${starfish(595, 765, 38, 10)}
    `)
  },
  {
    id: 'ocean-veggie-buddies',
    category: 'ocean',
    title: 'Sea Veggie Helpers',
    svg: wrapSvg(`
      ${bubbles([[190, 145, 28], [1010, 155, 32], [600, 115, 24]])}
      ${sparkle(360, 210, 26)}
      ${sparkle(850, 210, 26)}
      <!-- Cozy kitchen table -->
      <rect x="110" y="595" width="980" height="205" rx="22" fill="#FFFFFF"/>
      <!-- Left Turnip Buddy -->
      <path d="M350 325 C310 245 360 190 385 265 C395 210 445 210 435 280 C475 230 505 285 450 335 Z" fill="#FFFFFF"/>
      <ellipse cx="395" cy="465" rx="122" ry="145" fill="#FFFFFF"/>
      <rect x="330" y="295" width="130" height="62" rx="18" fill="#FFFFFF"/>
      <circle cx="350" cy="285" r="34" fill="#FFFFFF"/>
      <circle cx="395" cy="268" r="38" fill="#FFFFFF"/>
      <circle cx="440" cy="285" r="34" fill="#FFFFFF"/>
      ${kawaiiEyes(395, 455, 38, 12)}
      <path d="M368 495 Q395 520 422 495" fill="none" stroke-width="6"/>
      <!-- Right Radish Buddy -->
      <path d="M770 325 C735 250 785 205 805 270 C820 215 865 225 855 288 C895 245 918 295 865 340 Z" fill="#FFFFFF"/>
      <ellipse cx="815" cy="475" rx="115" ry="132" fill="#FFFFFF"/>
      ${kawaiiEyes(815, 465, 34, 12)}
      <path d="M792 502 Q815 524 838 502" fill="none" stroke-width="6"/>
      <!-- Big Sea Cupcake in center! -->
      <path d="M525 595 L675 595 L650 715 L550 715 Z" fill="#FFFFFF"/>
      <path d="M505 595 C495 535 555 510 580 525 C595 490 635 495 645 525 C685 515 710 555 690 595 Z" fill="#FFFFFF"/>
      <circle cx="600" cy="480" r="24" fill="#FFFFFF"/>
      ${heart(600, 650, 26)}
      ${star(260, 695, 32, 14)}
      ${star(940, 695, 32, 14)}
    `)
  },
  {
    id: 'ocean-manta-sub',
    category: 'ocean',
    title: 'Manta-Ray Explorer Sub',
    svg: wrapSvg(`
      ${bubbles([[180, 175, 32], [310, 125, 18], [990, 180, 34], [1075, 290, 20], [185, 520, 24]])}
      ${oceanFloor()}
      ${seaweed(110, 745, 245, 28)}
      ${seaweed(245, 745, 180, 22)}
      ${seaweed(1090, 745, 245, 28)}
      <!-- Sweeping Manta-Ray Sub wings -->
      <path d="M225 465 C340 285 585 265 735 355 C865 345 1015 395 1045 455 C1015 515 865 565 735 555 C585 655 340 645 225 465 Z" fill="#FFFFFF"/>
      <!-- Pointy back tail -->
      <path d="M235 450 L75 425 L195 495 Z" fill="#FFFFFF"/>
      <!-- Two sweeping wing fins -->
      <path d="M475 345 C425 195 575 185 655 320 Z" fill="#FFFFFF"/>
      <path d="M475 585 C425 725 575 735 655 600 Z" fill="#FFFFFF"/>
      <!-- Cockpit window -->
      <path d="M620 400 A115 85 0 0 1 855 445 Q730 485 620 445 Z" fill="#FFFFFF"/>
      <path d="M665 390 Q730 375 790 398" fill="none" stroke-width="5"/>
      <!-- Side accent stripes & turbine vents -->
      <ellipse cx="430" cy="465" rx="68" ry="38" fill="#FFFFFF"/>
      <circle cx="430" cy="465" r="18" fill="#FFFFFF"/>
      <circle cx="945" cy="455" r="20" fill="#FFFFFF"/>
      ${fish(980, 620, 0.82, true)}
      ${starfish(590, 765, 38, 12)}
    `)
  },
  {
    id: 'ocean-turtle-rescue',
    category: 'ocean',
    title: 'Sea Turtle Family',
    svg: wrapSvg(`
      ${bubbles([[190, 175, 30], [285, 250, 18], [985, 165, 36], [1065, 275, 22], [625, 120, 26]])}
      ${oceanFloor()}
      ${seaweed(105, 745, 260, 28)}
      ${seaweed(1095, 745, 245, 28)}
      <!-- Mama Sea Turtle -->
      <ellipse cx="415" cy="545" rx="68" ry="34" transform="rotate(35 415 545)" fill="#FFFFFF"/>
      <ellipse cx="635" cy="545" rx="92" ry="40" transform="rotate(-32 635 545)" fill="#FFFFFF"/>
      <ellipse cx="330" cy="445" rx="52" ry="26" transform="rotate(-20 330 445)" fill="#FFFFFF"/>
      <!-- Turtle shell -->
      <path d="M315 445 C315 245 735 245 735 445 C735 525 315 525 315 445 Z" fill="#FFFFFF"/>
      <!-- Big friendly shell hexagon panels -->
      <ellipse cx="525" cy="370" rx="88" ry="52" fill="#FFFFFF"/>
      <path d="M365 445 Q430 405 460 465" fill="none"/>
      <path d="M685 445 Q620 405 590 465" fill="none"/>
      <path d="M525 318 L525 280"/>
      <!-- Mama turtle head -->
      <path d="M685 420 C785 375 885 395 885 455 C885 505 785 515 705 480 Z" fill="#FFFFFF"/>
      <circle cx="818" cy="436" r="14" fill="${INK}" stroke="none"/>
      <circle cx="823" cy="430" r="5" fill="#FFFFFF" stroke="none"/>
      <path d="M815 470 Q845 486 870 465" fill="none" stroke-width="5.5"/>
      <!-- Cute Baby Turtle swimming above! -->
      <ellipse cx="920" cy="290" rx="70" ry="44" fill="#FFFFFF"/>
      <circle cx="1008" cy="285" r="32" fill="#FFFFFF"/>
      <circle cx="1016" cy="278" r="7" fill="${INK}" stroke="none"/>
      <path d="M1006 296 Q1022 308 1034 295" fill="none" stroke-width="4.5"/>
      <ellipse cx="890" cy="332" rx="28" ry="14" transform="rotate(20 890 332)" fill="#FFFFFF"/>
      <!-- Baby Turtle #2 on left -->
      <ellipse cx="265" cy="285" rx="64" ry="40" fill="#FFFFFF"/>
      <circle cx="348" cy="280" r="28" fill="#FFFFFF"/>
      <circle cx="355" cy="274" r="6.5" fill="${INK}" stroke="none"/>
      <ellipse cx="235" cy="322" rx="24" ry="12" transform="rotate(20 235 322)" fill="#FFFFFF"/>
      ${shell(325, 765, 0.85)}
      ${starfish(855, 760, 42, -12)}
    `)
  },
  {
    id: 'ocean-narwhal-friends',
    category: 'ocean',
    title: 'Narwhal & Jellyfish',
    svg: wrapSvg(`
      ${bubbles([[165, 165, 28], [600, 120, 26], [1035, 180, 34], [520, 225, 18]])}
      ${oceanFloor()}
      ${seaweed(105, 745, 240, 26)}
      ${seaweed(1095, 745, 230, 26)}
      <!-- Smiling Narwhal swimming right -->
      <path d="M235 450 L135 390 L175 455 L135 520 Z" fill="#FFFFFF"/>
      <path d="M775 390 L985 265 L790 422 Z" fill="#FFFFFF"/>
      <line x1="825" y1="365" x2="848" y2="380"/>
      <line x1="885" y1="328" x2="905" y2="342"/>
      <ellipse cx="520" cy="450" rx="285" ry="132" fill="#FFFFFF"/>
      <path d="M350 530 Q520 568 690 525" fill="none" stroke-width="6"/>
      <ellipse cx="505" cy="548" rx="76" ry="30" transform="rotate(-18 505 548)" fill="#FFFFFF"/>
      <circle cx="710" cy="422" r="15" fill="${INK}" stroke="none"/>
      <circle cx="715" cy="416" r="5.5" fill="#FFFFFF" stroke="none"/>
      <ellipse cx="660" cy="462" rx="22" ry="12" fill="#FFFFFF"/>
      <path d="M708 468 Q742 490 772 465" fill="none" stroke-width="6"/>
      <!-- Friendly Jellyfish top-right -->
      <path d="M905 520 C905 420 1055 420 1055 520 Z" fill="#FFFFFF"/>
      <path d="M935 520 Q918 575 942 620" fill="none" stroke-width="7"/>
      <path d="M980 520 Q998 580 976 635" fill="none" stroke-width="7"/>
      <path d="M1025 520 Q1008 575 1032 615" fill="none" stroke-width="7"/>
      ${kawaiiEyes(980, 480, 24, 8)}
      <path d="M966 502 Q980 514 994 502" fill="none" stroke-width="4.5"/>
      ${heart(755, 225, 28)}
      ${starfish(345, 760, 42, 16)}
      ${shell(745, 765, 0.8)}
    `)
  }
];
