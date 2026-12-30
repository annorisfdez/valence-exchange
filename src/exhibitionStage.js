import { Noise, MODES } from './field.js';

export class ExhibitionStage {
  constructor(canvas) {
    this.c = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.visible = false;
    this.paused = false;
    this.time = 0;
    this.w = 1440;
    this.h = 900;
    this.dpr = 1;

    this.monitors = [
      { mode: MODES.cmp, t0: 12, cols: 14, rows: 24, noiseScale: 0.12 },
      { mode: MODES.bin, t0: 44, cols: 18, rows: 30, noiseScale: 0.34 },
      { mode: MODES.plus, t0: 88, cols: 16, rows: 26, noiseScale: 0.2 }
    ];

    this.buffers = this.monitors.map((m) => {
      const off = document.createElement('canvas');
      off.width = 270;
      off.height = 480;
      return { off, ctx: off.getContext('2d', { alpha: false }), cfg: m };
    });

    this.resize();
    if (window.ResizeObserver) {
      new ResizeObserver(() => this.resize()).observe(canvas);
    }
    if (window.IntersectionObserver) {
      new IntersectionObserver((entries) => {
        this.visible = entries[entries.length - 1].isIntersecting;
      }, { rootMargin: '25% 0px' }).observe(canvas);
    } else {
      this.visible = true;
    }
  }

  setPaused(p) {
    this.paused = !!p;
  }

  resize() {
    const r = this.c.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(10, r.width || innerWidth);
    this.h = Math.max(10, r.height || innerHeight);
    this.c.width = Math.round(this.w * this.dpr);
    this.c.height = Math.round(this.h * this.dpr);
  }

  renderMonitor(buf, t) {
    const { off, ctx, cfg } = buf;
    const { mode, cols, rows, noiseScale, t0 } = cfg;
    const cw = off.width / cols;
    const ch = off.height / rows;
    ctx.fillStyle = mode.fc;
    ctx.fillRect(0, 0, off.width, off.height);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${Math.round(cw * 0.6)}px "JetBrains Mono", monospace`;

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = Noise.noise(i * noiseScale, j * noiseScale, t0 + t * 0.55) > 0.5;
        ctx.fillStyle = v ? mode.tc : mode.fc;
        ctx.fillRect(i * cw, j * ch, cw + 0.6, ch + 0.6);
        ctx.fillStyle = v ? mode.fc : mode.tc;
        ctx.fillText(v ? mode.t : mode.f, (i + 0.5) * cw, (j + 0.52) * ch);
      }
    }
  }

  frame(dt) {
    if (!this.visible) return;
    if (!this.paused) this.time += dt;

    const { ctx, w, h, dpr, time } = this;
    const W = w * dpr;
    const H = h * dpr;

    ctx.save();
    ctx.scale(dpr, dpr);

    // 19-second slow camera pan across the 3 monitors
    const panPhase = Math.sin((time / 19) * Math.PI * 2);
    const panX = panPhase * Math.min(w * 0.08, 110);
    const camZoom = 1 + Math.cos((time / 19) * Math.PI * 2) * 0.025;

    // Dark industrial concrete gallery background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#07080b');
    bgGrad.addColorStop(0.62, '#101218');
    bgGrad.addColorStop(0.63, '#090a0d');
    bgGrad.addColorStop(1, '#040406');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle concrete wall panel lines & overhead light falloff
    ctx.strokeStyle = 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    const panelW = Math.max(180, w / 6);
    for (let x = -panelW; x < w + panelW; x += panelW) {
      const px = x + panX * 0.35;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, h * 0.62);
      ctx.stroke();
    }

    // Steel exhibition table surface
    const tableY = h * 0.69;
    const tableGrad = ctx.createLinearGradient(0, tableY - 22, 0, h);
    tableGrad.addColorStop(0, '#1c1f26');
    tableGrad.addColorStop(0.06, '#14161c');
    tableGrad.addColorStop(0.28, '#0b0c10');
    tableGrad.addColorStop(1, '#050608');
    ctx.fillStyle = tableGrad;
    ctx.fillRect(0, tableY, w, h - tableY);

    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, tableY, w, 1.2);

    // Compute 3 portrait 9:16 monitor frames
    const monH = Math.min(h * 0.56, w * 0.36) * camZoom;
    const monW = monH * (9 / 16);
    const gap = Math.min(w * 0.085, 118) * camZoom;
    const totalW = monW * 3 + gap * 2;
    const startX = (w - totalW) / 2 + panX;
    const monY = tableY - monH - 26;

    // Render monitor contents & draw glow + bezels + reflections
    this.buffers.forEach((buf, idx) => {
      this.renderMonitor(buf, time);
      const mx = startX + idx * (monW + gap);
      const cx = mx + monW / 2;
      const glowColor = buf.cfg.mode.tc;

      // Ambient colored glow on back wall
      const wallGlow = ctx.createRadialGradient(cx, monY + monH * 0.48, monW * 0.15, cx, monY + monH * 0.5, monH * 0.92);
      wallGlow.addColorStop(0, hexAlpha(glowColor, 0.24));
      wallGlow.addColorStop(0.45, hexAlpha(glowColor, 0.08));
      wallGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = wallGlow;
      ctx.fillRect(cx - monH, 0, monH * 2, tableY + 40);

      // Stand neck & base
      ctx.fillStyle = '#0c0d11';
      ctx.fillRect(cx - monW * 0.09, monY + monH, monW * 0.18, 28);
      ctx.fillStyle = '#151820';
      ctx.fillRect(cx - monW * 0.32, tableY - 4, monW * 0.64, 6);

      // Dark table reflection under monitor
      ctx.save();
      ctx.globalAlpha = 0.26;
      ctx.translate(mx, tableY * 2 + 24);
      ctx.scale(1, -0.45);
      ctx.drawImage(buf.off, 0, tableY - monH, monW, monH);
      ctx.restore();

      // Fade reflection into steel surface
      const refMask = ctx.createLinearGradient(0, tableY, 0, tableY + monH * 0.42);
      refMask.addColorStop(0, 'rgba(12,13,18,0.18)');
      refMask.addColorStop(1, 'rgba(5,6,8,0.96)');
      ctx.fillStyle = refMask;
      ctx.fillRect(mx - 20, tableY + 2, monW + 40, monH * 0.45);

      // Monitor outer bezel
      const pad = 7;
      ctx.fillStyle = '#060709';
      ctx.fillRect(mx - pad, monY - pad, monW + pad * 2, monH + pad * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 1;
      ctx.strokeRect(mx - pad, monY - pad, monW + pad * 2, monH + pad * 2);

      // Live screen image
      ctx.drawImage(buf.off, mx, monY, monW, monH);

      // Subtle screen specular glass sheen
      const sheen = ctx.createLinearGradient(mx, monY, mx + monW, monY + monH * 0.4);
      sheen.addColorStop(0, 'rgba(255,255,255,0.06)');
      sheen.addColorStop(0.5, 'rgba(255,255,255,0.0)');
      sheen.addColorStop(1, 'rgba(255,255,255,0.03)');
      ctx.fillStyle = sheen;
      ctx.fillRect(mx, monY, monW, monH);
    });

    // Subtle film vignette
    const vig = ctx.createRadialGradient(w / 2, h * 0.45, h * 0.25, w / 2, h * 0.5, Math.max(w, h) * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.62)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    ctx.restore();
    void W;
    void H;
  }
}

function hexAlpha(hex, alpha) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}
