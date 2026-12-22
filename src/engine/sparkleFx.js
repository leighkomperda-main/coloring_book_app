// Lightweight 60fps sparkle & confetti particle overlay (sleeps at 0% CPU when idle)

const SPARKLE_COLORS = ['#FFD600', '#FF6BB5', '#4DE8C2', '#B388FF', '#38B6FF', '#FF7F11', '#FFFFFF'];

export class SparkleFx {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.rafId = null;
    this.lastTime = 0;
  }

  _startLoop() {
    if (this.rafId !== null) return;
    this.lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;
      this._updateAndDraw(dt);
      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  burst(x, y, color = null, count = 16) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = 75 + Math.random() * 195;
      const col = color && Math.random() < 0.45 ? color : SPARKLE_COLORS[i % SPARKLE_COLORS.length];
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        size: 7 + Math.random() * 11,
        life: 0,
        maxLife: 0.48 + Math.random() * 0.36,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 7,
        shape: Math.random() < 0.65 ? 'star' : 'dot',
        color: col,
        gravity: 210
      });
    }
    this._startLoop();
  }

  trail(x, y, color = null) {
    if (this.particles.length > 120) return;
    const n = 2;
    for (let i = 0; i < n; i++) {
      const col = color && Math.random() < 0.5 ? color : SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
      this.particles.push({
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 26,
        vx: (Math.random() - 0.5) * 60,
        vy: -30 - Math.random() * 65,
        size: 5 + Math.random() * 8,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.28,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 6,
        shape: Math.random() < 0.72 ? 'star' : 'dot',
        color: col,
        gravity: 75
      });
    }
    this._startLoop();
  }

  confettiShower() {
    const W = this.canvas.width;
    const H = this.canvas.height;
    for (let i = 0; i < 90; i++) {
      const fromLeft = i % 2 === 0;
      this.particles.push({
        x: fromLeft ? W * 0.15 + Math.random() * 200 : W * 0.85 - Math.random() * 200,
        y: H * 0.15 + Math.random() * 140,
        vx: (Math.random() - 0.5) * 420 + (fromLeft ? 150 : -150),
        vy: -140 - Math.random() * 240,
        size: 10 + Math.random() * 12,
        life: 0,
        maxLife: 1.2 + Math.random() * 0.8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 10,
        shape: i % 3 === 0 ? 'star' : i % 3 === 1 ? 'heart' : 'ribbon',
        color: SPARKLE_COLORS[i % SPARKLE_COLORS.length],
        gravity: 340
      });
    }
    this._startLoop();
  }

  clear() {
    this.particles = [];
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  _updateAndDraw(dt) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const next = [];

    for (const p of this.particles) {
      p.life += dt;
      if (p.life >= p.maxLife) continue;
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vrot * dt;

      const t = 1 - p.life / p.maxLife;
      const alpha = Math.min(1, t * 1.4);
      const scale = p.shape === 'star' ? 0.5 + t * 0.65 : 0.4 + t * 0.6;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(scale, scale);
      ctx.fillStyle = p.color;

      if (p.shape === 'star') {
        const r = p.size;
        const ir = r * 0.3;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          const rad = i % 2 === 0 ? r : ir;
          if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
          else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (p.shape === 'heart') {
        const s = p.size * 0.58;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.85);
        ctx.bezierCurveTo(-s * 1.4, -s * 0.1, -s * 0.8, -s * 1.2, 0, -s * 0.35);
        ctx.bezierCurveTo(s * 0.8, -s * 1.2, s * 1.4, -s * 0.1, 0, s * 0.85);
        ctx.fill();
      } else if (p.shape === 'ribbon') {
        ctx.fillRect(-p.size * 0.55, -p.size * 0.25, p.size * 1.1, p.size * 0.5);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      next.push(p);
    }
    this.particles = next;
  }
}
