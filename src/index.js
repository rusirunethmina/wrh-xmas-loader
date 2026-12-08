/**
 * White Rock Housing – Christmas intro (≈5 s)
 * GSAP (timeline, DrawSVG, SplitText) · tsParticles (snow)
 */
import { gsap } from 'gsap';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { SplitText } from 'gsap/SplitText';
import { tsParticles } from '@tsparticles/engine';
import { loadBasic } from '@tsparticles/basic';

import css from './styles.css?inline';
import serifFont from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2?url';
import serifFontBold from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2?url';

gsap.registerPlugin(DrawSVGPlugin, SplitText);

const DEFAULTS = {
  logoUrl: '/Logo/Logo_Full.webp',
  eyebrow: "Season's Greetings",
  message: 'Merry Christmas & a Happy New Year',
  speed: 1,              // 1.2 = 20% faster
  oncePerSession: true,  // only on the first page view of a visit
  startDate: '',         // 'YYYY-MM-DD' – don't show before this day
  endDate: '2027-01-06', // 'YYYY-MM-DD' – stop showing after this day
  maxWait: 10000,        // ms – never block the site longer than this
  autoStart: true,
};
const STORAGE_KEY = 'wrhXmasShown';

const lightDots = Array.from({ length: 9 }, (_, i) => {
  const t = (i + 1) / 10;
  const x = 52 + 156 * t;
  const y = 118 + 4 * 18 * t * (1 - t);
  return `<circle class="wrh-bulb" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="${i % 2 ? '#ead29a' : '#ff5a6e'}"/>`;
}).join('');

const HOUSE_SVG = `
<svg viewBox="0 0 260 300" aria-hidden="true">
  <g fill="none" stroke="#c9a35a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <path class="wrh-draw" d="M14 124 L130 28 L246 124"/>
    <path class="wrh-draw" d="M36 108 V290 M224 108 V290"/>
    <path class="wrh-draw" d="M182 71 V40 H206 V91"/>
    <path class="wrh-draw" d="M52 118 Q130 154 208 118" opacity=".35"/>
    <path class="wrh-draw" d="M86 160 H174 M92 154 H168"/>
    <path class="wrh-draw" d="M94 290 V166 H166 V290"/>
    <path class="wrh-draw" d="M0 290 H84 M176 290 H260 M84 290 V296 H176 V290"/>
  </g>
  <g class="wrh-bulbs">${lightDots}</g>
</svg>`;

const SCENE_SVG = `
<svg class="wrh-scene" viewBox="0 0 460 220" aria-hidden="true">
  <defs>
    <linearGradient id="wrh-red" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8e1028"/><stop offset=".5" stop-color="#c41e3a"/><stop offset="1" stop-color="#8e1028"/>
    </linearGradient>
    <linearGradient id="wrh-redlid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cf2a45"/><stop offset="1" stop-color="#9c1530"/>
    </linearGradient>
    <linearGradient id="wrh-goldg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#b08a3c"/><stop offset=".5" stop-color="#ecd18e"/><stop offset="1" stop-color="#b08a3c"/>
    </linearGradient>
    <linearGradient id="wrh-coat" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#9c1530"/><stop offset=".6" stop-color="#c8223e"/><stop offset="1" stop-color="#a8182f"/>
    </linearGradient>
  </defs>

  <path d="M30 212 H430" stroke="#c9a35a" stroke-width="1" opacity=".55"/>

  <!-- tree -->
  <g class="wrh-tree">
    <polygon points="375,80 401,124 349,124" fill="#236b4e"/>
    <polygon points="375,104 410,162 340,162" fill="#1d5c43"/>
    <polygon points="375,136 418,206 332,206" fill="#174d38"/>
    <rect x="370" y="205" width="10" height="7" fill="#6b4a2a"/>
    <path d="M375 66 l3.5 7.5 8 1 -6 5.5 1.6 8 -7.1 -4 -7.1 4 1.6 -8 -6 -5.5 8 -1Z" fill="#d9b45f"/>
    <g fill="#c41e3a"><circle cx="366" cy="116" r="3"/><circle cx="388" cy="146" r="3"/><circle cx="360" cy="188" r="3"/></g>
    <g fill="#ecd18e"><circle cx="384" cy="112" r="2.6"/><circle cx="362" cy="150" r="2.6"/><circle cx="394" cy="190" r="2.6"/><circle cx="374" cy="174" r="2.6"/></g>
  </g>

  <!-- gift box -->
  <g class="wrh-box">
    <ellipse cx="230" cy="212" rx="66" ry="4" fill="#000" opacity=".12"/>
    <rect x="175" y="122" width="110" height="90" fill="url(#wrh-red)"/>
    <rect x="175" y="122" width="110" height="7" fill="#4a0712" opacity=".55"/>
    <rect x="224" y="122" width="12" height="90" fill="url(#wrh-goldg)"/>
    <rect x="175" y="160" width="110" height="10" fill="url(#wrh-goldg)"/>
  </g>

  <!-- santa -->
  <g class="wrh-santa">
    <ellipse cx="127" cy="212" rx="40" ry="4" fill="#000" opacity=".12"/>
    <rect x="98" y="200" width="26" height="12" rx="4" fill="#1c1c1c"/>
    <rect x="128" y="200" width="28" height="12" rx="4" fill="#1c1c1c"/>
    <path d="M90 205 C85 150 92 118 125 110 C158 118 166 150 160 205Z" fill="url(#wrh-coat)"/>
    <rect x="86" y="196" width="78" height="10" rx="5" fill="#f8f4ec"/>
    <rect x="142" y="116" width="7" height="82" rx="3.5" fill="#f8f4ec"/>
    <rect x="88" y="160" width="74" height="9" fill="#1c1c1c"/>
    <rect x="128" y="158" width="13" height="13" rx="2" fill="none" stroke="#d9b45f" stroke-width="2"/>
    <circle cx="130" cy="92" r="13" fill="#f1c8a4"/>
    <path d="M114 92 C112 118 126 128 136 128 C148 128 154 112 148 96 C142 102 134 104 126 100Z" fill="#f8f4ec"/>
    <ellipse cx="140" cy="99" rx="7" ry="3.5" fill="#ffffff"/>
    <circle cx="143" cy="94" r="3" fill="#e3987f"/>
    <path d="M133 87 q3 -2.5 6 0" stroke="#3a2a20" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M116 84 C116 62 134 54 148 66 C152 72 152 78 150 84Z" fill="url(#wrh-coat)"/>
    <path d="M122 64 C110 58 100 64 98 76 L106 74 C110 66 118 64 126 66Z" fill="#a8182f"/>
    <circle cx="98" cy="78" r="5.5" fill="#f8f4ec"/>
    <rect x="114" y="80" width="40" height="9" rx="4.5" fill="#f8f4ec"/>
    <g class="wrh-arm">
      <path d="M138 120 L154 158" stroke="#b81d37" stroke-width="12" stroke-linecap="round"/>
      <circle cx="155" cy="156" r="6.5" fill="#f8f4ec"/>
      <circle cx="157" cy="164" r="6" fill="#1c1c1c"/>
    </g>
  </g>

  <!-- lid (above everything so Santa's hand sits under its edge) -->
  <g class="wrh-lid">
    <rect x="167" y="100" width="126" height="22" rx="3" fill="url(#wrh-redlid)"/>
    <rect x="223" y="100" width="14" height="22" fill="url(#wrh-goldg)"/>
    <path d="M230 100 C214 74 192 80 202 94 C208 102 222 102 230 100Z" fill="#d9b45f" stroke="#b08a3c" stroke-width="1"/>
    <path d="M230 100 C246 74 268 80 258 94 C252 102 238 102 230 100Z" fill="#d9b45f" stroke="#b08a3c" stroke-width="1"/>
    <circle cx="230" cy="99" r="5" fill="#ecd18e" stroke="#b08a3c" stroke-width="1"/>
  </g>
</svg>`;

function readConfig() {
  const cfg = { ...DEFAULTS, ...(window.WRHXmasConfig || {}) };
  const s = document.currentScript;
  if (s && s.dataset) {
    if (s.dataset.logo) cfg.logoUrl = s.dataset.logo;
    if (s.dataset.speed) cfg.speed = parseFloat(s.dataset.speed) || 1;
    if (s.dataset.once) cfg.oncePerSession = s.dataset.once !== 'false';
    if (s.dataset.end !== undefined) cfg.endDate = s.dataset.end;
  }
  return cfg;
}

function shouldShow(cfg, params) {
  if (params.has('wrhxmas')) return true; // ?wrhxmas forces it (testing)
  const now = new Date();
  if (cfg.startDate && now < new Date(cfg.startDate + 'T00:00:00')) return false;
  if (cfg.endDate && now > new Date(cfg.endDate + 'T23:59:59')) return false;
  try {
    if (cfg.oncePerSession && sessionStorage.getItem(STORAGE_KEY) === '1') return false;
  } catch (e) { /* storage blocked */ }
  return true;
}

function loadFonts() {
  if (!('FontFace' in window)) return Promise.resolve();
  const faces = [
    new FontFace('WRH Serif', `url(${serifFont}) format('woff2')`, { style: 'italic', weight: '500' }),
    new FontFace('WRH Serif', `url(${serifFontBold}) format('woff2')`, { style: 'normal', weight: '600' }),
  ];
  return Promise.all(faces.map((f) => f.load().then((l) => document.fonts.add(l)).catch(() => {})));
}

function start(userCfg) {
  const cfg = { ...readConfig(), ...(userCfg || {}) };
  const params = new URLSearchParams(location.search);
  if (!shouldShow(cfg, params)) return null;
  try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (e) { /* ignore */ }
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mount ---------- */
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const root = document.createElement('div');
  root.id = 'wrh-xmas';
  root.setAttribute('role', 'status');
  root.setAttribute('aria-label', 'Loading – Season’s Greetings from White Rock Housing');
  root.innerHTML = `
    <div class="wrh-snow" id="wrh-snow"></div>
    <div class="wrh-s1">
      <div class="wrh-house">
        <div class="wrh-doorway">
          <div class="wrh-light"></div>
          <div class="wrh-leaf"><span class="wrh-wreath"></span><span class="wrh-knob"></span></div>
        </div>
        ${HOUSE_SVG}
      </div>
    </div>
    <div class="wrh-s2">
      <div class="wrh-frame"></div>
      <div class="wrh-logo-wrap">
        <img class="wrh-logo" alt="White Rock Housing" />
        <div class="wrh-logo-text">WHITE ROCK HOUSING</div>
      </div>
      ${SCENE_SVG}
      <div class="wrh-greeting">
        <p class="wrh-eyebrow"></p>
        <div class="wrh-rule"></div>
        <p class="wrh-message"></p>
      </div>
    </div>
    <button class="wrh-skip" type="button">Skip</button>`;
  (document.body || document.documentElement).appendChild(root);
  const prevOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';

  const $ = (s) => root.querySelector(s);
  const $$ = (s) => root.querySelectorAll(s);
  $('.wrh-eyebrow').textContent = cfg.eyebrow;
  $('.wrh-message').textContent = cfg.message;

  const logo = $('.wrh-logo');
  logo.onerror = () => { logo.style.display = 'none'; $('.wrh-logo-text').style.display = 'block'; };
  logo.src = cfg.logoUrl;

  /* gold dust that drifts up out of the box */
  const s2 = $('.wrh-s2');
  const dust = Array.from({ length: 16 }, () => {
    const d = document.createElement('span');
    d.className = 'wrh-dust';
    d.style.background = Math.random() > 0.5 ? '#c9a35a' : '#c41e3a';
    s2.appendChild(d);
    return d;
  });

  /* ---------- snow (subtle) ---------- */
  let snow = null;
  const snowReady = reduce
    ? Promise.resolve()
    : loadBasic(tsParticles)
        .then(() => tsParticles.load({
          element: $('#wrh-snow'),
          options: {
            fullScreen: { enable: false },
            detectRetina: true,
            fpsLimit: 60,
            background: { color: { value: 'transparent' } },
            particles: {
              number: { value: 70, density: { enable: true } },
              color: { value: ['#ffffff', '#e8cf94'] },
              shape: { type: 'circle' },
              opacity: { value: { min: 0.15, max: 0.6 } },
              size: { value: { min: 0.6, max: 2.2 } },
              move: { enable: true, direction: 'bottom', speed: { min: 0.3, max: 1 }, random: true, straight: false, outModes: { default: 'out' } },
            },
          },
        }))
        .then((c) => { snow = c; })
        .catch(() => {});

  /* ---------- timeline ---------- */
  const split = new SplitText($('.wrh-message'), { type: 'words', mask: 'words' });
  const logoWrap = $('.wrh-logo-wrap');
  const arm = $('.wrh-arm');
  gsap.set($$('.wrh-draw'), { drawSVG: '0%' });
  gsap.set($$('.wrh-bulb'), { opacity: 0 });
  gsap.set($('.wrh-leaf'), { opacity: 0 });
  gsap.set(logoWrap, { y: 110, scale: 0.4, opacity: 0, filter: 'blur(8px)' });
  gsap.set(arm, { transformOrigin: '20% 10%' });
  gsap.set($('.wrh-lid'), { transformOrigin: '0% 100%' });
  gsap.set([$('.wrh-eyebrow'), $('.wrh-rule')], { opacity: 0, y: 8 });
  gsap.set($('.wrh-rule'), { scaleX: 0 });

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });

  /* 1 · the house draws itself in gold, the red front door appears */
  tl.to($$('.wrh-draw'), { drawSVG: '100%', duration: 0.85, ease: 'power2.inOut', stagger: 0.04 }, 0.1)
    .to($('.wrh-leaf'), { opacity: 1, duration: 0.4 }, 0.5)
    .to($$('.wrh-bulb'), { opacity: 1, duration: 0.2, stagger: 0.04 }, 0.6)
    .to($('.wrh-skip'), { opacity: 1, duration: 0.4 }, 0.6)

  /* 2 · the front door swings open onto warm light */
    .addLabel('open', 1.05)
    .to($('.wrh-light'), { opacity: 1, duration: 0.45 }, 'open')
    .to($('.wrh-leaf'), { rotationY: -105, duration: 0.8, ease: 'power3.inOut' }, 'open')

  /* 3 · step inside */
    .addLabel('through', 1.65)
    .to($('.wrh-house'), { scale: 9, transformOrigin: '50% 77%', duration: 0.7, ease: 'power3.in' }, 'through')
    .to($('#wrh-snow'), { opacity: 0, duration: 0.4 }, 'through')
    .set($('.wrh-s2'), { visibility: 'visible' }, 'through+=0.42')
    .to($('.wrh-s2'), { opacity: 1, duration: 0.35, ease: 'none' }, 'through+=0.42')
    .set($('.wrh-s1'), { display: 'none' }, 'through+=0.8')

  /* 4 · Santa walks to the gift */
    .addLabel('scene', 2.15)
    .from([$('.wrh-box'), $('.wrh-lid')], { y: 12, opacity: 0, duration: 0.5 }, 'scene')
    .from($('.wrh-tree'), { y: 12, opacity: 0, duration: 0.5 }, 'scene+=0.1')
    .from($('.wrh-santa'), { x: -80, opacity: 0, duration: 0.75, ease: 'power3.out' }, 'scene')
    .to($('.wrh-santa'), { y: -3, duration: 0.12, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 'scene+=0.05')

  /* 5 · Santa lifts the lid – the logo rises out */
    .addLabel('lift', 2.85)
    .to(arm, { rotation: -88, duration: 0.35, ease: 'power2.out' }, 'lift')
    .to($('.wrh-lid'), { y: -22, rotation: 4, duration: 0.3, ease: 'power2.out' }, 'lift+=0.3')
    .to(arm, { rotation: -104, duration: 0.3 }, 'lift+=0.3')
    .to($('.wrh-lid'), { x: 70, y: -80, rotation: 26, opacity: 0, duration: 0.55, ease: 'power2.in' }, 'lift+=0.6')
    .to(arm, { rotation: -40, duration: 0.45, ease: 'power2.inOut' }, 'lift+=0.65')
    .to(logoWrap, { y: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out' }, 'lift+=0.55')
    .add(() => {
      const g = $('.wrh-scene').getBoundingClientRect();
      const sr = $('.wrh-s2').getBoundingClientRect();
      dust.forEach((d) => {
        gsap.fromTo(d,
          { x: g.left - sr.left + g.width / 2 + gsap.utils.random(-28, 28), y: g.top - sr.top + g.height * 0.55, opacity: 0, scale: gsap.utils.random(0.4, 1.2) },
          { y: `-=${gsap.utils.random(60, 170)}`, x: `+=${gsap.utils.random(-55, 55)}`, keyframes: { opacity: [0, 0.9, 0] }, duration: gsap.utils.random(1, 1.8), ease: 'power1.out' });
      });
    }, 'lift+=0.55')

  /* 6 · greeting */
    .addLabel('greet', 3.85)
    .to($('.wrh-eyebrow'), { opacity: 1, y: 0, duration: 0.5 }, 'greet')
    .to($('.wrh-rule'), { opacity: 1, y: 0, scaleX: 1, duration: 0.6, ease: 'power3.out' }, 'greet+=0.1')
    .from(split.words, { yPercent: 110, duration: 0.6, ease: 'power3.out', stagger: 0.04 }, 'greet+=0.15')
    .to(arm, { rotation: 0, duration: 0.5, ease: 'power2.inOut' }, 'greet+=0.6')
    .addLabel('end', 'greet+=1.35')
    .set({}, {}, 'end');

  /* ---------- finish ---------- */
  let pageLoaded = document.readyState === 'complete';
  let animDone = false;
  let closed = false;

  function close() {
    if (closed) return;
    closed = true;
    gsap.to(root, {
      clipPath: 'inset(0% 0% 100% 0%)', duration: 0.8, ease: 'power3.inOut',
      onComplete: destroy,
    });
  }
  function destroy() {
    tl.kill();
    split.revert();
    if (snow) snow.destroy();
    root.remove();
    style.remove();
    document.documentElement.style.overflow = prevOverflow;
    window.dispatchEvent(new CustomEvent('wrh-xmas:done'));
  }
  const tryClose = () => { if (pageLoaded && animDone) close(); };

  gsap.set(root, { clipPath: 'inset(0% 0% 0% 0%)' });
  window.addEventListener('load', () => { pageLoaded = true; tryClose(); }, { once: true });
  tl.eventCallback('onComplete', () => { animDone = true; tryClose(); });
  $('.wrh-skip').addEventListener('click', close);
  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape') { document.removeEventListener('keydown', onKey); close(); }
  });
  setTimeout(close, cfg.maxWait);

  const seek = params.get('wrhxmas-t'); // ?wrhxmas&wrhxmas-t=3 freezes a frame (for review)
  Promise.all([loadFonts(), snowReady]).then(() => {
    if (seek !== null) { tl.seek(parseFloat(seek)).pause(); return; }
    if (reduce) {
      tl.seek('end').pause();
      setTimeout(() => { animDone = true; tryClose(); }, 2000);
      return;
    }
    tl.timeScale(cfg.speed).play();
  });

  return { timeline: tl, close };
}

const api = { start };
if (typeof window !== 'undefined') {
  window.WRHXmasLoader = api;
  const cfg = readConfig();
  if (cfg.autoStart) {
    if (document.head) start(cfg);
    else document.addEventListener('DOMContentLoaded', () => start(cfg), { once: true });
  }
}
export default api;
