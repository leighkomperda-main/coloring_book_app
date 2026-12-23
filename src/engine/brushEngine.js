// Interactive coloring brush, pattern roller, bucket fill, sticker stamp, eraser, and undo engine

import { CANVAS_W, CANVAS_H } from './regionEngine.js';
import { drawSticker, getPatternCanvas, PATTERN_DEFS } from './assets.js';
import { sound } from '../audio/soundEngine.js';
import { PalmGuard, loadPalmMode, savePalmMode, isStylusEraser } from './palmGuard.js';

const PATTERN_COLOR_MAP = new Map(PATTERN_DEFS.map((p) => [p.id, p.previewColor]));
const MAX_UNDO = 12;

const BRUSH_SIZES = {
  brush: [14, 28, 52],
  crayon: [10, 22, 42],
  marker: [20, 38, 66],
  roller: [38, 66, 102],
  eraser: [26, 52, 90],
  stamp: [74, 118, 174]
};

export class BrushEngine {
  constructor(paintCanvas, regionEngine, fx, onChange, onPalmHint = null) {
    this.canvas = paintCanvas;
    this.ctx = paintCanvas.getContext('2d', { willReadFrequently: true });
    this.regions = regionEngine;
    this.fx = fx;
    this.onChange = onChange;
    this.onPalmHint = onPalmHint;

    this.tool = 'brush';
    this.color = { id: 'sky', type: 'solid', hex: '#38B6FF' };
    this.patternId = 'glitter-rainbow-pat';
    this.paintMode = 'color'; // 'color' | 'pattern'
    this.stickerId = 'gold-star';
    this.sizeIndex = 1; // 0 = S, 1 = M, 2 = L
    this.stayInLines = false;

    this.palmGuard = new PalmGuard(loadPalmMode());
    this.undoStack = [];
    this.isDrawing = false;
    this.activePointerId = null;
    this.activePointerType = null;
    this.activeStrokeStart = 0;
    this.activeStrokeUndoPushed = false;
    this.activeEraserOverride = false;
    this.lastTouchAction = null;
    this.lastPt = null;
    this.hue = 0;
    this.activeRegionId = 0;
    this.patternCache = new Map();

    // Offscreen canvases for Stay-in-Lines brush masking
    this.baseCanvas = document.createElement('canvas');
    this.baseCanvas.width = CANVAS_W;
    this.baseCanvas.height = CANVAS_H;
    this.baseCtx = this.baseCanvas.getContext('2d');

    this.strokeCanvas = document.createElement('canvas');
    this.strokeCanvas.width = CANVAS_W;
    this.strokeCanvas.height = CANVAS_H;
    this.strokeCtx = this.strokeCanvas.getContext('2d');

    this._bindEvents();
  }

  _bindEvents() {
    this.canvas.addEventListener('pointerover', (e) => this.palmGuard.onHoverMove(e));
    this.canvas.addEventListener('pointerenter', (e) => this.palmGuard.onHoverMove(e));
    this.canvas.addEventListener('pointerdown', (e) => this._onDown(e));
    this.canvas.addEventListener('pointermove', (e) => this._onMove(e));
    this.canvas.addEventListener('pointerup', (e) => this._onUp(e));
    this.canvas.addEventListener('pointercancel', (e) => this._onCancel(e));
    window.addEventListener('blur', () => this.resetPointers());
  }

  getPalmMode() {
    return this.palmGuard.mode;
  }

  setPalmMode(mode) {
    const saved = savePalmMode(mode);
    this.palmGuard.setMode(saved);
    return saved;
  }

  resetPointers() {
    this.palmGuard.reset();
    this.isDrawing = false;
    this.activePointerId = null;
    this.activePointerType = null;
    this.activeStrokeStart = 0;
    this.activeStrokeUndoPushed = false;
    this.activeEraserOverride = false;
    this.lastTouchAction = null;
    this.lastPt = null;
    this.activeRegionId = 0;
  }

  _getCanvasPoint(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H
    };
  }

  _getPattern(targetCtx, patternId) {
    const key = `${patternId}_${targetCtx === this.ctx ? 'main' : 'stroke'}`;
    if (!this.patternCache.has(key)) {
      const pCanvas = getPatternCanvas(patternId);
      this.patternCache.set(key, targetCtx.createPattern(pCanvas, 'repeat'));
    }
    return this.patternCache.get(key);
  }

  _getStrokeSize() {
    const list = BRUSH_SIZES[this.tool] || BRUSH_SIZES.brush;
    return list[this.sizeIndex] || list[1];
  }

  get bucketMode() {
    return this.paintMode;
  }

  set bucketMode(v) {
    this.paintMode = v;
  }

  isUsingPattern() {
    return this.tool !== 'eraser' && this.tool !== 'stamp' && !this.activeEraserOverride && this.paintMode === 'pattern';
  }

  _activeStrokeInfo() {
    if (this.isDrawing) {
      return {
        pointerId: this.activePointerId,
        pointerType: this.activePointerType,
        startTime: this.activeStrokeStart
      };
    }
    return this.lastTouchAction;
  }

  _silentRollback() {
    if (this.undoStack.length > 0) {
      const prev = this.undoStack.pop();
      this.ctx.putImageData(prev, 0, 0);
    }
    this.isDrawing = false;
    this.activePointerId = null;
    this.activePointerType = null;
    this.activeStrokeStart = 0;
    this.activeStrokeUndoPushed = false;
    this.activeEraserOverride = false;
    this.lastTouchAction = null;
    this.lastPt = null;
    this.activeRegionId = 0;
    this.onChange?.({ canUndo: this.undoStack.length > 0, dirty: false });
  }

  pushUndo() {
    try {
      const snap = this.ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
      this.undoStack.push(snap);
      if (this.undoStack.length > MAX_UNDO) {
        this.undoStack.shift();
      }
      this.onChange?.({ canUndo: this.undoStack.length > 0, dirty: true });
      return true;
    } catch {
      // ignore low-memory edge case
      return false;
    }
  }

  undo() {
    if (this.undoStack.length === 0) return false;
    const prev = this.undoStack.pop();
    this.ctx.putImageData(prev, 0, 0);
    this.lastTouchAction = null;
    sound.playUndo();
    this.onChange?.({ canUndo: this.undoStack.length > 0, dirty: true });
    return true;
  }

  clearPage() {
    this.pushUndo();
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    this.lastTouchAction = null;
    sound.playClear();
    this.fx.burst(CANVAS_W * 0.5, CANVAS_H * 0.45, '#FFD600', 22);
    this.onChange?.({ canUndo: this.undoStack.length > 0, dirty: true });
  }

  resetWhite() {
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    this.undoStack = [];
    this.resetPointers();
    this.onChange?.({ canUndo: false, dirty: false });
  }

  releaseMemory() {
    this.undoStack = [];
    this.patternCache.clear();
    this.resetPointers();
  }

  _onDown(e) {
    const decision = this.palmGuard.evaluateDown(e, this._activeStrokeInfo());

    if (decision.cancelActiveTouch && this.isDrawing && this.activePointerType === 'touch' && this.activeStrokeUndoPushed) {
      this._silentRollback();
    }

    if (!decision.allow) {
      if (decision.notifyPenOnly) {
        this.onPalmHint?.();
      }
      return;
    }

    if (decision.preemptTouch) {
      if (this.isDrawing && this.activePointerType === 'touch' && this.activeStrokeUndoPushed) {
        this._silentRollback();
      } else if (this.lastTouchAction?.undoPushed) {
        this._silentRollback();
      }
    }

    if (this.isDrawing) return;

    sound.unlock();
    e.preventDefault();
    this.canvas.setPointerCapture?.(e.pointerId);
    const pt = this._getCanvasPoint(e);
    const pType = e.pointerType || 'touch';

    if (this.tool === 'bucket') {
      const undoPushed = this._applyBucketFill(pt.x, pt.y);
      this.lastTouchAction = pType === 'touch' && undoPushed
        ? { pointerId: e.pointerId, pointerType: 'touch', startTime: performance.now(), undoPushed: true }
        : null;
      return;
    }

    if (this.tool === 'stamp') {
      const undoPushed = this.pushUndo();
      const size = this._getStrokeSize();
      drawSticker(this.ctx, this.stickerId, pt.x, pt.y, size);
      sound.playStampPop();
      this.fx.burst(pt.x, pt.y, null, 18);
      this.onChange?.({ canUndo: true, dirty: true });
      this.lastTouchAction = pType === 'touch' && undoPushed
        ? { pointerId: e.pointerId, pointerType: 'touch', startTime: performance.now(), undoPushed: true }
        : null;
      return;
    }

    this.activeStrokeUndoPushed = this.pushUndo();
    this.isDrawing = true;
    this.activePointerId = e.pointerId;
    this.activePointerType = pType;
    this.activeStrokeStart = performance.now();
    this.activeEraserOverride = isStylusEraser(e);
    this.lastTouchAction = null;
    this.lastPt = pt;

    const useClip = this.stayInLines && this.tool !== 'eraser' && !this.activeEraserOverride;
    this.activeRegionId = useClip ? this.regions.getRegionAt(pt.x, pt.y) : 0;

    if (useClip && this.activeRegionId > 0) {
      this.baseCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      this.baseCtx.drawImage(this.canvas, 0, 0);
      this.strokeCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      this.regions.buildRegionMaskCanvas(this.activeRegionId);
    } else {
      this.activeRegionId = 0;
    }

    const drawCtx = this.activeRegionId > 0 ? this.strokeCtx : this.ctx;
    this._dab(drawCtx, pt, pt);
    if (this.activeRegionId > 0) {
      this._compositeClippedStroke();
    }

    const usingPattern = this.isUsingPattern();
    const isMagic = usingPattern || (this.tool !== 'eraser' && this.tool !== 'stamp' && !this.activeEraserOverride && this.color.type !== 'solid');
    const trailColor = usingPattern
      ? (PATTERN_COLOR_MAP.get(this.patternId) || null)
      : (this.color.type === 'rainbow' ? null : this.color.hex);

    if (isMagic) {
      sound.playMagicTwinkle();
      this.fx.trail(pt.x, pt.y, trailColor);
    } else {
      sound.playBrushStart();
    }
  }

  _onMove(e) {
    const moveDec = this.palmGuard.evaluateMove(e, this._activeStrokeInfo());
    if (moveDec.preemptTouch) {
      if (this.isDrawing && this.activePointerType === 'touch' && this.activeStrokeUndoPushed) {
        this._silentRollback();
      } else if (this.lastTouchAction?.undoPushed) {
        this._silentRollback();
      }
      return;
    }
    if (moveDec.cancelAsPalm) {
      if (this.isDrawing && this.activePointerType === 'touch' && this.activeStrokeUndoPushed) {
        this._silentRollback();
      }
      return;
    }

    if (!this.isDrawing || e.pointerId !== this.activePointerId) return;
    e.preventDefault();

    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    const drawCtx = this.activeRegionId > 0 ? this.strokeCtx : this.ctx;
    let moved = false;

    for (const ev of events) {
      const pt = this._getCanvasPoint(ev);
      if (this.lastPt) {
        this._dab(drawCtx, this.lastPt, pt);
        this.lastPt = pt;
        moved = true;
      }
    }

    if (moved) {
      if (this.activeRegionId > 0) {
        this._compositeClippedStroke();
      }
      const usingPattern = this.isUsingPattern();
      const isMagic = usingPattern || (this.tool !== 'eraser' && this.tool !== 'stamp' && !this.activeEraserOverride && this.color.type !== 'solid');
      const trailColor = usingPattern
        ? (PATTERN_COLOR_MAP.get(this.patternId) || null)
        : (this.color.type === 'rainbow' ? null : this.color.hex);

      if (isMagic) {
        sound.playMagicTwinkle();
        this.fx.trail(this.lastPt.x, this.lastPt.y, trailColor);
      } else if (Math.random() < 0.28 && this.tool !== 'eraser' && !this.activeEraserOverride) {
        this.fx.trail(this.lastPt.x, this.lastPt.y, this.color.hex);
      }
    }
  }

  _onUp(e) {
    this.palmGuard.onUpOrCancel(e);
    if (!this.isDrawing || e.pointerId !== this.activePointerId) return;
    this.isDrawing = false;
    this.activePointerId = null;
    this.activePointerType = null;
    this.activeStrokeStart = 0;
    this.activeStrokeUndoPushed = false;
    this.activeEraserOverride = false;
    this.lastPt = null;
    this.activeRegionId = 0;
    this.onChange?.({ canUndo: this.undoStack.length > 0, dirty: true });
  }

  _onCancel(e) {
    this.palmGuard.onUpOrCancel(e);
    if (this.isDrawing && e.pointerId === this.activePointerId) {
      if (this.activePointerType === 'touch' && this.activeStrokeUndoPushed) {
        this._silentRollback();
      } else {
        this.isDrawing = false;
        this.activePointerId = null;
        this.activePointerType = null;
        this.activeStrokeStart = 0;
        this.activeStrokeUndoPushed = false;
        this.activeEraserOverride = false;
        this.lastPt = null;
        this.activeRegionId = 0;
      }
      return;
    }
    if (
      this.lastTouchAction &&
      e.pointerId === this.lastTouchAction.pointerId &&
      this.lastTouchAction.undoPushed &&
      performance.now() - this.lastTouchAction.startTime <= 500
    ) {
      this._silentRollback();
    }
  }

  _compositeClippedStroke() {
    this.ctx.globalCompositeOperation = 'source-over';
    this.ctx.drawImage(this.baseCanvas, 0, 0);

    // Mask strokeCtx copy using cached dilated regionMaskCanvas via a quick clip composite
    const temp = this.strokeCanvas;
    this.ctx.save();
    // Draw mask on a dedicated clip path? Faster: use strokeCtx destination-in only at the end?
    // Wait: while dragging we need strokeCtx preserved unmasked, so composite mask onto a tiny scratch canvas
    if (!this.tempClipCanvas) {
      this.tempClipCanvas = document.createElement('canvas');
      this.tempClipCanvas.width = CANVAS_W;
      this.tempClipCanvas.height = CANVAS_H;
      this.tempClipCtx = this.tempClipCanvas.getContext('2d');
    }
    this.tempClipCtx.globalCompositeOperation = 'source-over';
    this.tempClipCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    this.tempClipCtx.drawImage(temp, 0, 0);
    this.tempClipCtx.globalCompositeOperation = 'destination-in';
    this.tempClipCtx.drawImage(this.regions.maskCanvas, 0, 0);
    this.ctx.drawImage(this.tempClipCanvas, 0, 0);
    this.ctx.restore();
  }

  _dab(ctx, from, to) {
    const size = this._getStrokeSize();
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (this.tool === 'eraser' || this.activeEraserOverride) {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.restore();
      return;
    }

    const usePattern = this.paintMode === 'pattern';
    let strokeStyle;
    if (usePattern) {
      strokeStyle = this._getPattern(ctx, this.patternId);
    } else if (this.color.type === 'rainbow') {
      this.hue = (this.hue + 4.5) % 360;
      strokeStyle = `hsl(${this.hue}, 96%, 55%)`;
    } else {
      strokeStyle = this.color.hex;
    }

    if (this.tool === 'crayon') {
      // Soft textured crayon grain (works with both colors and seamless patterns)
      ctx.globalAlpha = usePattern ? 0.82 : 0.72;
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 5));
      ctx.fillStyle = strokeStyle;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const bx = from.x + dx * t;
        const by = from.y + dy * t;
        for (let g = 0; g < 6; g++) {
          const rx = bx + (Math.random() - 0.5) * size * 0.92;
          const ry = by + (Math.random() - 0.5) * size * 0.92;
          ctx.globalAlpha = 0.28 + Math.random() * 0.42;
          ctx.fillRect(rx, ry, 3, 3);
        }
      }
    } else if (this.tool === 'marker') {
      // Translucent chisel-feel marker (slightly richer alpha for pattern clarity)
      ctx.globalAlpha = usePattern ? 0.55 : 0.36;
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    } else {
      // Smooth glossy Paintbrush & wide Pattern Roller
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = size;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    }

    // Add embedded sparkle flecks for Glitter colors (in color mode, including on Roller!)
    if (!usePattern && this.color.type === 'glitter') {
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const dist = Math.hypot(dx, dy);
      const count = Math.max(2, Math.floor(dist / 6));
      for (let i = 0; i < count; i++) {
        const t = Math.random();
        const sx = from.x + dx * t + (Math.random() - 0.5) * size * 0.85;
        const sy = from.y + dy * t + (Math.random() - 0.5) * size * 0.85;
        const r = 1.5 + Math.random() * 3.4;
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = Math.random() < 0.65 ? '#FFFFFF' : '#FFF59D';
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  _applyBucketFill(x, y) {
    const regionId = this.regions.getRegionAt(x, y);
    if (regionId <= 0) return false;

    const undoPushed = this.pushUndo();
    const maskCanvas = this.regions.buildRegionMaskCanvas(regionId);
    const bounds = this.regions.getRegionBounds(regionId);

    const fillLayer = document.createElement('canvas');
    fillLayer.width = CANVAS_W;
    fillLayer.height = CANVAS_H;
    const fctx = fillLayer.getContext('2d');

    if (this.paintMode === 'pattern') {
      fctx.fillStyle = fctx.createPattern(getPatternCanvas(this.patternId), 'repeat');
      fctx.fillRect(bounds.minX - 2, bounds.minY - 2, bounds.maxX - bounds.minX + 5, bounds.maxY - bounds.minY + 5);
    } else if (this.color.type === 'rainbow') {
      const grad = fctx.createLinearGradient(bounds.minX, bounds.minY, bounds.maxX, bounds.maxY);
      grad.addColorStop(0.0, '#FF4D6D');
      grad.addColorStop(0.2, '#FF9E2C');
      grad.addColorStop(0.4, '#FFE14D');
      grad.addColorStop(0.6, '#57DF4E');
      grad.addColorStop(0.8, '#38B6FF');
      grad.addColorStop(1.0, '#B36BFF');
      fctx.fillStyle = grad;
      fctx.fillRect(bounds.minX - 2, bounds.minY - 2, bounds.maxX - bounds.minX + 5, bounds.maxY - bounds.minY + 5);
    } else if (this.color.type === 'glitter') {
      fctx.fillStyle = this.color.hex;
      fctx.fillRect(bounds.minX - 2, bounds.minY - 2, bounds.maxX - bounds.minX + 5, bounds.maxY - bounds.minY + 5);
      // Sprinkle crisp glitter shimmer specks inside bounds
      const w = bounds.maxX - bounds.minX + 4;
      const h = bounds.maxY - bounds.minY + 4;
      const specks = Math.min(900, Math.max(80, Math.floor((w * h) / 420)));
      for (let i = 0; i < specks; i++) {
        const sx = bounds.minX + Math.random() * w;
        const sy = bounds.minY + Math.random() * h;
        const r = 1.4 + Math.random() * 2.8;
        fctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#FFF59D' : 'rgba(255,255,255,0.6)';
        fctx.beginPath();
        fctx.arc(sx, sy, r, 0, Math.PI * 2);
        fctx.fill();
      }
    } else {
      fctx.fillStyle = this.color.hex;
      fctx.fillRect(bounds.minX - 2, bounds.minY - 2, bounds.maxX - bounds.minX + 5, bounds.maxY - bounds.minY + 5);
    }

    // Clip fill strictly to the dilated region mask
    fctx.globalCompositeOperation = 'destination-in';
    fctx.drawImage(maskCanvas, 0, 0);

    this.ctx.drawImage(fillLayer, 0, 0);

    sound.playBucketFill();
    const burstColor = this.paintMode === 'pattern'
      ? (PATTERN_COLOR_MAP.get(this.patternId) || null)
      : (this.color.type === 'solid' ? this.color.hex : null);
    this.fx.burst(x, y, burstColor, 20);
    this.onChange?.({ canUndo: true, dirty: true });
    return undoPushed;
  }
}
