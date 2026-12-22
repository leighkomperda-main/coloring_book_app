// Convert imported coloring images or paper marker photos into crisp fillable black-on-white line art
import { CANVAS_W, CANVAS_H } from '../engine/regionEngine.js';

export function convertImageToColoringPage(img, options = {}) {
  const {
    mode = 'digital', // 'digital' | 'photo'
    darkness = 55,    // 1..100 slider
    thicken = true
  } = options;

  const W = CANVAS_W;
  const H = CANVAS_H;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true });

  // White paper background with cozy padding
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  const pad = 28;
  const iw = img.naturalWidth || img.width || W;
  const ih = img.naturalHeight || img.height || H;
  const scale = Math.min((W - pad * 2) / iw, (H - pad * 2) / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.drawImage(img, (W - dw) * 0.5, (H - dh) * 0.5, dw, dh);

  const imgData = ctx.getImageData(0, 0, W, H);
  const d = imgData.data;
  const total = W * H;
  const gray = new Uint8Array(total);
  for (let i = 0, p = 0; i < total; i++, p += 4) {
    gray[i] = (d[p] * 0.299 + d[p + 1] * 0.587 + d[p + 2] * 0.114) | 0;
  }

  let ink = new Uint8Array(total);

  if (mode === 'photo') {
    // O(W*H) Integral-Image (Summed-Area Table) Local Adaptive Threshold
    // Handles uneven room shadows cleanly on photos of Sharpie/marker paper drawings!
    const sat = new Float64Array((W + 1) * (H + 1));
    const sw = W + 1;
    for (let y = 1; y <= H; y++) {
      let rowSum = 0;
      const gOff = (y - 1) * W;
      const sOff = y * sw;
      const pOff = (y - 1) * sw;
      for (let x = 1; x <= W; x++) {
        rowSum += gray[gOff + (x - 1)];
        sat[sOff + x] = sat[pOff + x] + rowSum;
      }
    }

    const radius = 15; // 31x31 window
    // darkness 1..100 -> lower offset catches lighter pencil marks; higher offset ignores paper grain
    const offset = Math.round(34 - darkness * 0.26);

    for (let y = 0; y < H; y++) {
      const y1 = Math.max(0, y - radius);
      const y2 = Math.min(H - 1, y + radius);
      const r1 = y1 * sw;
      const r2 = (y2 + 1) * sw;
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const x1 = Math.max(0, x - radius);
        const x2 = Math.min(W - 1, x + radius);
        const count = (x2 - x1 + 1) * (y2 - y1 + 1);
        const sum = sat[r2 + x2 + 1] - sat[r1 + x2 + 1] - sat[r2 + x1] + sat[r1 + x1];
        const mean = sum / count;
        if (gray[row + x] < mean - offset && gray[row + x] < 210) {
          ink[row + x] = 1;
        }
      }
    }
  } else {
    // Digital global threshold
    const thresh = Math.round(90 + darkness * 1.4); // ~91..230
    for (let i = 0; i < total; i++) {
      if (gray[i] < thresh) ink[i] = 1;
    }
  }

  // Optional 3x3 morphological dilation to thicken lines & close hairline breaks for Paint Bucket
  if (thicken) {
    const thick = new Uint8Array(total);
    for (let y = 1; y < H - 1; y++) {
      const row = y * W;
      for (let x = 1; x < W - 1; x++) {
        const i = row + x;
        if (
          ink[i] ||
          ink[i - 1] || ink[i + 1] ||
          ink[i - W] || ink[i + W] ||
          ink[i - W - 1] || ink[i - W + 1] ||
          ink[i + W - 1] || ink[i + W + 1]
        ) {
          thick[i] = 1;
        }
      }
    }
    ink = thick;
  }

  for (let i = 0, p = 0; i < total; i++, p += 4) {
    if (ink[i]) {
      d[p] = 26;
      d[p + 1] = 26;
      d[p + 2] = 46;
      d[p + 3] = 255;
    } else {
      d[p] = 255;
      d[p + 1] = 255;
      d[p + 2] = 255;
      d[p + 3] = 255;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return c;
}
