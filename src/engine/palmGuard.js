// Multi-layered palm rejection engine supporting active styluses, passive styluses,
// contact-size filtering, multi-touch hand clusters, pen preemption, and Pen-Only Lock.

export const PALM_STORAGE_KEY = 'sparkle_palm_mode_v1';

export const PALM_MODES = {
  SMART: 'smart',
  PEN_ONLY: 'pen-only'
};

export const PALM_DIAMETER_PX = 42;
export const PALM_AREA_PX2 = 1400;
export const PEN_COOLDOWN_MS = 2500;
export const PEN_PREEMPT_WINDOW_MS = 350;
export const PALM_BLOOM_WINDOW_MS = 180;

const STALE_TOUCH_MS = 8000;
const PEN_ONLY_HINT_WINDOW_MS = 4000;
const PEN_ONLY_HINT_COUNT = 3;

export function loadPalmMode() {
  try {
    const val = globalThis.localStorage?.getItem(PALM_STORAGE_KEY);
    return val === PALM_MODES.PEN_ONLY ? PALM_MODES.PEN_ONLY : PALM_MODES.SMART;
  } catch {
    return PALM_MODES.SMART;
  }
}

export function savePalmMode(mode) {
  const normalized = mode === PALM_MODES.PEN_ONLY ? PALM_MODES.PEN_ONLY : PALM_MODES.SMART;
  try {
    globalThis.localStorage?.setItem(PALM_STORAGE_KEY, normalized);
  } catch {
    // ignore storage quota/privacy mode errors
  }
  return normalized;
}

export function isPalmContact(e) {
  if (!e || e.pointerType !== 'touch') return false;
  const w = Number(e.width) || 0;
  const h = Number(e.height) || 0;
  return Math.max(w, h) >= PALM_DIAMETER_PX || w * h >= PALM_AREA_PX2;
}

export function isStylusEraser(e) {
  if (!e || e.pointerType !== 'pen') return false;
  return e.button === 5 || (((Number(e.buttons) || 0) & 32) !== 0);
}

export class PalmGuard {
  constructor(mode = PALM_MODES.SMART) {
    this.mode = mode === PALM_MODES.PEN_ONLY ? PALM_MODES.PEN_ONLY : PALM_MODES.SMART;
    this.lastPenTime = -Infinity;
    this.penActive = false;
    this.activeTouches = new Map();
    this.penOnlyBlockedTimes = [];
  }

  setMode(mode) {
    this.mode = mode === PALM_MODES.PEN_ONLY ? PALM_MODES.PEN_ONLY : PALM_MODES.SMART;
    this.penOnlyBlockedTimes = [];
  }

  reset() {
    this.activeTouches.clear();
    this.penActive = false;
    this.penOnlyBlockedTimes = [];
  }

  recordPenActivity(now = performance.now()) {
    this.lastPenTime = now;
  }

  onHoverMove(e, now = performance.now()) {
    if (e?.pointerType === 'pen') {
      this.recordPenActivity(now);
    }
  }

  _pruneStaleTouches(now) {
    for (const [id, info] of this.activeTouches) {
      if (now - info.downTime > STALE_TOUCH_MS) {
        this.activeTouches.delete(id);
      }
    }
  }

  evaluateDown(e, activeStrokeInfo = null, now = performance.now()) {
    this._pruneStaleTouches(now);
    const pt = e?.pointerType || 'touch';

    if (pt === 'mouse') {
      return {
        allow: true,
        preemptTouch: false,
        cancelActiveTouch: false,
        blockedByPenOnly: false,
        notifyPenOnly: false
      };
    }

    if (pt === 'pen') {
      this.penActive = true;
      this.lastPenTime = now;
      const isRecentTouch =
        activeStrokeInfo?.pointerType === 'touch' &&
        now - activeStrokeInfo.startTime <= PEN_PREEMPT_WINDOW_MS;
      return {
        allow: true,
        preemptTouch: isRecentTouch,
        cancelActiveTouch: false,
        blockedByPenOnly: false,
        notifyPenOnly: false
      };
    }

    // Touch input
    const palm = isPalmContact(e);
    this.activeTouches.set(e.pointerId, {
      x: Number(e.clientX) || 0,
      y: Number(e.clientY) || 0,
      w: Number(e.width) || 0,
      h: Number(e.height) || 0,
      downTime: now,
      isPalm: palm
    });

    if (this.mode === PALM_MODES.PEN_ONLY) {
      this.penOnlyBlockedTimes = this.penOnlyBlockedTimes.filter(
        (t) => now - t < PEN_ONLY_HINT_WINDOW_MS
      );
      this.penOnlyBlockedTimes.push(now);
      let notifyPenOnly = false;
      if (this.penOnlyBlockedTimes.length >= PEN_ONLY_HINT_COUNT) {
        this.penOnlyBlockedTimes = [];
        notifyPenOnly = true;
      }
      return {
        allow: false,
        preemptTouch: false,
        cancelActiveTouch: false,
        blockedByPenOnly: true,
        notifyPenOnly
      };
    }

    if (this.penActive || now - this.lastPenTime < PEN_COOLDOWN_MS) {
      return {
        allow: false,
        preemptTouch: false,
        cancelActiveTouch: false,
        blockedByPenOnly: false,
        notifyPenOnly: false
      };
    }

    const recentTouchActive =
      activeStrokeInfo?.pointerType === 'touch' &&
      now - activeStrokeInfo.startTime <= PALM_BLOOM_WINDOW_MS;

    if (palm) {
      return {
        allow: false,
        preemptTouch: false,
        cancelActiveTouch: recentTouchActive,
        blockedByPenOnly: false,
        notifyPenOnly: false
      };
    }

    if (this.activeTouches.size >= 3) {
      return {
        allow: false,
        preemptTouch: false,
        cancelActiveTouch: recentTouchActive,
        blockedByPenOnly: false,
        notifyPenOnly: false
      };
    }

    return {
      allow: true,
      preemptTouch: false,
      cancelActiveTouch: false,
      blockedByPenOnly: false,
      notifyPenOnly: false
    };
  }

  evaluateMove(e, activeStrokeInfo = null, now = performance.now()) {
    const pt = e?.pointerType || 'touch';

    if (pt === 'pen') {
      this.lastPenTime = now;
      const preemptTouch =
        activeStrokeInfo?.pointerType === 'touch' &&
        now - activeStrokeInfo.startTime <= PEN_PREEMPT_WINDOW_MS;
      return { cancelAsPalm: false, preemptTouch };
    }

    if (pt === 'touch') {
      const palm = isPalmContact(e);
      const existing = this.activeTouches.get(e.pointerId);
      if (existing) {
        existing.x = Number(e.clientX) || 0;
        existing.y = Number(e.clientY) || 0;
        existing.w = Number(e.width) || 0;
        existing.h = Number(e.height) || 0;
        existing.isPalm = existing.isPalm || palm;
      }
      const isCurrentTouchStroke =
        activeStrokeInfo?.pointerType === 'touch' &&
        activeStrokeInfo.pointerId === e.pointerId &&
        now - activeStrokeInfo.startTime <= PALM_BLOOM_WINDOW_MS;
      if (isCurrentTouchStroke && palm) {
        return { cancelAsPalm: true, preemptTouch: false };
      }
    }

    return { cancelAsPalm: false, preemptTouch: false };
  }

  onUpOrCancel(e, now = performance.now()) {
    if (!e) return;
    if (e.pointerType === 'pen') {
      this.penActive = false;
      this.lastPenTime = now;
    } else if (e.pointerType === 'touch') {
      this.activeTouches.delete(e.pointerId);
    }
  }
}
