// Connected-component region engine for crisp Paint Bucket fills and Stay-in-Lines brush masking

export const CANVAS_W = 1200;
export const CANVAS_H = 840;

export class RegionEngine {
  constructor() {
    this.width = CANVAS_W;
    this.height = CANVAS_H;
    this.regionMap = new Int32Array(this.width * this.height);
    this.isLine = new Uint8Array(this.width * this.height);
    this.regionBounds = [];
    this.queue = new Int32Array(this.width * this.height);

    this.workCanvas = document.createElement('canvas');
    this.workCanvas.width = this.width;
    this.workCanvas.height = this.height;
    this.workCtx = this.workCanvas.getContext('2d', { willReadFrequently: true });

    this.maskCanvas = document.createElement('canvas');
    this.maskCanvas.width = this.width;
    this.maskCanvas.height = this.height;
    this.maskCtx = this.maskCanvas.getContext('2d');
    this.maskImageData = this.maskCtx.createImageData(this.width, this.height);
  }

  _loadImage(source) {
    return new Promise((resolve, reject) => {
      let revokeUrl = null;
      const img = new Image();
      img.onload = () => {
        if (revokeUrl) URL.revokeObjectURL(revokeUrl);
        resolve(img);
      };
      img.onerror = (err) => {
        if (revokeUrl) URL.revokeObjectURL(revokeUrl);
        reject(err);
      };

      const trimmed = source.trim();
      if (trimmed.startsWith('<svg')) {
        const blob = new Blob([trimmed], { type: 'image/svg+xml;charset=utf-8' });
        revokeUrl = URL.createObjectURL(blob);
        img.src = revokeUrl;
      } else {
        img.src = trimmed;
      }
    });
  }

  async loadPageLineArt(svgOrDataUrl, lineCanvas) {
    const img = await this._loadImage(svgOrDataUrl);
    const W = this.width;
    const H = this.height;

    // 1. Render source onto pure white background
    this.workCtx.fillStyle = '#FFFFFF';
    this.workCtx.fillRect(0, 0, W, H);
    // Fit nicely inside 1200x840 preserving aspect ratio
    const scale = Math.min(W / (img.naturalWidth || W), H / (img.naturalHeight || H));
    const dw = (img.naturalWidth || W) * scale;
    const dh = (img.naturalHeight || H) * scale;
    const dx = (W - dw) * 0.5;
    const dy = (H - dh) * 0.5;
    this.workCtx.drawImage(img, dx, dy, dw, dh);

    const src = this.workCtx.getImageData(0, 0, W, H).data;

    // 2. Build transparent dark-ink line overlay for #line-canvas
    const lineCtx = lineCanvas.getContext('2d');
    const out = lineCtx.createImageData(W, H);
    const od = out.data;

    for (let i = 0, p = 0; i < W * H; i++, p += 4) {
      const lum = src[p] * 0.299 + src[p + 1] * 0.587 + src[p + 2] * 0.114;
      if (lum < 215) {
        const alpha = lum < 80 ? 255 : Math.min(255, Math.round(((215 - lum) / 135) * 255));
        od[p] = 26;
        od[p + 1] = 26;
        od[p + 2] = 46;
        od[p + 3] = alpha;
        this.isLine[i] = lum < 175 ? 1 : 0;
      } else {
        od[p + 3] = 0;
        this.isLine[i] = 0;
      }
    }
    lineCtx.putImageData(out, 0, 0);

    // 3. Connected-component labeling (BFS) for zero-latency tap lookup & masking
    this.regionMap.fill(0);
    this.regionBounds = [null]; // 1-indexed
    const queue = this.queue;
    let regionId = 0;

    for (let y = 0; y < H; y++) {
      const rowOff = y * W;
      for (let x = 0; x < W; x++) {
        const idx = rowOff + x;
        if (this.isLine[idx] || this.regionMap[idx] !== 0) continue;

        regionId++;
        this.regionMap[idx] = regionId;
        let head = 0;
        let tail = 0;
        queue[tail++] = idx;

        let minX = x, maxX = x, minY = y, maxY = y;

        while (head < tail) {
          const cur = queue[head++];
          const cy = (cur / W) | 0;
          const cx = cur - cy * W;
          if (cx < minX) minX = cx;
          if (cx > maxX) maxX = cx;
          if (cy < minY) minY = cy;
          if (cy > maxY) maxY = cy;

          if (cx > 0) {
            const n = cur - 1;
            if (!this.isLine[n] && this.regionMap[n] === 0) {
              this.regionMap[n] = regionId;
              queue[tail++] = n;
            }
          }
          if (cx + 1 < W) {
            const n = cur + 1;
            if (!this.isLine[n] && this.regionMap[n] === 0) {
              this.regionMap[n] = regionId;
              queue[tail++] = n;
            }
          }
          if (cy > 0) {
            const n = cur - W;
            if (!this.isLine[n] && this.regionMap[n] === 0) {
              this.regionMap[n] = regionId;
              queue[tail++] = n;
            }
          }
          if (cy + 1 < H) {
            const n = cur + W;
            if (!this.isLine[n] && this.regionMap[n] === 0) {
              this.regionMap[n] = regionId;
              queue[tail++] = n;
            }
          }
        }

        this.regionBounds[regionId] = { minX, minY, maxX, maxY };
      }
    }
  }

  getRegionAt(x, y) {
    const W = this.width;
    const H = this.height;
    const ix = Math.max(0, Math.min(W - 1, Math.round(x)));
    const iy = Math.max(0, Math.min(H - 1, Math.round(y)));
    const id = this.regionMap[iy * W + ix];
    if (id > 0) return id;

    // Tiny spiral search if the stylus touched directly on a black outline
    for (let r = 1; r <= 7; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;
          const nx = ix + dx;
          const ny = iy + dy;
          if (nx < 0 || nx >= W || ny < 0 || ny >= H) continue;
          const nid = this.regionMap[ny * W + nx];
          if (nid > 0) return nid;
        }
      }
    }
    return 0;
  }

  getRegionBounds(regionId) {
    return this.regionBounds[regionId] || { minX: 0, minY: 0, maxX: this.width - 1, maxY: this.height - 1 };
  }

  // Build opaque mask for regionId dilated 2px into neighboring line pixels so fills have zero white halo
  buildRegionMaskCanvas(regionId) {
    const W = this.width;
    const H = this.height;
    const bounds = this.getRegionBounds(regionId);
    const md = this.maskImageData.data;
    md.fill(0);

    const x0 = Math.max(0, bounds.minX - 2);
    const x1 = Math.min(W - 1, bounds.maxX + 2);
    const y0 = Math.max(0, bounds.minY - 2);
    const y1 = Math.min(H - 1, bounds.maxY + 2);
    const map = this.regionMap;
    const line = this.isLine;

    for (let y = y0; y <= y1; y++) {
      const rowOff = y * W;
      for (let x = x0; x <= x1; x++) {
        const idx = rowOff + x;
        let inside = map[idx] === regionId;

        if (!inside && line[idx]) {
          // Bleed up to 2px underneath opaque black line outlines
          outer: for (let dy = -2; dy <= 2; dy++) {
            const ny = y + dy;
            if (ny < 0 || ny >= H) continue;
            const nrow = ny * W;
            for (let dx = -2; dx <= 2; dx++) {
              const nx = x + dx;
              if (nx < 0 || nx >= W) continue;
              if (map[nrow + nx] === regionId) {
                inside = true;
                break outer;
              }
            }
          }
        }

        if (inside) {
          const p = idx * 4;
          md[p] = 255;
          md[p + 1] = 255;
          md[p + 2] = 255;
          md[p + 3] = 255;
        }
      }
    }

    this.maskCtx.putImageData(this.maskImageData, 0, 0);
    return this.maskCanvas;
  }

  release() {
    this.regionBounds = [];
  }
}
