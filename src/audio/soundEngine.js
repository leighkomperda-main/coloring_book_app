// Pure Web Audio API magical chime & sparkle synthesizer (100% offline, zero latency)

const STORAGE_KEY = 'sparkle_coloring_sound_enabled';
const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.lastTwinkleAt = 0;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) this.enabled = saved === 'true';
    } catch {
      this.enabled = true;
    }
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    try {
      localStorage.setItem(STORAGE_KEY, String(this.enabled));
    } catch {
      // ignore storage errors
    }
    if (this.enabled) {
      this.unlock();
      this.playToggle(true);
    }
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.28;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _canPlay() {
    if (!this.enabled) return false;
    this.unlock();
    return Boolean(this.ctx && this.master);
  }

  _bell(freq, startTime, duration = 0.45, volume = 0.25, type = 'sine') {
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2.0, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    overGain.gain.setValueAtTime(0.0001, startTime);
    overGain.gain.exponentialRampToValueAtTime(volume * 0.28, startTime + 0.008);
    overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.55);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.master);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.04);
    overtone.stop(startTime + duration + 0.04);
  }

  playColorChime(index = 0) {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    const freq = PENTATONIC[Math.abs(index) % PENTATONIC.length];
    this._bell(freq, now, 0.42, 0.24);
    // Tiny sparkle grace note
    this._bell(freq * 1.5, now + 0.045, 0.28, 0.11, 'triangle');
  }

  playSparkleSelect() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    // Magical upward fairy harp cascade
    const notes = [1318.51, 1661.22, 1975.53, 2637.02];
    notes.forEach((f, idx) => {
      this._bell(f, now + idx * 0.045, 0.45, 0.14 - idx * 0.018);
    });
  }

  playBucketFill() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    // Bubbly upward water-drop "bloop"
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.11);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.16);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.28, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.21);

    // Fairy sparkle triad
    this._bell(1046.5, now + 0.06, 0.35, 0.13);
    this._bell(1318.51, now + 0.11, 0.38, 0.12);
    this._bell(1567.98, now + 0.16, 0.42, 0.11);
  }

  playStampPop() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.32, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.19);
    this._bell(1760, now + 0.04, 0.34, 0.13);
  }

  playMagicTwinkle() {
    if (!this._canPlay()) return;
    const nowMs = performance.now();
    if (nowMs - this.lastTwinkleAt < 185) return;
    this.lastTwinkleAt = nowMs;

    const now = this.ctx.currentTime;
    const pool = [1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093, 2349.32];
    const f = pool[Math.floor(Math.random() * pool.length)];
    this._bell(f, now, 0.28, 0.1);
  }

  playBrushStart() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.045);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.08, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playUndo() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    this._bell(587.33, now, 0.14, 0.2, 'triangle');
    this._bell(440.0, now + 0.075, 0.18, 0.2, 'triangle');
  }

  playClear() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    // Playful airy sparkle sweep down then up
    const freqs = [1567.98, 1318.51, 1046.5, 880, 1046.5];
    freqs.forEach((f, idx) => {
      this._bell(f, now + idx * 0.045, 0.22, 0.12);
    });
  }

  playCameraSave() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    // Crisp camera shutter burst
    const bufSize = Math.floor(this.ctx.sampleRate * 0.06);
    const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.32, now);
    noise.connect(ng);
    ng.connect(this.master);
    noise.start(now);

    // Celebratory major-9th harp fanfare
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    chord.forEach((f, i) => {
      this._bell(f, now + 0.07 + i * 0.065, 0.72, 0.16);
    });
  }

  playPageOpen() {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    [659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
      this._bell(f, now + i * 0.055, 0.48, 0.15);
    });
  }

  playToggle(on) {
    if (!this._canPlay()) return;
    const now = this.ctx.currentTime;
    if (on) {
      this._bell(783.99, now, 0.25, 0.18);
      this._bell(1174.66, now + 0.065, 0.35, 0.18);
    } else {
      this._bell(783.99, now, 0.2, 0.16);
      this._bell(523.25, now + 0.065, 0.28, 0.16);
    }
  }

  playSizeTick(level = 1) {
    if (!this._canPlay()) return;
    const freqs = [523.25, 659.25, 880.0];
    this._bell(freqs[level % 3], this.ctx.currentTime, 0.2, 0.18, 'triangle');
  }
}

export const sound = new SoundEngine();
