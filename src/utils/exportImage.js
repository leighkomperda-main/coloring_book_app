// Composite white paper + user paint layer + crisp outline overlay and export to Android Gallery or download
import { CANVAS_W, CANVAS_H } from '../engine/regionEngine.js';

export function compositeArtworkDataUrl(paintCanvas, lineCanvas) {
  const out = document.createElement('canvas');
  out.width = CANVAS_W;
  out.height = CANVAS_H;
  const ctx = out.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.drawImage(paintCanvas, 0, 0);
  ctx.drawImage(lineCanvas, 0, 0);
  return out.toDataURL('image/png');
}

export function saveDataUrlToDevice(dataUrl, filenameBase = 'sparkle-art') {
  const safeName = `${filenameBase.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'sparkle-art'}-${Date.now()}.png`;

  // Inside Android Capacitor APK, save directly into Pictures/SparkleColoringBook via MediaStore
  if (typeof window !== 'undefined' && window.AndroidGallery && typeof window.AndroidGallery.saveImage === 'function') {
    try {
      const ok = window.AndroidGallery.saveImage(dataUrl, safeName);
      if (ok) return { method: 'android', fileName: safeName };
    } catch {
      // fall through to browser download
    }
  }

  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = safeName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  return { method: 'download', fileName: safeName };
}
