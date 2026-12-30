import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { Noise, MODES, Field, hash } from './field.js';
import { ExhibitionStage } from './exhibitionStage.js';

const wt = Noise;
const y = MODES;
const K = Field;
const xt = hash;

gsap.registerPlugin(ScrollTrigger, SplitText);

const s = (t, e = document) => e.querySelector(t);
const i = (t, e = document) => [...e.querySelectorAll(t)];
const R = (t, e = 0, r = 1) => Math.min(r, Math.max(e, t));
const V = (t) => t * t * (3 - 2 * t);
const z = document.documentElement;
const d = matchMedia('(prefers-reduced-motion: reduce)').matches;
const Zt = matchMedia('(hover: hover) and (pointer: fine)').matches;
const N = ['cmp', 'plus', 'bin'];
const Jt = {
  plus: 'Plus and minus',
  bin: 'Zero and one',
  cmp: 'Greater and less than'
};

const u = {
  mode: N[(Math.random() * N.length) | 0],
  userPicked: false,
  heroActive: true,
  paused: false
};

{
  const t = y[u.mode];
  z.style.setProperty('--t', t.tc);
  z.style.setProperty('--f', t.fc);
  s('meta[name="theme-color"]').setAttribute('content', t.fc);
  i('.tag').forEach((e) => e.setAttribute('aria-pressed', String(e.dataset.set === u.mode)));
  i('[data-glyph]').forEach((e) => {
    e.textContent = e.dataset.glyph === 't' ? t.t : t.f;
  });
}

const f = d ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.4 });
if (f) {
  f.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => f.raf(t * 1e3));
  gsap.ticker.lagSmoothing(0);
  f.stop();
  window.__lenis = f;
}

const b = document.createElement('div');
b.className = 'sbar';
b.setAttribute('aria-hidden', 'true');
b.innerHTML = '<i></i>';
document.body.appendChild(b);
const Y = b.firstChild;
const it = document.documentElement;
let Z = null;

const J = () => {
  const t = it.scrollHeight - innerHeight;
  b.hidden = t <= 1;
  if (b.hidden) return;
  const e = Math.max(48, (innerHeight * innerHeight) / it.scrollHeight);
  Y.style.height = e + 'px';
  Y.style.transform = `translateY(${(scrollY / t) * (innerHeight - e)}px)`;
};
addEventListener('scroll', J, { passive: true });
addEventListener('resize', J);
new ResizeObserver(J).observe(document.body);

const yt = (t) => {
  const e = it.scrollHeight - innerHeight;
  const r = Y.offsetHeight;
  const o = Math.min(1, Math.max(0, (t - Z) / (innerHeight - r))) * e;
  if (f) f.scrollTo(o, { immediate: true });
  else scrollTo(0, o);
};

b.addEventListener('pointerdown', (t) => {
  const e = Y.getBoundingClientRect();
  Z = t.target === Y ? t.clientY - e.top : e.height / 2;
  b.setPointerCapture(t.pointerId);
  b.classList.add('is-drag');
  yt(t.clientY);
});
b.addEventListener('pointermove', (t) => {
  if (Z !== null) yt(t.clientY);
});
const Tt = () => {
  Z = null;
  b.classList.remove('is-drag');
};
b.addEventListener('pointerup', Tt);
b.addEventListener('pointercancel', Tt);
J();

function Qt(t) {
  if (f) return f.scrollTo(t === '#top' ? 0 : t, { duration: 1.6 });
  if (t === '#top') window.scrollTo({ top: 0 });
  else s(t)?.scrollIntoView();
}

i('a[href^="#"]').forEach((t) =>
  t.addEventListener('click', (e) => {
    const r = t.getAttribute('href');
    if (r.length < 2) return;
    e.preventDefault();
    Qt(r);
    const o = s(r === '#top' ? '.hud__logo' : r);
    if (o) {
      if (!o.hasAttribute('tabindex') && !/^(A|BUTTON)$/.test(o.tagName)) {
        o.setAttribute('tabindex', '-1');
      }
      o.focus({ preventScroll: true });
    }
  })
);

const te = 1 / 6;
function I(t, e, r, o = 0.6, a = 0) {
  if (d) {
    t.textContent = e;
    return gsap.delayedCall(0, () => {});
  }
  const m = { p: 0 };
  let h = -1;
  return gsap.to(m, {
    p: 1,
    duration: o,
    delay: a,
    ease: 'none',
    onUpdate() {
      const p = Math.floor((m.p * o) / te);
      if (p === h) return;
      h = p;
      const L = e.length;
      const n = Math.floor(m.p * L);
      let l = e.slice(0, n);
      for (let c = n; c < L; c++) {
        l += e[c] === ' ' ? ' ' : r[(Math.random() * r.length) | 0];
      }
      t.textContent = l;
    },
    onComplete() {
      t.textContent = e;
    }
  });
}

const Mt = s('.hero__field');
const ct = () => (innerWidth < 600 ? 22 : innerWidth < 1400 ? 28 : 32);
const E = new K(Mt, { cell: d ? ct() : 140, mode: u.mode, speed: 0.6 });
const Q = { intro: d ? ct() : 140, scroll: 0 };
const tt = () => E.setCell(Q.intro * (1 + Q.scroll * 3.2));
new IntersectionObserver((t) => {
  const e = t[t.length - 1];
  E.visible = e.isIntersecting;
  u.heroActive = e.isIntersecting;
}).observe(s('.hero'));

let lt = 0;
const x = new K(s('.above__field'), {
  cell: 14,
  mode: u.mode,
  speed: 0.35,
  t0: 40,
  onResize: () => W(lt)
});
const ee = 32;
const re = () => Math.max(12, Math.round(innerWidth / 110));
function W(t) {
  lt = t;
  x.setCell(re() + t * t * (innerWidth < 700 ? 34 : 54));
  x.scaleMul = ee / x.cell;
}
W(0);
x.visible = false;
new IntersectionObserver((t) => (x.visible = t[t.length - 1].isIntersecting)).observe(x.c);

const dt = i('.pair__field').map((t, e) => {
  const r = new K(t, { cell: 20, mode: t.dataset.field, speed: 0.6, t0: e * 40, onResize: St });
  r.visible = false;
  new IntersectionObserver((o) => (r.visible = o[o.length - 1].isIntersecting)).observe(t);
  return r;
});
function St(t) {
  const e = C && C.contains(t.c) ? Math.min(t.w, (t.h * 9) / 16) : t.w;
  t.setCell(e / 24);
  t.scaleMul = 1080 / e;
}
function Ct() {
  dt.forEach((t) => {
    t.resize();
    St(t);
  });
}

const stageCanvas = s('.trip__stage-canvas');
const tripStage = stageCanvas ? new ExhibitionStage(stageCanvas) : null;

const T = s('.play__ctl');
const M = (y.custom = { key: 'custom', tag: '', t: 'T', f: 'F', tc: '#00e5c3', fc: '#0b0e14', scale: 0.0057 });
const ut = [0.0012, 0.03];
const oe = (t) => ut[0] * (ut[1] / ut[0]) ** (t / 100);
let Pt = 40;
const S = new K(s('.play__field'), { cell: 24, mode: 'custom', speed: 0.6, t0: 160, onResize: pt });
S.visible = false;
new IntersectionObserver((t) => (S.visible = t[t.length - 1].isIntersecting)).observe(S.c);
function pt(t) {
  t.setCell(t.w / Pt);
  t.scaleMul = 1080 / t.w;
}

const ne = s('[data-play-sig]');
const Lt = Object.fromEntries(i('[data-out]', T).map((t) => [t.dataset.out, t]));

function At() {
  const t = T.elements;
  M.tc = t.tc.value;
  M.fc = t.fc.value;
  M.t = t.t.value || ' ';
  M.f = t.f.value || ' ';
  M.scale = oe(+t.grain.value);
  Pt = +t.cols.value;
  S.speed = +t.speed.value / 50;
  for (const e in Lt) Lt[e].textContent = t[e].value;
  ne.textContent = `${M.t} / ${M.f}`;
  T.style.setProperty('--pt', M.tc);
  T.style.setProperty('--pf', M.fc);
  pt(S);
  S.restyle();
}

function gt(t) {
  const e = T.elements;
  for (const r in t) e[r].value = t[r];
  At();
}

T.addEventListener('input', At);
T.addEventListener('submit', (t) => t.preventDefault());

const kt = (t, e, r) => {
  const o = e * Math.min(r, 1 - r);
  const a = (m) => {
    const h = (m + t / 30) % 12;
    return Math.round(255 * (r - o * Math.max(-1, Math.min(h - 3, 9 - h, 1))))
      .toString(16)
      .padStart(2, '0');
  };
  return '#' + a(0) + a(8) + a(4);
};

const Ot = [
  ['/', '\\'],
  ['x', 'o'],
  ['#', '.'],
  ['(', ')'],
  ['[', ']'],
  ['^', 'v'],
  ['T', 'F'],
  ['*', '·'],
  ['|', '_']
];

function Rt() {
  const t = Math.random;
  const e = t() * 360;
  const [r, o] = Ot[(t() * Ot.length) | 0];
  const a = t() < 0.35 ? '#0b0e14' : t() < 0.55 ? '#f5f3ff' : kt((e + 140 + t() * 80) % 360, 1, t() < 0.5 ? 0.12 : 0.88);
  return { tc: kt(e, 1, 0.5), fc: a, t: r, f: o };
}

s('[data-random]', T).addEventListener('click', () => {
  const t = Math.random;
  const e = Rt();
  gt({ ...e, grain: Math.round(4 + t() * 86), cols: Math.round(16 + t() * 48) });
  et.textContent = `Playground: ${e.t} and ${e.f}`;
});

s('[data-swap]', T).addEventListener('click', () => {
  const t = T.elements;
  gt({ tc: t.fc.value, fc: t.tc.value, t: t.f.value, f: t.t.value });
});

s('[data-save]', T).addEventListener('click', () => {
  S.c.toBlob((t) => {
    if (!t) return;
    const e = document.createElement('a');
    e.href = URL.createObjectURL(t);
    e.download = `valenceExchange-${M.tc.slice(1)}-${M.fc.slice(1)}.png`;
    e.click();
    setTimeout(() => URL.revokeObjectURL(e.href), 2e3);
  }, 'image/png');
  et.textContent = 'Image saved';
});

gt(Rt());

let C = null;
let ft = null;
const se = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
const ht = () => document.fullscreenElement || document.webkitFullscreenElement;

function q(t, e) {
  if (e) {
    if (C === t) return;
    C = t;
    t.classList.add('is-fs');
    z.classList.add('has-fs');
    if (f) f.stop();
    s('[data-fs-exit]', t)?.focus({ preventScroll: true });
  } else {
    t.classList.remove('is-fs');
    z.classList.remove('has-fs');
    C = null;
    if (f) f.start();
    if (ft) ft.focus({ preventScroll: true });
  }
}

function ae(t) {
  if (!se) return q(t, true);
  const e = (t.requestFullscreen || t.webkitRequestFullscreen).call(t);
  if (e && e.catch) e.catch(() => q(t, true));
}

function zt() {
  if (ht()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  else if (C) q(C, false);
}

const It = () => {
  const t = ht();
  if (t) q(t, true);
  else if (C) q(C, false);
};

document.addEventListener('fullscreenchange', It);
document.addEventListener('webkitfullscreenchange', It);
i('[data-fs]').forEach((t) =>
  t.addEventListener('click', () => {
    ft = t;
    ae(s('#' + t.dataset.fs));
  })
);
i('[data-fs-exit]').forEach((t) => t.addEventListener('click', zt));
addEventListener('keydown', (t) => {
  if (t.key === 'Escape' && C && !ht()) zt();
});

const H = s('.rule__canvas');
const P = H.getContext('2d', { alpha: false });
const _ = { stage: 0, target: 0, t: 3.3, visible: false, S: 0, dpr: 1 };
const ie = ['enter', 'attract', 'exclude', 'leave'];

function mt() {
  const t = H.getBoundingClientRect();
  _.dpr = Math.min(devicePixelRatio || 1, 2);
  _.S = Math.max(10, t.width);
  H.width = H.height = Math.round(_.S * _.dpr);
}

function ce() {
  const { S: t, dpr: e, stage: r, t: o } = _;
  const a = y[u.mode];
  const m = t * e;
  const h = t > 460 ? 14 : 10;
  const p = m / h;
  const L = R(r);
  const n = R(r - 1);
  const l = R(r - 2);
  const c = R(r - 3);
  const g = 0.95 + (0.16 - 0.95) * V(n);
  const w = ($, A) => wt.noise($ * g + 3.1, A * g + 7.7, o) > 0.5;
  const U = V(c);
  const X = U * h * 0.8;
  const v = U * h * 0.35;
  const B = Math.floor(X);
  const O = Math.floor(v);
  const Et = (X - B) * p;
  const nt = (v - O) * p;

  P.fillStyle = a.fc;
  P.fillRect(0, 0, m, m);
  P.textAlign = 'center';
  P.textBaseline = 'middle';
  P.font = `500 ${p * 0.58}px "JetBrains Mono", monospace`;

  for (let $ = 0; $ <= h; $++) {
    const A = $ + O;
    const Gt = V(R(L * 1.7 - xt(A + 11, 5) * 0.7));
    if (Gt <= 0) continue;
    const Se = (A % 2 ? 1 : -1) * (1 - Gt) * (m + p);
    const Kt = $ * p - nt;
    for (let st = 0; st <= h; st++) {
      const G = st + B;
      const at = st * p - Et + Se;
      if (at > m || at + p < 0) continue;
      const F = w(G, A);
      const Ce = l > 0 && (w(G - 1, A) !== F || w(G + 1, A) !== F || w(G, A - 1) !== F || w(G, A + 1) !== F);
      P.fillStyle = F ? a.tc : a.fc;
      P.fillRect(Math.floor(at), Math.floor(Kt), Math.ceil(p) + 1, Math.ceil(p) + 1);
      const Vt = Ce ? 1 : 1 - V(l);
      if (Vt > 0.02) {
        P.globalAlpha = Vt;
        P.fillStyle = F ? a.fc : a.tc;
        P.fillText(F ? a.t : a.f, at + p / 2, Kt + p / 2 + p * 0.03);
        P.globalAlpha = 1;
      }
    }
  }
}

new IntersectionObserver((t) => (_.visible = t[t.length - 1].isIntersecting)).observe(H);
if (window.ResizeObserver) new ResizeObserver(() => mt()).observe(H);

const le = i('.bits i');
const de = s('.bits__n');
let Bt = 0;

gsap.ticker.add((t, e) => {
  const r = Math.min(e, 50) / 1e3;
  Bt++;
  E.frame(r);
  x.frame(r);
  dt.forEach((o) => o.frame(r));
  S.frame(r);
  if (tripStage) tripStage.frame(r);
  if (_.visible) {
    _.stage += (_.target - _.stage) * (d ? 1 : 0.14);
    if (!u.paused) _.t += r * 0.12;
    ce();
  }
});

function Ft(t) {
  const e = Math.round(R(t) * 100);
  const r = e.toString(2).padStart(7, '0');
  le.forEach((o, a) => o.classList.toggle('on', r[a] === '1'));
  de.textContent = String(e).padStart(3, '0');
}

if (f) f.on('scroll', (t) => Ft(t.progress));
else addEventListener('scroll', () => Ft(scrollY / (z.scrollHeight - innerHeight)), { passive: true });

const ue = i('[data-glyph]');
const Ht = i('.tag');
const pe = s('meta[name="theme-color"]');
const et = s('[data-live]');
let j = [];

function vt(t, { user: e = false } = {}) {
  if (e) u.userPicked = true;
  if (!y[t] || t === u.mode) return;
  u.mode = t;
  const r = y[t];
  gsap.to(z, { '--t': r.tc, '--f': r.fc, duration: d ? 0 : 0.85, ease: 'power2.inOut', overwrite: true });
  pe.setAttribute('content', r.fc);
  E.setMode(t);
  x.setMode(t);
  if (d) {
    [E, x].forEach((o) => {
      gsap.killTweensOf(o, 'mix');
      o.mix = 1;
      o.prev = null;
    });
  }
  Ht.forEach((o) => o.setAttribute('aria-pressed', String(o.dataset.set === t)));
  ue.forEach((o) => I(o, o.dataset.glyph === 't' ? r.t : r.f, r.t + r.f, 0.5));
  if (e) et.textContent = 'Alphabet: ' + Jt[t];
  if (u.heroActive && j.length) {
    j.forEach((o, a) => I(o, o.dataset.c, r.t + r.f, 0.45, a * 0.025));
  }
}

Ht.forEach((t) => t.addEventListener('click', () => vt(t.dataset.set, { user: true })));

setInterval(() => {
  if (u.userPicked || u.paused || d || !u.heroActive || document.hidden || scrollY > innerHeight * 0.4) return;
  vt(N[(N.indexOf(u.mode) + 1) % N.length]);
}, 6500);

const rt = s('[data-pause]');
let D;

function $t(t) {
  u.paused = t;
  E.frozen = t;
  x.frozen = t;
  dt.forEach((e) => (e.frozen = t));
  S.frozen = t;
  if (tripStage) tripStage.setPaused(t);
  rt.setAttribute('aria-pressed', String(t));
  rt.setAttribute('aria-label', t ? 'Play animations' : 'Pause animations');
  s('.pause__t', rt).textContent = t ? 'play' : 'pause';
  z.classList.toggle('is-paused', t);
  if (D) {
    if (t) D.pause();
    else D.resume();
  }
}

rt.addEventListener('click', () => {
  $t(!u.paused);
  et.textContent = u.paused ? 'Animations paused' : 'Animations playing';
});

const ge = s('.hero');
let Nt = -1e9;
ge.addEventListener('pointerdown', (t) => {
  if (t.target.closest('a, button')) return;
  const e = performance.now();
  if (e - Nt < 400) return;
  Nt = e;
  const r = Mt.getBoundingClientRect();
  E.ripple(t.clientX - r.left, t.clientY - r.top);
});

if (Zt && !d) {
  i('[data-magnetic], .tag, .pause').forEach((t) => {
    const e = gsap.quickTo(t, 'x', { duration: 0.4, ease: 'power3.out' });
    const r = gsap.quickTo(t, 'y', { duration: 0.4, ease: 'power3.out' });
    t.addEventListener('pointermove', (o) => {
      const a = t.getBoundingClientRect();
      e((o.clientX - a.left - a.width / 2) * 0.25);
      r((o.clientY - a.top - a.height / 2) * 0.35);
    });
    t.addEventListener('pointerleave', () => {
      e(0);
      r(0);
    });
  });
}

const ot = s('.loader');
const he = s('.loader__bits');
const me = s('.loader__pct span');
const ve = s('.loader__bin');
let Yt = 0;
let Wt = true;

function qt() {
  if (!Wt) return;
  const t = 13 * 0.6 + 13 * 0.35;
  const e = 13 * 1.08;
  const r = Math.ceil(innerWidth / t);
  const o = Math.ceil(innerHeight / e);
  const { t: a, f: m } = y[u.mode];
  let h = '';
  for (let p = 0; p < o; p++) {
    for (let L = 0; L < r; L++) {
      h += wt.noise(L * 0.09, p * 0.16, Yt) > 0.5 ? a : m;
    }
    h += '\n';
  }
  he.textContent = h;
  Yt += 0.05;
  if (!d) setTimeout(qt, 50);
}
qt();

const _t = { p: 0 };
const bt = () => {
  const t = Math.round(_t.p);
  me.textContent = String(t).padStart(3, '0');
  const { t: e, f: r } = y[u.mode];
  ve.textContent = t.toString(2).padStart(7, '0').replace(/1/g, e).replace(/0/g, r);
};
bt();

const _e = (t) => new Promise((e) => setTimeout(e, t));
const be = Promise.all([document.fonts.ready, _e(d ? 100 : 900)]);
s('#main').setAttribute('aria-busy', 'true');
gsap.to(_t, { p: 72, duration: d ? 0.2 : 1.1, ease: 'power2.inOut', onUpdate: bt });
be.then(() => {
  gsap.to(_t, { p: 100, duration: d ? 0.1 : 0.7, ease: 'power3.inOut', onUpdate: bt, delay: d ? 0 : 0.9, onComplete: Ee });
});

function Ee() {
  E.resize();
  tt();
  x.resize();
  W(0);
  Ct();
  S.resize();
  pt(S);
  mt();
  if (tripStage) tripStage.resize();
  xe();
  ye();
  Te();
  if (d) $t(true);
  const t = () => {
    Wt = false;
    ot.remove();
    document.body.classList.remove('is-loading');
    s('#main').removeAttribute('aria-busy');
    if (f) f.start();
    ScrollTrigger.refresh();
  };
  if (d) {
    gsap.to(ot, { autoAlpha: 0, duration: 0.3, onComplete: t });
  } else {
    gsap
      .timeline()
      .to('.loader__core', { scaleY: 0, duration: 0.35, ease: 'power3.in' })
      .to(ot, { scaleY: 0.004, duration: 0.5, ease: 'power4.in' }, '-=0.05')
      .to(ot, { scaleX: 0, duration: 0.32, ease: 'power3.in' })
      .call(t)
      .add(we(), '-=0.35');
  }
  Me();
}

function we() {
  const t = y[u.mode];
  const e = gsap.timeline();
  e.fromTo(Q, { intro: 150 }, { intro: ct(), duration: 1.8, ease: 'expo.out', onUpdate: tt }, 0);
  e.from(j, { yPercent: 115, duration: 1.2, ease: 'expo.out', stagger: 0.04 }, 0.1);
  j.forEach((r, o) => e.add(I(r, r.dataset.c, t.t + t.f, 0.8), 0.1 + o * 0.04));
  e.from(
    '.hero__kicker span, .hero__lede, .hero__hint span, .hero__foot > *, .hud__logo, .tags, .pause, .bits',
    { clipPath: 'inset(0 100% 0 0)', duration: 0.9, ease: 'expo.inOut', stagger: 0.05, clearProps: 'clipPath' },
    0.35
  );
  e.fromTo(
    '.hero__scroll i',
    { scaleY: 0, transformOrigin: '50% 0' },
    { scaleY: 1, duration: 1, repeat: -1, yoyo: true, ease: 'power2.inOut' },
    1.2
  );
  return e;
}

function xe() {
  const t = (e) => {
    const r = new SplitText(e, { type: 'chars', charsClass: 'char' });
    const o = parseFloat(getComputedStyle(e).fontSize);
    r.chars.forEach((a) => {
      a.dataset.c = a.textContent;
      a.style.width = a.getBoundingClientRect().width / o + 'em';
    });
    return r.chars;
  };
  i('.hero__word').forEach((e) => j.push(...t(e)));
  i('.trip__title [data-split]').forEach(t);
  if (!d) {
    i('[data-lines]').forEach((e) => new SplitText(e, { type: 'lines', linesClass: 'line', mask: 'lines', aria: 'none' }));
    i('[data-reveal]').forEach((e) => new SplitText(e, { type: 'lines', linesClass: 'line', mask: 'lines', aria: 'none' }));
    i('[data-words]').forEach((e) => {
      new SplitText(e, { type: 'words', wordsClass: 'word', aria: 'none' }).words.forEach((o) => {
        o.dataset.w = o.textContent;
      });
    });
  }
}

function ye() {
  if (d) return;
  i('[data-ph]').forEach((t) => {
    const e = s('.ph__in', t);
    const r = document.createElement('div');
    r.className = 'ph__mask';
    r.setAttribute('aria-hidden', 'true');
    const o = innerWidth < 700 ? 8 : 14;
    const a = innerWidth < 700 ? 6 : 9;
    r.style.gridTemplateColumns = `repeat(${o}, 1fr)`;
    r.style.gridTemplateRows = `repeat(${a}, 1fr)`;
    for (let m = 0; m < o * a; m++) {
      const h = document.createElement('i');
      h.textContent = xt(m, 9) > 0.5 ? '1' : '0';
      r.appendChild(h);
    }
    e.appendChild(r);
  });
}

function Te() {
  const t = s('.foot__row');
  const r = ['KINETIKARCHIVE.XYZ', '+/-', '0/1', '>/<']
    .map((o) => `<span>${o.replace('<', '&lt;').replace('>', '&gt;')}</span>`)
    .join('');
  t.innerHTML = r + r + r + r;
  D = gsap.to(t, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
  if (f) {
    f.on('scroll', (o) => {
      if (u.paused) return;
      const a = o.velocity || 0;
      gsap.to(D, {
        timeScale: (a < 0 ? -1 : 1) * (1 + Math.min(Math.abs(a) * 0.12, 6)),
        duration: 0.3,
        overwrite: true
      });
    });
  }
}

s('.foot__top').addEventListener('click', () =>
  gsap.to(E, {
    t: 0,
    duration: d ? 0 : 1.4,
    ease: 'power3.inOut',
    onUpdate: () => E.frozen && E.drawn.fill(-1)
  })
);

const k = [];
let jt = null;
gsap.ticker.add(() => {
  if (Bt % 6) return;
  let t = null;
  for (const e of k) if (e.st.isActive) t = e.mode;
  if (t !== jt) {
    jt = t;
    if (t) vt(t);
  }
});

function Me() {
  const t = gsap.matchMedia();
  gsap
    .timeline({
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: '+=75%',
        pin: true,
        scrub: d ? true : 0.6,
        onUpdate: (n) => {
          Q.scroll = n.progress;
          tt();
          if (E.frozen) E.drawn.fill(-1);
        }
      }
    })
    .to('.hero__line:first-child', { xPercent: -14, ease: 'none' }, 0)
    .to('.hero__line--2', { xPercent: 10, ease: 'none' }, 0)
    .to('.hero__title', { yPercent: -18, ease: 'none' }, 0)
    .to('.hero__aside, .hero__kicker, .hero__foot', { autoAlpha: 0, y: -40, ease: 'power1.in' }, 0);

  const r = s('[data-alt]');
  ScrollTrigger.create({
    trigger: '.above',
    start: 'top top',
    end: '+=160%',
    pin: '.above__pin',
    scrub: true,
    onUpdate: (n) => {
      W(n.progress);
      r.textContent = Math.round(1200 * (1 - n.progress) ** 2 + 8) + ' m';
    }
  });
  if (!d) {
    gsap.from('.above__copy', {
      clipPath: 'inset(0 0 100% 0)',
      duration: 1.1,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: '.above', start: 'top 40%' }
    });
  }

  const o = i('.step');
  const a = s('[data-rule-verb]');
  const m = s('[data-rule-n]');
  let h = -1;
  ScrollTrigger.create({
    trigger: '.rule',
    start: 'top top',
    end: '+=280%',
    pin: '.rule__pin',
    scrub: true,
    onUpdate: (n) => {
      _.target = n.progress * 4.1;
      const l = Math.min(3, Math.floor(_.target));
      o.forEach((c, g) => {
        c.classList.toggle('is-active', g === l);
        c.classList.toggle('is-done', _.target > g + 1);
        gsap.set(s('.step__bar i', c), { scaleX: R(_.target - g) });
      });
      if (l !== h) {
        h = l;
        const c = y[u.mode];
        I(a, ie[l], c.t + c.f, 0.4);
        m.textContent = `0${l + 1} / 04`;
      }
    }
  });
  if (!d) {
    gsap.from('.rule__canvas', {
      clipPath: 'inset(50% 50% 50% 50%)',
      duration: 1.4,
      ease: 'expo.inOut',
      scrollTrigger: { trigger: '.rule', start: 'top 60%' }
    });
  }

  const p = i('.pair');
  function L(n) {
    if (n.dataset.on === '1') return;
    p.forEach((g) => (g.dataset.on = g === n ? '1' : '0'));
    if (d) return;
    const l = y[n.dataset.pair];
    const c = [s('.g--t', n), s('.g--f', n)];
    gsap.fromTo(c, { yPercent: (g) => (g ? -60 : 60), opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.06 });
    c.forEach((g, w) => I(g, w ? l.f : l.t, l.t + l.f, 0.5, w * 0.1));
    gsap.fromTo(i('.pair__dl dd', n), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'expo.out', stagger: 0.06 });
  }

  t.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
    const n = s('.pairs__track');
    const l = () => n.scrollWidth - innerWidth;
    const c = () => Math.round(innerHeight * 0.45);
    const g = ScrollTrigger.create({
      trigger: '.pairs',
      start: 'top top',
      end: () => '+=' + (c() + l()),
      pin: true,
      invalidateOnRefresh: true
    });
    const w = gsap.to(n, {
      x: () => -l(),
      ease: 'none',
      scrollTrigger: {
        start: () => g.start + c(),
        end: () => g.end,
        scrub: 0.8,
        invalidateOnRefresh: true
      }
    });
    const U = [];
    p.forEach((v) => {
      const B = ScrollTrigger.create({
        trigger: v,
        containerAnimation: w,
        start: 'left 60%',
        end: 'right 60%',
        onToggle: (O) => O.isActive && L(v)
      });
      U.push({ st: B, mode: v.dataset.pair });
      gsap.fromTo(
        s('.pair__tag', v),
        { xPercent: 40 },
        { xPercent: -45, ease: 'none', scrollTrigger: { trigger: v, containerAnimation: w, start: 'left right', end: 'right left', scrub: true } }
      );
      gsap.fromTo(
        s('.pair__frame', v),
        { y: 50, rotate: 1.5 },
        { y: -50, rotate: -1.5, ease: 'none', scrollTrigger: { trigger: v, containerAnimation: w, start: 'left right', end: 'right left', scrub: true } }
      );
      gsap.fromTo(
        s('.pair__meta', v),
        { xPercent: 14 },
        { xPercent: -8, ease: 'none', scrollTrigger: { trigger: v, containerAnimation: w, start: 'left right', end: 'right left', scrub: true } }
      );
    });
    k.push(...U);
    ScrollTrigger.create({ trigger: '.pairs', start: 'top top', onLeaveBack: () => p.forEach((v) => (v.dataset.on = '0')) });
    const X = (v) => {
      const B = v.target.closest('.pair, .pairs__intro');
      if (!B) return;
      const O = w.scrollTrigger;
      const Et = B.offsetLeft;
      const nt = O.start + (Et / l()) * (O.end - O.start);
      if (f) f.scrollTo(nt, { immediate: true });
      else window.scrollTo(0, nt);
    };
    n.addEventListener('focusin', X);
    return () => {
      n.removeEventListener('focusin', X);
      U.forEach((v) => k.splice(k.indexOf(v), 1));
    };
  });

  t.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
    const n = p.map((l) => ({
      mode: l.dataset.pair,
      st: ScrollTrigger.create({
        trigger: l,
        start: 'top 60%',
        end: 'bottom 40%',
        onToggle: (c) => c.isActive && L(l)
      })
    }));
    k.push(...n);
    if (!d) {
      p.forEach((l) =>
        gsap.from(s('.pair__frame', l), {
          clipPath: 'inset(50% 0 50% 0)',
          duration: 1.2,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: l, start: 'top 70%' }
        })
      );
    }
    return () => n.forEach((l) => k.splice(k.indexOf(l), 1));
  });

  if (!d) {
    const n = i('.trip__title .char');
    gsap.from(n, {
      yPercent: 100,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.07,
      scrollTrigger: { trigger: '.trip__title', start: 'top 80%' },
      onStart: () => n.forEach((c, g) => I(c, c.dataset.c, '01', 0.9, g * 0.07))
    });
    gsap.fromTo('.trip__title', { xPercent: 0 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '.trip__head', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from('.trip__sub', { y: 30, autoAlpha: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.trip__sub', start: 'top 88%' } });
    gsap
      .timeline({ scrollTrigger: { trigger: '.trip__film', start: 'top top', end: '+=130%', pin: true, scrub: 0.6 } })
      .fromTo('.trip__clip', { clipPath: 'inset(34% 38% 34% 38%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' }, 0)
      .fromTo('.trip__clip canvas', { scale: 1.6 }, { scale: 1, ease: 'power2.inOut' }, 0)
      .from('.trip__rec', { autoAlpha: 0, duration: 0.2 }, 0.75);

    i('[data-ph]').forEach((c) => {
      const g = i('.ph__mask i', c);
      gsap.to(g, {
        autoAlpha: 0,
        duration: 0.001,
        stagger: { amount: 0.9, from: 'random' },
        scrollTrigger: { trigger: c, start: 'top 78%', toggleActions: 'play none none reverse' }
      });
      gsap.fromTo(s('img', c), { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    i('.specs').forEach((c) =>
      gsap.from(i('div', c), { y: 30, autoAlpha: 0, duration: 0.8, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: c, start: 'top 85%' } })
    );
  }

  i('[data-mode]').forEach((n) => k.push({ mode: n.dataset.mode, st: ScrollTrigger.create({ trigger: n, start: 'top 55%', end: 'bottom 45%' }) }));

  if (!d) {
    i('[data-lines]').forEach((n) =>
      gsap.from(i('.line', n), { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: n, start: 'top 85%' } })
    );
    i('[data-reveal]').forEach((n) =>
      gsap.from(i('.line', n), { yPercent: 105, duration: 1, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: n, start: 'top 88%' } })
    );
    i('.label').forEach((n) =>
      gsap.from(n, { clipPath: 'inset(0 100% 0 0)', duration: 0.9, ease: 'expo.inOut', scrollTrigger: { trigger: n, start: 'top 90%' } })
    );
    i('[data-words]').forEach((n) =>
      gsap.fromTo(i('.word', n), { opacity: 0.18 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: n, start: 'top 80%', end: 'bottom 50%', scrub: true } })
    );
    i('.chip').forEach((n) =>
      ScrollTrigger.create({
        trigger: n,
        start: 'top 75%',
        onEnter: () => {
          const l = y[u.mode];
          i('.word', n).forEach((c, g) => I(c, c.dataset.w, l.t + l.f, 0.9, g * 0.1));
        }
      })
    );
    gsap.from('.foot__big, .foot__cred div, .foot__top', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: '.foot__grid', start: 'top 90%' } });
  }
}

let Dt;
let Xt = innerWidth;
addEventListener('resize', () => {
  clearTimeout(Dt);
  Dt = setTimeout(() => {
    E.resize();
    tt();
    x.resize();
    W(lt);
    Ct();
    mt();
    if (tripStage) tripStage.resize();
    if (!C && innerWidth !== Xt) {
      Xt = innerWidth;
      ScrollTrigger.refresh();
    }
  }, 180);
});

document.addEventListener('visibilitychange', () => (document.hidden ? gsap.ticker.sleep() : gsap.ticker.wake()));
