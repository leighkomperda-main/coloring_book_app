// Shared SVG primitives & kawaii illustration helpers for crisp flood-fill-ready coloring pages
export const INK = '#1a1a2e';
export const SW = 7.5;

export function wrapSvg(inner) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840" fill="#FFFFFF" stroke="${INK}" stroke-width="${SW}" stroke-linecap="round" stroke-linejoin="round"><rect x="0" y="0" width="1200" height="840" fill="#FFFFFF" stroke="none"/>${inner}</svg>`;
}

export function cloud(cx, cy, s = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-80 28 C-102 28 -108 -8 -78 -14 C-78 -48 -32 -60 -12 -34 C8 -64 62 -56 68 -20 C98 -18 106 28 74 28 Z" fill="#FFFFFF"/>
  </g>`;
}

export function sun(cx, cy, r = 56, smiling = true) {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const x1 = cx + Math.cos(a) * (r + 16);
    const y1 = cy + Math.sin(a) * (r + 16);
    const x2 = cx + Math.cos(a) * (r + 42);
    const y2 = cy + Math.sin(a) * (r + 42);
    rays += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke-width="8"/>`;
  }
  const face = smiling
    ? `<circle cx="${cx - r * 0.3}" cy="${cy - r * 0.1}" r="6" fill="${INK}" stroke="none"/>
       <circle cx="${cx + r * 0.3}" cy="${cy - r * 0.1}" r="6" fill="${INK}" stroke="none"/>
       <path d="M${cx - r * 0.28} ${cy + r * 0.22} Q${cx} ${cy + r * 0.45} ${cx + r * 0.28} ${cy + r * 0.22}" fill="none" stroke-width="5"/>`
    : '';
  return `<g>${rays}<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF"/>${face}</g>`;
}

export function hills(y1 = 610, y2 = 570) {
  return `<path d="M-20 ${y1} Q320 ${y2 - 80} 620 ${y1 - 20} T1220 ${y2} L1220 860 L-20 860 Z" fill="#FFFFFF"/>`;
}

export function doubleHills() {
  return `<path d="M-20 580 Q280 460 600 575 T1220 540 L1220 860 L-20 860 Z" fill="#FFFFFF"/>
    <path d="M-20 650 Q380 575 760 645 T1220 610 L1220 860 L-20 860 Z" fill="#FFFFFF"/>`;
}

export function star(cx, cy, r = 28, ir = 13) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : ir;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="#FFFFFF"/>`;
}

export function sparkle(cx, cy, r = 22) {
  const ir = r * 0.28;
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? r : ir;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="#FFFFFF" stroke-width="5.5"/>`;
}

export function heart(cx, cy, s = 26) {
  return `<path d="M${cx} ${cy + s * 0.85} C${cx - s * 1.3} ${cy + s * 0.05} ${cx - s * 0.95} ${cy - s * 0.95} ${cx} ${cy - s * 0.3} C${cx + s * 0.95} ${cy - s * 0.95} ${cx + s * 1.3} ${cy + s * 0.05} ${cx} ${cy + s * 0.85} Z" fill="#FFFFFF"/>`;
}

export function daisy(cx, cy, r = 34, withStem = false, stemBottom = 790) {
  let petals = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const px = cx + Math.cos(a) * r * 0.72;
    const py = cy + Math.sin(a) * r * 0.72;
    petals += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${(r * 0.44).toFixed(1)}" fill="#FFFFFF"/>`;
  }
  const stem = withStem
    ? `<rect x="${cx - 6}" y="${cy + r * 0.3}" width="12" height="${Math.max(40, stemBottom - cy - r * 0.3)}" rx="6" fill="#FFFFFF"/>
       <ellipse cx="${cx - 26}" cy="${cy + r * 1.8}" rx="24" ry="12" transform="rotate(-25 ${cx - 26} ${cy + r * 1.8})" fill="#FFFFFF"/>
       <ellipse cx="${cx + 26}" cy="${cy + r * 2.1}" rx="24" ry="12" transform="rotate(25 ${cx + 26} ${cy + r * 2.1})" fill="#FFFFFF"/>`
    : '';
  return `<g>${stem}${petals}<circle cx="${cx}" cy="${cy}" r="${(r * 0.42).toFixed(1)}" fill="#FFFFFF"/></g>`;
}

export function kawaiiEyes(cx, cy, gap = 42, r = 13) {
  return `<g stroke="none">
    <circle cx="${cx - gap}" cy="${cy}" r="${r}" fill="${INK}"/>
    <circle cx="${cx - gap + r * 0.32}" cy="${cy - r * 0.32}" r="${r * 0.36}" fill="#FFFFFF"/>
    <circle cx="${cx + gap}" cy="${cy}" r="${r}" fill="${INK}"/>
    <circle cx="${cx + gap + r * 0.32}" cy="${cy - r * 0.32}" r="${r * 0.36}" fill="#FFFFFF"/>
  </g>`;
}

export function sleepyEyes(cx, cy, gap = 42, w = 18) {
  return `<g fill="none" stroke-width="6">
    <path d="M${cx - gap - w} ${cy} Q${cx - gap} ${cy + w * 0.8} ${cx - gap + w} ${cy}"/>
    <path d="M${cx + gap - w} ${cy} Q${cx + gap} ${cy + w * 0.8} ${cx + gap + w} ${cy}"/>
  </g>`;
}

export function rainbowArch(cx, cy, outerR = 380, band = 32, bands = 5) {
  let paths = '';
  for (let i = 0; i < bands; i++) {
    const r = outerR - i * band;
    const ir = r - band;
    paths += `<path d="M${cx - r} ${cy} A${r} ${r} 0 0 1 ${cx + r} ${cy} L${cx + ir} ${cy} A${ir} ${ir} 0 0 0 ${cx - ir} ${cy} Z" fill="#FFFFFF"/>`;
  }
  return `<g>${paths}</g>`;
}

export function picketFence(y = 560, startX = -10, count = 10, spacing = 74) {
  let pickets = `<rect x="${startX}" y="${y + 42}" width="${count * spacing}" height="20" fill="#FFFFFF"/>
    <rect x="${startX}" y="${y + 92}" width="${count * spacing}" height="20" fill="#FFFFFF"/>`;
  for (let i = 0; i < count; i++) {
    const x = startX + 16 + i * spacing;
    pickets += `<path d="M${x} ${y + 150} L${x} ${y + 24} L${x + 20} ${y} L${x + 40} ${y + 24} L${x + 40} ${y + 150} Z" fill="#FFFFFF"/>`;
  }
  return `<g>${pickets}</g>`;
}

export function bubbles(list) {
  return list.map(([x, y, r]) =>
    `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>
     <path d="M${x - r * 0.48} ${y - r * 0.2} A${r * 0.5} ${r * 0.5} 0 0 1 ${x - r * 0.12} ${y - r * 0.55}" fill="none" stroke-width="4.5"/></g>`
  ).join('');
}

export function seaweed(x, baseY, h = 190, w = 26) {
  return `<path d="M${x} ${baseY} C${x - w * 1.4} ${baseY - h * 0.25} ${x + w * 1.4} ${baseY - h * 0.55} ${x - w * 0.6} ${baseY - h * 0.8} Q${x} ${baseY - h * 1.08} ${x + w * 0.4} ${baseY - h * 0.78} C${x + w * 2} ${baseY - h * 0.48} ${x - w * 0.5} ${baseY - h * 0.2} ${x + w * 0.7} ${baseY} Z" fill="#FFFFFF"/>`;
}

export function waves(y = 650, amp = 22, count = 6) {
  const step = 1240 / count;
  let d = `M-20 ${y}`;
  for (let i = 0; i < count; i++) {
    const x0 = -20 + i * step;
    d += ` Q${x0 + step * 0.25} ${y - amp} ${x0 + step * 0.5} ${y} T${x0 + step} ${y}`;
  }
  d += ` L1220 860 L-20 860 Z`;
  return `<path d="${d}" fill="#FFFFFF"/>`;
}

export function butterfly(cx, cy, s = 1, rot = 0) {
  return `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${s})">
    <path d="M-8 -8 Q-58 -58 -76 -12 Q-82 22 -14 14 Z" fill="#FFFFFF"/>
    <path d="M8 -8 Q58 -58 76 -12 Q82 22 14 14 Z" fill="#FFFFFF"/>
    <path d="M-10 10 Q-52 38 -36 62 Q-12 72 -4 26 Z" fill="#FFFFFF"/>
    <path d="M10 10 Q52 38 36 62 Q12 72 4 26 Z" fill="#FFFFFF"/>
    <rect x="-10" y="-26" width="20" height="66" rx="10" fill="#FFFFFF"/>
    <path d="M-5 -24 Q-18 -46 -26 -42" fill="none" stroke-width="5"/>
    <path d="M5 -24 Q18 -46 26 -42" fill="none" stroke-width="5"/>
    <circle cx="-38" cy="-12" r="10" fill="#FFFFFF"/>
    <circle cx="38" cy="-12" r="10" fill="#FFFFFF"/>
  </g>`;
}

export function cupcakeBody(cx, cy, s = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-92 10 L92 10 L68 128 L-68 128 Z" fill="#FFFFFF"/>
    <line x1="-54" y1="10" x2="-40" y2="128"/>
    <line x1="-18" y1="10" x2="-12" y2="128"/>
    <line x1="18" y1="10" x2="12" y2="128"/>
    <line x1="54" y1="10" x2="40" y2="128"/>
    <path d="M-108 16 C-122 -28 -78 -56 -48 -46 C-42 -84 2 -98 30 -72 C62 -92 108 -68 100 -34 C126 -24 120 18 92 18 Z" fill="#FFFFFF"/>
    <circle cx="0" cy="-102" r="24" fill="#FFFFFF"/>
    <path d="M4 -124 Q18 -150 38 -144" fill="none" stroke-width="6"/>
  </g>`;
}

export function crown(cx, cy, s = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-76 42 L-84 -32 L-34 4 L0 -56 L34 4 L84 -32 L76 42 Z" fill="#FFFFFF"/>
    <circle cx="-84" cy="-36" r="10" fill="#FFFFFF"/>
    <circle cx="0" cy="-60" r="12" fill="#FFFFFF"/>
    <circle cx="84" cy="-36" r="10" fill="#FFFFFF"/>
    <circle cx="-38" cy="20" r="10" fill="#FFFFFF"/>
    <circle cx="0" cy="20" r="12" fill="#FFFFFF"/>
    <circle cx="38" cy="20" r="10" fill="#FFFFFF"/>
  </g>`;
}

export function shell(cx, cy, s = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-28 48 C-78 14 -82 -44 -34 -56 C-10 -68 10 -68 34 -56 C82 -44 78 14 28 48 Z" fill="#FFFFFF"/>
    <line x1="0" y1="46" x2="-42" y2="-40"/>
    <line x1="0" y1="46" x2="-16" y2="-56"/>
    <line x1="0" y1="46" x2="16" y2="-56"/>
    <line x1="0" y1="46" x2="42" y2="-40"/>
  </g>`;
}

export function starfish(cx, cy, r = 52, rot = 0) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (rot * Math.PI) / 180 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.44;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<g><polygon points="${pts.join(' ')}" fill="#FFFFFF"/>
    <circle cx="${cx - 10}" cy="${cy - 4}" r="4.5" fill="${INK}" stroke="none"/>
    <circle cx="${cx + 10}" cy="${cy - 4}" r="4.5" fill="${INK}" stroke="none"/>
    <path d="M${cx - 8} ${cy + 9} Q${cx} ${cy + 16} ${cx + 8} ${cy + 9}" fill="none" stroke-width="4.5"/></g>`;
}

export function fish(cx, cy, s = 1, flip = false) {
  const sx = flip ? -s : s;
  return `<g transform="translate(${cx},${cy}) scale(${sx},${s})">
    <path d="M-54 0 L-88 -28 L-88 28 Z" fill="#FFFFFF"/>
    <ellipse cx="0" cy="0" rx="58" ry="36" fill="#FFFFFF"/>
    <path d="M-12 -34 Q8 -56 26 -30" fill="#FFFFFF"/>
    <path d="M-8 0 Q-18 -14 -24 0 Q-18 14 -8 0 Z" fill="#FFFFFF"/>
    <circle cx="28" cy="-8" r="8" fill="${INK}" stroke="none"/>
    <circle cx="31" cy="-11" r="3" fill="#FFFFFF" stroke="none"/>
    <path d="M40 10 Q48 16 54 8" fill="none" stroke-width="4.5"/>
  </g>`;
}

export function pawPrint(cx, cy, s = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <ellipse cx="0" cy="14" rx="22" ry="17" fill="#FFFFFF"/>
    <circle cx="-24" cy="-8" r="9" fill="#FFFFFF"/>
    <circle cx="-9" cy="-22" r="9" fill="#FFFFFF"/>
    <circle cx="9" cy="-22" r="9" fill="#FFFFFF"/>
    <circle cx="24" cy="-8" r="9" fill="#FFFFFF"/>
  </g>`;
}

export function musicNote(cx, cy, s = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-16 26 L-16 -26 L22 -36 L22 18" fill="none" stroke-width="8"/>
    <ellipse cx="-26" cy="26" rx="14" ry="10" transform="rotate(-18 -26 26)" fill="#FFFFFF"/>
    <ellipse cx="12" cy="18" rx="14" ry="10" transform="rotate(-18 12 18)" fill="#FFFFFF"/>
    <path d="M-16 -12 L22 -22" stroke-width="8"/>
  </g>`;
}
