// Reusable architectural, botanical, and decorative SVG pattern helpers.
// NO copy-pasted characters here — every page draws its own unique hero & pose!

export const INK = '#1a1a2e';

export function wrapRichSvg(inner, strokeWidth = 5.2) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 840" width="1200" height="840" fill="#FFFFFF" stroke="${INK}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"><rect x="0" y="0" width="1200" height="840" fill="#FFFFFF" stroke="none"/>${inner}<rect x="14" y="14" width="1172" height="812" rx="24" fill="none" stroke="${INK}" stroke-width="6.5"/></svg>`;
}

export function mandalaRing(cx, cy, rIn, rOut, petals = 12, innerDots = true) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${rOut}" fill="#FFFFFF"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="${rIn}" fill="#FFFFFF"/>`;
  for (let i = 0; i < petals; i++) {
    const a = (i * 2 * Math.PI) / petals;
    const a1 = a - Math.PI / petals * 0.72;
    const a2 = a + Math.PI / petals * 0.72;
    const x1 = cx + Math.cos(a1) * rIn;
    const y1 = cy + Math.sin(a1) * rIn;
    const x2 = cx + Math.cos(a2) * rIn;
    const y2 = cy + Math.sin(a2) * rIn;
    const mx = cx + Math.cos(a) * rOut;
    const my = cy + Math.sin(a) * rOut;
    const c1x = cx + Math.cos(a1) * (rIn + (rOut - rIn) * 0.72);
    const c1y = cy + Math.sin(a1) * (rIn + (rOut - rIn) * 0.72);
    const c2x = cx + Math.cos(a2) * (rIn + (rOut - rIn) * 0.72);
    const c2y = cy + Math.sin(a2) * (rIn + (rOut - rIn) * 0.72);
    out += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} Q${c1x.toFixed(1)} ${c1y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)} Q${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#FFFFFF"/>`;
    if (innerDots) {
      const dx = cx + Math.cos(a) * (rIn + (rOut - rIn) * 0.42);
      const dy = cy + Math.sin(a) * (rIn + (rOut - rIn) * 0.42);
      out += `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="${Math.max(4, (rOut - rIn) * 0.14).toFixed(1)}" fill="#FFFFFF"/>`;
    }
  }
  return out;
}

export function scallopGrid(x, y, w, h, rows = 4, cols = 6) {
  const cw = w / cols;
  const rh = h / rows;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFFFF"/>`;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    const yy = y + r * rh;
    for (let c = -1; c <= cols; c++) {
      const x1 = x + c * cw + off;
      const x2 = x1 + cw;
      const cx1 = Math.max(x, x1);
      const cx2 = Math.min(x + w, x2);
      if (cx2 <= cx1 + 2) continue;
      const mx = (cx1 + cx2) * 0.5;
      out += `<path d="M${cx1.toFixed(1)} ${yy.toFixed(1)} L${cx2.toFixed(1)} ${yy.toFixed(1)} L${cx2.toFixed(1)} ${(yy + rh * 0.65).toFixed(1)} Q${mx.toFixed(1)} ${(yy + rh * 1.15).toFixed(1)} ${cx1.toFixed(1)} ${(yy + rh * 0.65).toFixed(1)} Z" fill="#FFFFFF"/>`;
    }
  }
  return out;
}

export function brickCourses(x, y, w, h, rows = 5, cols = 6) {
  const cw = w / cols;
  const rh = h / rows;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFFFF"/>`;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    const yy = y + r * rh;
    for (let c = -1; c <= cols; c++) {
      const bx1 = Math.max(x, x + c * cw + off);
      const bx2 = Math.min(x + w, x + (c + 1) * cw + off);
      if (bx2 - bx1 > 4) {
        out += `<rect x="${bx1.toFixed(1)}" y="${yy.toFixed(1)}" width="${(bx2 - bx1).toFixed(1)}" height="${rh.toFixed(1)}" fill="#FFFFFF"/>`;
      }
    }
  }
  return out;
}

export function patternStrip(x, y, w, h, motif = 'diamonds', count = 6) {
  const cw = w / count;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFFFF"/>`;
  for (let i = 0; i < count; i++) {
    const x0 = x + i * cw;
    const mx = x0 + cw * 0.5;
    const my = y + h * 0.5;
    if (motif === 'diamonds') {
      out += `<polygon points="${mx.toFixed(1)},${(y + 4).toFixed(1)} ${(x0 + cw - 4).toFixed(1)},${my.toFixed(1)} ${mx.toFixed(1)},${(y + h - 4).toFixed(1)} ${(x0 + 4).toFixed(1)},${my.toFixed(1)}" fill="#FFFFFF"/>`;
    } else if (motif === 'chevrons') {
      out += `<path d="M${x0.toFixed(1)} ${(y + h).toFixed(1)} L${mx.toFixed(1)} ${(y + 4).toFixed(1)} L${(x0 + cw).toFixed(1)} ${(y + h).toFixed(1)} Z" fill="#FFFFFF"/>`;
    } else if (motif === 'scallops') {
      out += `<path d="M${x0.toFixed(1)} ${y} L${(x0 + cw).toFixed(1)} ${y} A${(cw * 0.5).toFixed(1)} ${(h * 0.85).toFixed(1)} 0 0 1 ${x0.toFixed(1)} ${y} Z" fill="#FFFFFF"/>`;
    } else if (motif === 'circles') {
      out += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${Math.max(4, Math.min(cw, h) * 0.34).toFixed(1)}" fill="#FFFFFF"/>`;
    } else if (motif === 'hearts') {
      const s = Math.min(cw, h) * 0.34;
      out += `<path d="M${mx.toFixed(1)} ${(my + s).toFixed(1)} C${(mx - s * 1.4).toFixed(1)} ${(my - s * 0.1).toFixed(1)} ${(mx - s).toFixed(1)} ${(my - s * 1.2).toFixed(1)} ${mx.toFixed(1)} ${(my - s * 0.35).toFixed(1)} C${(mx + s).toFixed(1)} ${(my - s * 1.2).toFixed(1)} ${(mx + s * 1.4).toFixed(1)} ${(my - s * 0.1).toFixed(1)} ${mx.toFixed(1)} ${(my + s).toFixed(1)} Z" fill="#FFFFFF"/>`;
    } else {
      out += `<rect x="${x0.toFixed(1)}" y="${y}" width="${(cw * 0.5).toFixed(1)}" height="${h}" fill="#FFFFFF"/>`;
    }
  }
  return out;
}

export function stainedGlassArch(cx, topY, w, h, panes = 5) {
  const hw = w * 0.5;
  const archR = hw;
  const bodyTop = topY + archR;
  let out = `<path d="M${cx - hw} ${topY + h} L${cx - hw} ${bodyTop} A${archR} ${archR} 0 0 1 ${cx + hw} ${bodyTop} L${cx + hw} ${topY + h} Z" fill="#FFFFFF"/>`;
  out += `<line x1="${cx - hw}" y1="${bodyTop}" x2="${cx + hw}" y2="${bodyTop}"/>`;
  // Radial panes inside arch
  for (let i = 1; i < panes; i++) {
    const a = Math.PI + (i * Math.PI) / panes;
    out += `<line x1="${cx}" y1="${bodyTop}" x2="${(cx + Math.cos(a) * archR).toFixed(1)}" y2="${(bodyTop + Math.sin(a) * archR).toFixed(1)}"/>`;
  }
  out += `<circle cx="${cx}" cy="${bodyTop - archR * 0.38}" r="${(archR * 0.24).toFixed(1)}" fill="#FFFFFF"/>`;
  // Vertical mullions & crossbars
  const cols = Math.max(2, Math.floor(w / 34));
  for (let i = 1; i < cols; i++) {
    const lx = cx - hw + (i * w) / cols;
    out += `<line x1="${lx.toFixed(1)}" y1="${bodyTop}" x2="${lx.toFixed(1)}" y2="${topY + h}"/>`;
  }
  const midY = bodyTop + (topY + h - bodyTop) * 0.5;
  out += `<line x1="${cx - hw}" y1="${midY.toFixed(1)}" x2="${cx + hw}" y2="${midY.toFixed(1)}"/>`;
  return out;
}

export function roseBloom(cx, cy, r = 24) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF"/>`;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    out += `<ellipse cx="${(cx + Math.cos(a) * r * 0.55).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.55).toFixed(1)}" rx="${(r * 0.44).toFixed(1)}" ry="${(r * 0.34).toFixed(1)}" transform="rotate(${(i * 60)} ${(cx + Math.cos(a) * r * 0.55).toFixed(1)} ${(cy + Math.sin(a) * r * 0.55).toFixed(1)})" fill="#FFFFFF"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.46).toFixed(1)}" fill="#FFFFFF"/>`;
  out += `<path d="M${(cx - r * 0.24).toFixed(1)} ${cy} A${(r * 0.24).toFixed(1)} ${(r * 0.24).toFixed(1)} 0 1 1 ${(cx + r * 0.18).toFixed(1)} ${(cy + r * 0.12).toFixed(1)}" fill="none"/>`;
  return out;
}

export function tulipFlower(cx, baseY, h = 90, tilt = 0) {
  return `<g transform="translate(${cx},${baseY}) rotate(${tilt})">
    <path d="M-3 0 Q-5 ${-h * 0.5} -3 ${-h * 0.8} L3 ${-h * 0.8} Q5 ${-h * 0.5} 3 0 Z" fill="#FFFFFF"/>
    <path d="M-2 ${-h * 0.22} C-32 ${-h * 0.42} -34 ${-h * 0.72} -14 ${-h * 0.68} C-8 ${-h * 0.52} -2 ${-h * 0.4} -2 ${-h * 0.22} Z" fill="#FFFFFF"/>
    <path d="M2 ${-h * 0.18} C34 ${-h * 0.38} 36 ${-h * 0.68} 16 ${-h * 0.64} C8 ${-h * 0.48} 2 ${-h * 0.36} 2 ${-h * 0.18} Z" fill="#FFFFFF"/>
    <path d="M-22 ${-h * 0.88} C-28 ${-h * 1.18} -8 ${-h * 1.24} 0 ${-h * 1.05} C8 ${-h * 1.24} 28 ${-h * 1.18} 22 ${-h * 0.88} C20 ${-h * 0.72} -20 ${-h * 0.72} -22 ${-h * 0.88} Z" fill="#FFFFFF"/>
    <path d="M-10 ${-h * 1.08} Q0 ${-h * 1.28} 10 ${-h * 1.08} Q6 ${-h * 0.86} 0 ${-h * 0.76} Q-6 ${-h * 0.86} -10 ${-h * 1.08} Z" fill="#FFFFFF"/>
  </g>`;
}

export function sunflowerBloom(cx, cy, r = 34, stemBottom = null) {
  let out = '';
  if (stemBottom !== null) {
    out += `<rect x="${cx - 5}" y="${cy}" width="10" height="${stemBottom - cy}" rx="4" fill="#FFFFFF"/>`;
    out += `<ellipse cx="${cx - 22}" cy="${(cy + stemBottom) * 0.52}" rx="22" ry="11" transform="rotate(-24 ${cx - 22} ${(cy + stemBottom) * 0.52})" fill="#FFFFFF"/>`;
    out += `<ellipse cx="${cx + 22}" cy="${(cy + stemBottom) * 0.6}" rx="22" ry="11" transform="rotate(24 ${cx + 22} ${(cy + stemBottom) * 0.6})" fill="#FFFFFF"/>`;
  }
  const petals = 12;
  for (let i = 0; i < petals; i++) {
    const a = (i * 2 * Math.PI) / petals;
    const px = cx + Math.cos(a) * r * 0.88;
    const py = cy + Math.sin(a) * r * 0.88;
    const deg = (a * 180) / Math.PI;
    out += `<ellipse cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="${(r * 0.42).toFixed(1)}" ry="${(r * 0.19).toFixed(1)}" transform="rotate(${deg.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})" fill="#FFFFFF"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.54).toFixed(1)}" fill="#FFFFFF"/>`;
  out += `<path d="M${cx - r * 0.34} ${cy - r * 0.14} L${cx + r * 0.34} ${cy - r * 0.14}" fill="none" stroke-width="3"/>`;
  out += `<path d="M${cx - r * 0.38} ${cy + r * 0.14} L${cx + r * 0.38} ${cy + r * 0.14}" fill="none" stroke-width="3"/>`;
  out += `<path d="M${cx - r * 0.14} ${cy - r * 0.34} L${cx - r * 0.14} ${cy + r * 0.34}" fill="none" stroke-width="3"/>`;
  out += `<path d="M${cx + r * 0.14} ${cy - r * 0.34} L${cx + r * 0.14} ${cy + r * 0.34}" fill="none" stroke-width="3"/>`;
  return out;
}

export function fernCluster(x, y, h = 110, flip = false) {
  const dir = flip ? -1 : 1;
  let out = `<g transform="translate(${x},${y}) scale(${dir},1)">`;
  out += `<path d="M0 0 Q10 ${-h * 0.5} 30 ${-h}" fill="none" stroke-width="5"/>`;
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const bx = t * t * 30;
    const by = -t * h;
    const lw = (1 - t * 0.55) * 28;
    out += `<ellipse cx="${(bx - lw * 0.7).toFixed(1)}" cy="${(by - 4).toFixed(1)}" rx="${(lw * 0.72).toFixed(1)}" ry="8" transform="rotate(-22 ${(bx - lw * 0.7).toFixed(1)} ${(by - 4).toFixed(1)})" fill="#FFFFFF"/>`;
    out += `<ellipse cx="${(bx + lw * 0.7).toFixed(1)}" cy="${(by - 4).toFixed(1)}" rx="${(lw * 0.72).toFixed(1)}" ry="8" transform="rotate(22 ${(bx + lw * 0.7).toFixed(1)} ${(by - 4).toFixed(1)})" fill="#FFFFFF"/>`;
  }
  out += `</g>`;
  return out;
}

export function spottedToadstool(cx, baseY, s = 1) {
  return `<g transform="translate(${cx},${baseY}) scale(${s})">
    <path d="M-16 0 C-14 -24 -12 -46 -12 -52 L12 -52 C12 -46 14 -24 16 0 Z" fill="#FFFFFF"/>
    <path d="M-46 -46 C-46 -98 46 -98 46 -46 Q0 -34 -46 -46 Z" fill="#FFFFFF"/>
    <circle cx="-20" cy="-62" r="9" fill="#FFFFFF"/>
    <circle cx="4" cy="-76" r="10" fill="#FFFFFF"/>
    <circle cx="24" cy="-60" r="8" fill="#FFFFFF"/>
    <circle cx="-4" cy="-54" r="6" fill="#FFFFFF"/>
  </g>`;
}

export function buntingArch(x1, y1, x2, y2, count = 7, sag = 48) {
  const cx = (x1 + x2) * 0.5;
  const cy = (y1 + y2) * 0.5 + sag;
  let out = `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke-width="4.5"/>`;
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const tx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2;
    const ty = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
    out += `<polygon points="${(tx - 18).toFixed(1)},${(ty - 2).toFixed(1)} ${(tx + 18).toFixed(1)},${(ty - 2).toFixed(1)} ${tx.toFixed(1)},${(ty + 36).toFixed(1)}" fill="#FFFFFF"/>`;
    out += `<circle cx="${tx.toFixed(1)}" cy="${(ty + 11).toFixed(1)}" r="5" fill="#FFFFFF"/>`;
  }
  return out;
}

export function ornateLantern(cx, cy, ropeTop) {
  return `<g>
    <line x1="${cx}" y1="${ropeTop}" x2="${cx}" y2="${cy - 28}" stroke-width="4"/>
    <polygon points="${cx - 12},${cy - 28} ${cx + 12},${cy - 28} ${cx + 22},${cy - 18} ${cx - 22},${cy - 18}" fill="#FFFFFF"/>
    <ellipse cx="${cx}" cy="${cy + 4}" rx="20" ry="24" fill="#FFFFFF"/>
    <line x1="${cx - 8}" y1="${cy - 18}" x2="${cx - 8}" y2="${cy + 26}" stroke-width="3.5"/>
    <line x1="${cx + 8}" y1="${cy - 18}" x2="${cx + 8}" y2="${cy + 26}" stroke-width="3.5"/>
    <rect x="${cx - 12}" y="${cy + 26}" width="24" height="8" rx="3" fill="#FFFFFF"/>
    <path d="M${cx} ${cy + 34} L${cx - 6} ${cy + 46} L${cx + 6} ${cy + 46} Z" fill="#FFFFFF"/>
  </g>`;
}

export function spokedWheel(cx, cy, r, spokes = 8) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.82).toFixed(1)}" fill="#FFFFFF"/>`;
  for (let i = 0; i < spokes; i++) {
    const a = (i * Math.PI * 2) / spokes;
    out += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * r * 0.82).toFixed(1)}" y2="${(cy + Math.sin(a) * r * 0.82).toFixed(1)}" stroke-width="4.5"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.22).toFixed(1)}" fill="#FFFFFF"/>`;
  return out;
}

export function coralFan(x, y, s = 1, flip = false) {
  const dir = flip ? -1 : 1;
  return `<g transform="translate(${x},${y}) scale(${dir * s},${s})">
    <path d="M-12 0 L-10 -34 C-38 -36 -66 -62 -60 -98 C-42 -106 -30 -86 -20 -72 C-28 -112 -14 -138 6 -136 C24 -134 24 -102 14 -72 C34 -96 58 -108 66 -82 C72 -58 38 -36 12 -34 L14 0 Z" fill="#FFFFFF"/>
    <path d="M0 -18 L-28 -74 M0 -18 L4 -112 M0 -18 L38 -72" fill="none" stroke-width="4"/>
  </g>`;
}

export function nautilusSpiral(cx, cy, r = 46) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    out += `<path d="M${cx} ${cy} Q${(cx + Math.cos(a + 0.35) * r * 0.55).toFixed(1)} ${(cy + Math.sin(a + 0.35) * r * 0.55).toFixed(1)} ${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}" fill="none" stroke-width="3.8"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.38).toFixed(1)}" fill="#FFFFFF"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.16).toFixed(1)}" fill="#FFFFFF"/>`;
  return out;
}

export function seaAnemone(cx, baseY, r = 44) {
  let out = `<ellipse cx="${cx}" cy="${baseY - 12}" rx="${r}" ry="20" fill="#FFFFFF"/>`;
  for (let i = -3; i <= 3; i++) {
    const tx = cx + i * (r * 0.25);
    const ty = baseY - 46 - (3 - Math.abs(i)) * 8;
    out += `<path d="M${tx - 6} ${baseY - 22} Q${tx + i * 5} ${(baseY + ty) * 0.5} ${tx + i * 6} ${ty} A6 6 0 1 1 ${tx + i * 6 + 10} ${ty} Q${tx + i * 5 + 8} ${(baseY + ty) * 0.5} ${tx + 6} ${baseY - 22} Z" fill="#FFFFFF"/>`;
  }
  return out;
}

export function tileFloor(x, y, w, h, cols = 8, rows = 3) {
  const cw = w / cols;
  const rh = h / rows;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#FFFFFF"/>`;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out += `<rect x="${(x + c * cw).toFixed(1)}" y="${(y + r * rh).toFixed(1)}" width="${cw.toFixed(1)}" height="${rh.toFixed(1)}" fill="#FFFFFF"/>`;
      if ((r + c) % 2 === 0) {
        const mx = x + c * cw + cw * 0.5;
        const my = y + r * rh + rh * 0.5;
        out += `<polygon points="${mx.toFixed(1)},${(y + r * rh + 5).toFixed(1)} ${(x + (c + 1) * cw - 6).toFixed(1)},${my.toFixed(1)} ${mx.toFixed(1)},${(y + (r + 1) * rh - 5).toFixed(1)} ${(x + c * cw + 6).toFixed(1)},${my.toFixed(1)}" fill="#FFFFFF"/>`;
      }
    }
  }
  return out;
}

export function framedWindow(x, y, w, h, curtains = true) {
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FFFFFF"/>`;
  out += `<line x1="${x + w * 0.5}" y1="${y}" x2="${x + w * 0.5}" y2="${y + h}"/>`;
  out += `<line x1="${x}" y1="${y + h * 0.5}" x2="${x + w}" y2="${y + h * 0.5}"/>`;
  if (curtains) {
    out += `<path d="M${x - 8} ${y - 4} L${x + w * 0.28} ${y - 4} Q${x + w * 0.14} ${y + h * 0.55} ${x - 8} ${y + h + 8} Z" fill="#FFFFFF"/>`;
    out += `<path d="M${x + w + 8} ${y - 4} L${x + w * 0.72} ${y - 4} Q${x + w * 0.86} ${y + h * 0.55} ${x + w + 8} ${y + h + 8} Z" fill="#FFFFFF"/>`;
    out += `<rect x="${x - 16}" y="${y - 12}" width="${w + 32}" height="12" rx="6" fill="#FFFFFF"/>`;
  }
  out += `<rect x="${x - 10}" y="${y + h}" width="${w + 20}" height="14" rx="5" fill="#FFFFFF"/>`;
  return out;
}

export function bookshelfUnit(x, y, w, h, shelves = 3) {
  const sh = h / shelves;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#FFFFFF"/>`;
  for (let s = 0; s < shelves; s++) {
    const sy = y + (s + 1) * sh;
    out += `<line x1="${x}" y1="${sy.toFixed(1)}" x2="${x + w}" y2="${sy.toFixed(1)}" stroke-width="5"/>`;
    const books = Math.max(4, Math.floor(w / 24));
    const bw = (w - 16) / books;
    for (let b = 0; b < books; b++) {
      const bh = sh * (0.58 + ((s * 3 + b * 7) % 4) * 0.08);
      out += `<rect x="${(x + 8 + b * bw).toFixed(1)}" y="${(sy - bh).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="#FFFFFF"/>`;
    }
  }
  return out;
}

export function quiltPatches(x, y, w, h, cols = 4, rows = 3) {
  const cw = w / cols;
  const rh = h / rows;
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#FFFFFF"/>`;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const px = x + c * cw;
      const py = y + r * rh;
      out += `<rect x="${px.toFixed(1)}" y="${py.toFixed(1)}" width="${cw.toFixed(1)}" height="${rh.toFixed(1)}" fill="#FFFFFF"/>`;
      const mx = px + cw * 0.5;
      const my = py + rh * 0.5;
      if ((r + c) % 3 === 0) {
        out += `<polygon points="${mx.toFixed(1)},${(py + 6).toFixed(1)} ${(mx + 7).toFixed(1)},${(my - 6).toFixed(1)} ${(px + cw - 6).toFixed(1)},${my.toFixed(1)} ${(mx + 7).toFixed(1)},${(my + 6).toFixed(1)} ${mx.toFixed(1)},${(py + rh - 6).toFixed(1)} ${(mx - 7).toFixed(1)},${(my + 6).toFixed(1)} ${(px + 6).toFixed(1)},${my.toFixed(1)} ${(mx - 7).toFixed(1)},${(my - 6).toFixed(1)}" fill="#FFFFFF"/>`;
      } else if ((r + c) % 3 === 1) {
        out += `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(Math.min(cw, rh) * 0.25).toFixed(1)}" fill="#FFFFFF"/>`;
      } else {
        out += `<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${(px + cw).toFixed(1)}" y2="${(py + rh).toFixed(1)}"/>`;
      }
    }
  }
  return out;
}

export function happyEyes(cx, cy, spread = 34, r = 10, lashes = true) {
  let out = `<circle cx="${cx - spread}" cy="${cy}" r="${r}" fill="${INK}" stroke="none"/>
    <circle cx="${cx - spread + r * 0.34}" cy="${cy - r * 0.32}" r="${(r * 0.36).toFixed(1)}" fill="#FFFFFF" stroke="none"/>
    <circle cx="${cx + spread}" cy="${cy}" r="${r}" fill="${INK}" stroke="none"/>
    <circle cx="${cx + spread + r * 0.34}" cy="${cy - r * 0.32}" r="${(r * 0.36).toFixed(1)}" fill="#FFFFFF" stroke="none"/>`;
  if (lashes) {
    out += `<path d="M${cx - spread - r * 0.9} ${cy - r * 0.45} L${cx - spread - r * 1.4} ${cy - r * 0.95}" stroke-width="3.6"/>
      <path d="M${cx + spread + r * 0.9} ${cy - r * 0.45} L${cx + spread + r * 1.4} ${cy - r * 0.95}" stroke-width="3.6"/>`;
  }
  return out;
}

export function puffyCloud(cx, cy, s = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${s})">
    <path d="M-78 24 C-102 24 -106 -14 -74 -18 C-70 -50 -26 -58 -8 -36 C12 -64 62 -52 64 -16 C98 -16 102 24 72 24 Z" fill="#FFFFFF"/>
    <path d="M-56 12 Q-38 -2 -20 12 M18 10 Q38 -4 56 10" fill="none" stroke-width="3.5"/>
  </g>`;
}
