'use strict';
use
/* ───────── المسيرة ───────── */
const map = $('#map'), mapSvg = $('#mapSvg'), stops = $('#stops');
let track = null, trackLen = 0, dots = [], arrow = null, mapH = 0;
function buildStops() {
  stops.textContent = '';
  STOPS.forEach(s => {
    const t = s[lang], li = el('li'); li.style.setProperty('--c', s.c);
    li.append(el('i', 'dot'), el('p', 'when', t[0]), el('h3', '', t[1]), el('p', 'org', t[2]), el('p', 'txt', t[3]));
    if (s.cert) {
      const c = el('p', 'cert'), v = svg('svg', { viewBox: '0 0 34 34', 'aria-hidden': 'true' });
      svg('circle', { cx: 17, cy: 17, r: 15, fill: '#000' }, v); svg('path', { d: 'M10 17l5 6 10-12', fill: 'none', stroke: '#ffcf0a', 'stroke-width': 4 }, v);
      c.append(v, el('span', '', t[4])); li.append(c);
    }
    stops.append(li);
  });
}
function layoutMap() {
  mapSvg.textContent = '';
  const M = map.getBoundingClientRect(); mapH = M.height;
  dots = [...stops.children].map(li => { const d = li.querySelector('.dot'); return { x: li.offsetLeft + d.offsetLeft + d.offsetWidth / 2 + stops.offsetLeft, y: li.offsetTop + d.offsetTop + d.offsetHeight / 2, li }; });
  const small = innerWidth <= 820, amp = small ? 0 : M.width * .1;
  let d = `M${dots[0].x} ${-30}L${dots[0].x} ${dots[0].y}`;
  for (let i = 1; i < dots.length; i++) {
    const a = dots[i - 1], b = dots[i], my = (a.y + b.y) / 2, s = Math.sign(b.x - a.x) || 1, w = amp * (1 - i / dots.length);
    d += `C${a.x - s * w} ${lerp(a.y, my, .9)} ${b.x + s * w} ${lerp(b.y, my, .9)} ${b.x} ${b.y}`;
  }
  d += `L${dots.at(-1).x} ${mapH}`;
  svg('path', { d, stroke: '#000', 'stroke-width': 4, 'stroke-dasharray': '3 13', 'stroke-linecap': 'round' }, mapSvg);
  const back = svg('path', { d, stroke: '#000', 'stroke-width': small ? 15 : 20 }, mapSvg);
  track = svg('path', { d, stroke: '#1746ff', 'stroke-width': small ? 8 : 12 }, mapSvg);
  trackLen = track.getTotalLength(); track.back = back;
  [track, back].forEach(p => p.setAttribute('stroke-dasharray', `${trackLen} ${trackLen}`));
  arrow = svg('path', { d: 'M0 34L-25 -22L0 -10L25 -22Z', fill: '#ff6b1a', stroke: '#000', 'stroke-width': 5, 'stroke-linejoin': 'round', style: 'fill:#ff6b1a' }, mapSvg);
  mapScroll();
}
function mapScroll() {
  if (!track) return;
  const y = still ? mapH : clamp(innerHeight * .62 - map.getBoundingClientRect().top, -30, mapH);
  let a = 0, b = trackLen;
  for (let i = 0; i < 16; i++) { const m = (a + b) / 2; track.getPointAtLength(m).y < y ? a = m : b = m; }
  const p = track.getPointAtLength(a), q = track.getPointAtLength(Math.max(0, a - 6)), n = a < 6 ? 90 : Math.atan2(p.y - q.y, p.x - q.x) * 57.296;
  track.style.strokeDashoffset = track.back.style.strokeDashoffset = trackLen - a;
  arrow.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${n - 90}) scale(${innerWidth <= 820 ? .72 : 1})`);
  dots.forEach(d => d.li.classList.toggle('past', y >= d.y - 6));
}

/* ───────── أوتار التواصل ───────── */
const strs = $$('#strings li').map((li, i) => {
  const s = svg('svg', { 'aria-hidden': 'true' }, li), A = svg('path', { stroke: '#000', 'stroke-width': 11 }, s), B = svg('path', { stroke: [COL[0], COL[2], COL[1], COL[9], COL[10]][i], 'stroke-width': 5 }, s);
  const o = { li, s, A, B, a: 0, t: 0, x: .5, f: 30 - i * 2.5 };
  li.addEventListener('pointerenter', e => pluck(o, e)); li.addEventListener('focusin', () => pluck(o));
  return o;
});
function pluck(o, e) {
  if (still) return;
  const r = o.li.getBoundingClientRect();
  o.x = e ? clamp((e.clientX - r.left) / r.width, .12, .88) : .5; o.a = 20; o.t = 0; o.live = true;
}
function drawString(o, dt) {
  o.t += dt; o.a *= Math.exp(-dt * 2.4); if (o.a < .15) { o.a = 0; o.live = false; }
  const W = o.li.clientWidth, y = 20 + o.a * Math.sin(o.t * o.f + 1.2) * 1.6, X = W * lerp(.5, o.x, .6), d = `M0 20Q${X} ${y} ${W} 20`;
  o.A.setAttribute('d', d); o.B.setAttribute('d', d);
}

/* ───────── نص النبذة يكتمل مع التمرير ───────── */
const say = $('#say'); let words = [];
function buildSay(text) {
  say.textContent = ''; words = [];
  text.split(' ').forEach((w, i) => { if (i) say.append(' '); const s = el('span', '', w); say.append(s); words.push(s); });
}
function sayScroll() {
  if (still) return;
  const r = say.getBoundingClientRect(), p = clamp((innerHeight * .85 - r.top) / (r.height + innerHeight * .25)) * (words.length + 6);
  words.forEach((w, i) => { const v = i < p ? 1 : .22; if (w._v !== v) { w._v = v; w.style.setProperty('--o', v); } });
}

/* ───────── اللغة ───────── */
function setLang(l) {
  lang = l; rtl = l === 'ar'; root.lang = l; root.dir = rtl ? 'rtl' : 'ltr';
  const D = rtl ? AR : EN, U = UI[l];
  $$('[data-t]').forEach(e => { const s = D[e.dataset.t]; 'k' in e.dataset ? kashida(e, s) : e === say ? buildSay(s) : e.textContent = s; });
  $('#lang').textContent = U.other; $('#lang').lang = rtl ? 'en' : 'ar';
  $('#mess').textContent = U[tangled ? 'tidy' : 'mess']; $('#copy').textContent = U.copy;
  $('#burger').setAttribute('aria-label', U.menu); $('#menu').setAttribute('aria-label', U.nav); $('.switch').setAttribute('aria-label', U.sw);
  document.title = rtl ? 'علي محسن، حلول أعمال وOdoo' : 'Ali Mohsin, Odoo and business solutions';
  buildName(); buildSkills(); buildDepts(); buildStops(); layout();
}
function layout() {
  // لوحة أطول من الشاشة تثبت عند نهايتها لا بدايتها، حتى يُقرأ كل محتواها
  $$('.panel').forEach(p => p.style.top = Math.min(60, innerHeight - p.offsetHeight) + 'px');
  fitName(); layoutFan(); layoutMap(); strs.forEach(o => drawString(o, 0)); onScroll(); if (still) { drawHero(0, 0); drawOrder(0); } }

const wipe = $('#wipe');
COL.forEach((c, i) => { const b = el('i'); b.style.background = i === 8 ? '#ffcf0a' : c; b.style.setProperty('--i', i); wipe.append(b); });
let busy = false;
const wait = ms => new Promise(r => setTimeout(r, ms));
$('#lang').addEventListener('click', async () => {
  if (busy) return; busy = true;
  const next = rtl ? 'en' : 'ar';
  try { localStorage.setItem('am-lang', next); } catch {}
  menu(false);
  const keep = scrollY / Math.max(1, root.scrollHeight - innerHeight);
  if (!still) { wipe.classList.add('go'); await wait(660); }
  setLang(next);
  scrollTo({ top: keep * (root.scrollHeight - innerHeight), behavior: 'instant' });
  if (!still) { FIB.forEach(F => { F.T = 1; }); setTangle(false); await wait(80); wipe.classList.add('out'); wipe.classList.remove('go'); await wait(660); wipe.classList.remove('out'); }
  busy = false;
});

/* ───────── القائمة والنسخ والتمرير ───────── */
function menu(o) { $('#menu').classList.toggle('open', o); $('#burger').setAttribute('aria-expanded', o); }
$('#burger').addEventListener('click', () => menu($('#burger').getAttribute('aria-expanded') !== 'true'));
$('#menu').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
$('#copy').addEventListener('click', async () => {
  const b = $('#copy');
  try { await navigator.clipboard.writeText('alimuhsin1100@gmail.com'); b.textContent = UI[lang].copied; pluck(strs[0]); }
  catch { getSelection().selectAllChildren($('#strings bdi')); }
  setTimeout(() => b.textContent = UI[lang].copy, 1800);
});

const links = $$('#menu a'), secs = links.map(a => $(a.getAttribute('href')));
let tick = false;
function onScroll() {
  tick = false;
  const p = clamp(scrollY / Math.max(1, root.scrollHeight - innerHeight)) * 100;
  $('#prog').style.clipPath = rtl ? `inset(0 0 0 ${100 - p}%)` : `inset(0 ${100 - p}% 0 0)`;
  let cur = -1; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = i; });
  links.forEach((a, i) => a.classList.toggle('on', i === cur));
  sayScroll(); fanScroll(); mapScroll();
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
let rz, lastW = innerWidth;
addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (innerWidth !== lastW || innerWidth > 820) { lastW = innerWidth; layout(); } }, 120); });

const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } }), { threshold: .35 });
$$('[data-k]').forEach(e => seen.observe(e));
const live = new IntersectionObserver(es => es.forEach(e => {
  const on = e.isIntersecting;
  if (e.target === hero) heroOn = on; else if (e.target === lineEl) sysOn = on; else e.target.classList.toggle('live', on);
}), { threshold: .05 });
[hero, lineEl, ...$$('.panel')].forEach(e => live.observe(e));
const strSeen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = strs.findIndex(o => o.li === e.target); setTimeout(() => pluck(strs[i]), i * 90); } }), { threshold: 1 });
strs.forEach(o => strSeen.observe(o.li));

let last = performance.now();
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (heroOn) {
    const goal = tangled ? 1 : 0;
    FIB.forEach((F, i) => { if (F.from == null) return; const u = clamp((now - goalAt) / 1000 / 1.5 - (i % N) * .035 - F.lag * .12); F.T = lerp(F.from, goal, ease(u)); });
    drawHero(now, dt); stretchLatin();
  }
  if (sysOn) {
    drawOrder(dt); sysSeen += dt;
    if (!touched && !linked && sysSeen > 7) { touched = true; link(true); }
  }
  strs.forEach(o => { if (o.live) drawString(o, dt); });
  requestAnimationFrame(frame);
}

let first = 'ar'; try { first = localStorage.getItem('am-lang') === 'en' ? 'en' : 'ar'; } catch {}
setLang(first);
document.fonts.ready.then(() => { layout(); if (!still) setTimeout(() => setTangle(false), 700); });
addEventListener('load', () => layout());
if (!still) requestAnimationFrame(frame);
