// Convert color photos (board books, storybooks, scenes), paper marker sketches,
// or B&W printables into crisp, flood-fill-ready black-on-white coloring pages.
import { CANVAS_W, CANVAS_H } from '../engine/regionEngine.js';

const MAX_SRC_DIM = 1600;

/**
 * Load an uploaded/captured image file with proper EXIF orientation baked into
 * a normalized offscreen canvas (fixes sideways/rotated Android camera photos).
 */
export async function normalizeImageFile(file) {
  let source = null;
  let width = 0;
  let height = 0;
  let closeable = null;

  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
      source = bitmap;
      width = bitmap.width;
      height = bitmap.height;
      closeable = bitmap;
    } catch {
      // Fallback below for older WebViews or SVG blobs
    }
  }

  if (!source) {
    const img = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    source = img;
    width = img.naturalWidth || img.width || CANVAS_W;
    height = img.naturalHeight || img.height || CANVAS_H;
  }

  const scale = Math.min(1, MAX_SRC_DIM / Math.max(width, height, 1));
  const outW = Math.max(1, Math.round(width * scale));
  const outH = Math.max(1, Math.round(height * scale));
  const c = document.createElement('canvas');
  c.width = outW;
  c.height = outH;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, outW, outH);
  ctx.drawImage(source, 0, 0, outW, outH);

  if (closeable && typeof closeable.close === 'function') {
    closeable.close();
  }
  return c;
}

/**
 * Render source canvas into 1200x840 with rotation (0/90/180/270),
 * fitMode ('cover' Fill Screen vs 'contain' Fit All), zoom (1..3), and clamped panX/panY.
 */
export function renderTransformedSource(srcCanvas, options = {}) {
  const {
    rotation = 0,
    fitMode = 'cover',
    zoom = 1,
    panX = 0,
    panY = 0
  } = options;

  const W = CANVAS_W;
  const H = CANVAS_H;
  const out = document.createElement('canvas');
  out.width = W;
  out.height = H;
  const ctx = out.getContext('2d', { willReadFrequently: true });

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  if (!srcCanvas) {
    return { canvas: out, clampedPanX: 0, clampedPanY: 0 };
  }

  const rot = ((rotation % 360) + 360) % 360;
  const swapped = rot === 90 || rot === 270;
  const sw = srcCanvas.width;
  const sh = srcCanvas.height;
  const rw = swapped ? sh : sw;
  const rh = swapped ? sw : sh;

  const baseScale = fitMode === 'cover'
    ? Math.max(W / rw, H / rh)
    : Math.min((W - 36) / rw, (H - 36) / rh);

  const safeZoom = Math.max(1, Math.min(3, Number(zoom) || 1));
  const totalScale = baseScale * safeZoom;
  const dispW = rw * totalScale;
  const dispH = rh * totalScale;

  const maxPanX = Math.max(0, (dispW - W) * 0.5);
  const maxPanY = Math.max(0, (dispH - H) * 0.5);
  const clampedPanX = Math.max(-maxPanX, Math.min(maxPanX, Number(panX) || 0));
  const clampedPanY = Math.max(-maxPanY, Math.min(maxPanY, Number(panY) || 0));

  ctx.save();
  ctx.translate(W * 0.5 + clampedPanX, H * 0.5 + clampedPanY);
  ctx.rotate((rot * Math.PI) / 180);
  ctx.scale(totalScale, totalScale);
  ctx.drawImage(srcCanvas, -sw * 0.5, -sh * 0.5);
  ctx.restore();

  return { canvas: out, clampedPanX, clampedPanY };
}

/**
 * Separable 5-tap Gaussian blur [1, 4, 6, 4, 1] / 16 across R, G, B channels
 * to smooth glossy board-book glare, halftone dots, and sensor grain.
 */
function blurRgb5Tap(rgba, W, H) {
  const total = W * H;
  const tmpR = new Float32Array(total);
  const tmpG = new Float32Array(total);
  const tmpB = new Float32Array(total);
  const outR = new Float32Array(total);
  const outG = new Float32Array(total);
  const outB = new Float32Array(total);

  // Horizontal pass
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let x = 0; x < W; x++) {
      const xm2 = x > 1 ? x - 2 : 0;
      const xm1 = x > 0 ? x - 1 : 0;
      const xp1 = x + 1 < W ? x + 1 : W - 1;
      const xp2 = x + 2 < W ? x + 2 : W - 1;

      const i0 = (row + xm2) * 4;
      const i1 = (row + xm1) * 4;
      const i2 = (row + x) * 4;
      const i3 = (row + xp1) * 4;
      const i4 = (row + xp2) * 4;

      const idx = row + x;
      tmpR[idx] = (rgba[i0] + rgba[i1] * 4 + rgba[i2] * 6 + rgba[i3] * 4 + rgba[i4]) * 0.0625;
      tmpG[idx] = (rgba[i0 + 1] + rgba[i1 + 1] * 4 + rgba[i2 + 1] * 6 + rgba[i3 + 1] * 4 + rgba[i4 + 1]) * 0.0625;
      tmpB[idx] = (rgba[i0 + 2] + rgba[i1 + 2] * 4 + rgba[i2 + 2] * 6 + rgba[i3 + 2] * 4 + rgba[i4 + 2]) * 0.0625;
    }
  }

  // Vertical pass
  for (let y = 0; y < H; y++) {
    const ym2 = (y > 1 ? y - 2 : 0) * W;
    const ym1 = (y > 0 ? y - 1 : 0) * W;
    const y0 = y * W;
    const yp1 = (y + 1 < H ? y + 1 : H - 1) * W;
    const yp2 = (y + 2 < H ? y + 2 : H - 1) * W;
    for (let x = 0; x < W; x++) {
      const idx = y0 + x;
      outR[idx] = (tmpR[ym2 + x] + tmpR[ym1 + x] * 4 + tmpR[idx] * 6 + tmpR[yp1 + x] * 4 + tmpR[yp2 + x]) * 0.0625;
      outG[idx] = (tmpG[ym2 + x] + tmpG[ym1 + x] * 4 + tmpG[idx] * 6 + tmpG[yp1 + x] * 4 + tmpG[yp2 + x]) * 0.0625;
      outB[idx] = (tmpB[ym2 + x] + tmpB[ym1 + x] * 4 + tmpB[idx] * 6 + tmpB[yp1 + x] * 4 + tmpB[yp2 + x]) * 0.0625;
    }
  }

  return { r: outR, g: outG, b: outB };
}

function buildIntegralImage(gray, W, H) {
  const sw = W + 1;
  const sat = new Float64Array(sw * (H + 1));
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
  return sat;
}

function despeckle(ink, W, H) {
  const out = new Uint8Array(ink.length);
  for (let y = 1; y < H - 1; y++) {
    const row = y * W;
    for (let x = 1; x < W - 1; x++) {
      const i = row + x;
      if (!ink[i]) continue;
      const neighbors =
        ink[i - 1] + ink[i + 1] +
        ink[i - W] + ink[i + W] +
        ink[i - W - 1] + ink[i - W + 1] +
        ink[i + W - 1] + ink[i + W + 1];
      if (neighbors >= 2) {
        out[i] = 1;
      }
    }
  }
  return out;
}

function dilate3x3(ink, W, H) {
  const thick = new Uint8Array(ink.length);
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
  return thick;
}

/**
 * Convert source canvas into a crisp 1200x840 black-on-white coloring page.
 * Modes:
 *   - 'color-photo': Board book / full-color photo edge + dark-ink valley extractor
 *   - 'paper-sketch': Adaptive threshold for black marker/pencil sketches on paper
 *   - 'bw-page': Crisp global threshold for downloaded B&W printables
 */
export function convertImageToColoringPage(srcCanvas, options = {}) {
  const {
    mode = 'color-photo',
    darkness = 55, // 1..100 slider (higher = picks up more detail / bolder lines)
    thicken = true,
    rotation = 0,
    fitMode = 'cover',
    zoom = 1,
    panX = 0,
    panY = 0
  } = options;

  const W = CANVAS_W;
  const H = CANVAS_H;
  const { canvas: c } = renderTransformedSource(srcCanvas, {
    rotation,
    fitMode,
    zoom,
    panX,
    panY
  });
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const imgData = ctx.getImageData(0, 0, W, H);
  const d = imgData.data;
  const total = W * H;
  const gray = new Uint8Array(total);
  for (let i = 0, p = 0; i < total; i++, p += 4) {
    gray[i] = (d[p] * 0.299 + d[p + 1] * 0.587 + d[p + 2] * 0.114) | 0;
  }

  let ink = new Uint8Array(total);

  if (mode === 'color-photo') {
    // 1. Smooth RGB separately to suppress paper grain & glossy halftone dots
    const { r, g, b } = blurRgb5Tap(d, W, H);
    const smoothGray = new Float32Array(total);
    for (let i = 0; i < total; i++) {
      smoothGray[i] = r[i] * 0.299 + g[i] * 0.587 + b[i] * 0.114;
    }

    // 2. Local dark-ink valley detector (radius 5 -> catches printed book outlines without filling solid dark skies)
    const sat = buildIntegralImage(smoothGray, W, H);
    const sw = W + 1;
    const rad = 5;

    // Higher darkness slider => lower thresholds => more detail lines kept
    const edgeThresh = Math.round(230 - darkness * 1.55);   // ~75..228
    const valleyThresh = Math.round(32 - darkness * 0.22);  // ~10..32

    for (let y = 1; y < H - 1; y++) {
      const row = y * W;
      const y1 = Math.max(0, y - rad);
      const y2 = Math.min(H - 1, y + rad);
      const r1 = y1 * sw;
      const r2 = (y2 + 1) * sw;
      for (let x = 1; x < W - 1; x++) {
        const i = row + x;
        const tl = i - W - 1, tc = i - W, tr = i - W + 1;
        const ml = i - 1, mr = i + 1;
        const bl = i + W - 1, bc = i + W, br = i + W + 1;

        // Multi-channel Color Sobel gradient (detects red-on-green boundaries of equal luminance!)
        const gxR = -r[tl] + r[tr] - 2 * r[ml] + 2 * r[mr] - r[bl] + r[br];
        const gyR = -r[tl] - 2 * r[tc] - r[tr] + r[bl] + 2 * r[bc] + r[br];
        const eR = Math.abs(gxR) + Math.abs(gyR);

        const gxG = -g[tl] + g[tr] - 2 * g[ml] + 2 * g[mr] - g[bl] + g[br];
        const gyG = -g[tl] - 2 * g[tc] - g[tr] + g[bl] + 2 * g[bc] + g[br];
        const eG = Math.abs(gxG) + Math.abs(gyG);

        const gxB = -b[tl] + b[tr] - 2 * b[ml] + 2 * b[mr] - b[bl] + b[br];
        const gyB = -b[tl] - 2 * b[tc] - b[tr] + b[bl] + 2 * b[bc] + b[br];
        const eB = Math.abs(gxB) + Math.abs(gyB);

        const edge = eR > eG ? (eR > eB ? eR : eB) : (eG > eB ? eG : eB);

        let isInk = edge > edgeThresh;
        if (!isInk && smoothGray[i] < 145) {
          const x1 = Math.max(0, x - rad);
          const x2 = Math.min(W - 1, x + rad);
          const count = (x2 - x1 + 1) * (y2 - y1 + 1);
          const mean = (sat[r2 + x2 + 1] - sat[r1 + x2 + 1] - sat[r2 + x1] + sat[r1 + x1]) / count;
          if (mean - smoothGray[i] > valleyThresh) {
            isInk = true;
          }
        }
        if (isInk) ink[i] = 1;
      }
    }

    ink = despeckle(ink, W, H);
  } else if (mode === 'paper-sketch' || mode === 'photo') {
    // O(W*H) integral-image local adaptive threshold (31x31 window) for marker sketches on paper
    const sat = buildIntegralImage(gray, W, H);
    const sw = W + 1;
    const radius = 15;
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
        const mean = (sat[r2 + x2 + 1] - sat[r1 + x2 + 1] - sat[r2 + x1] + sat[r1 + x1]) / count;
        if (gray[row + x] < mean - offset && gray[row + x] < 210) {
          ink[row + x] = 1;
        }
      }
    }
    ink = despeckle(ink, W, H);
  } else {
    // 'bw-page' global threshold for crisp digital B&W coloring pages
    const thresh = Math.round(90 + darkness * 1.4);
    for (let i = 0; i < total; i++) {
      if (gray[i] < thresh) ink[i] = 1;
    }
  }

  if (thicken) {
    ink = dilate3x3(ink, W, H);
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
