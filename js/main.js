'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const COL = ['#1746ff', '#ff6b1a', '#00a35c', '#8f4f28', '#8996a6', '#ffffff', '#e8202e', '#000000', '#ffe45c', '#7a3ff2', '#ff9cc2', '#35d6d0'];
const NS = 'http://www.w3.org/2000/svg';
const J = '\u200d'; // يحافظ على شكل الحرف المتصل حول الكشيدة

/* ───────── المحتوى ───────── */
const EN = {
  skip: 'Skip to content', name: 'Ali Mohsin', n1: 'Skills', n2: 'How Odoo helps', n3: 'What I do', n4: 'Career', n5: 'Contact me',
  role: 'Business solutions engineer and Odoo ERP specialist in Baghdad',
  lead: 'I connect sales, inventory, procurement, accounting and HR in one system that fits the way your company actually works.',
  say: 'I started in technical support, then supervised fibre optic cable installation, and today I work on ERP systems. The job has stayed the same: understand how the parts connect, find where the line breaks, and fix it.',
  hSkills: 'Twelve skills in one cable',
  hSys: 'One order, five departments', pSys: 'An illustrative sales order moving through a company. Switch between the two and watch where it stops.',
  off: 'No system', on: 'With Odoo',
  w1h: 'Odoo setup', w1p: 'I configure business flows and user access rights, customise the interface, and build simple modules when the standard setup is not enough.',
  w2h: 'Workflow automation', w2p: 'I turn repeated steps into automated actions: approvals reach the right person, tasks assign themselves, and alerts arrive on time.',
  w3h: 'Reports people can read', w3p: 'I design QWeb reports and printouts around the person reading them, from a customer invoice to a management summary.',
  hRoute: 'From navigation engineering to business systems',
  hCon: 'Have a project or an opportunity?', pCon: 'I would be glad to hear about it. Pick whichever way is easiest for you.',
  cMail: 'Email', cWa: 'WhatsApp', cTel: 'Phone', cIn: 'LinkedIn', cIg: 'Instagram',
  foot: '© 2026 Ali Mohsin, Baghdad', up: 'Back to top'
};
const UI = {
  ar: { mess: 'بعثر الخيوط', tidy: 'رتّب الخيوط', copy: 'نسخ', copied: 'تم النسخ', menu: 'القائمة', nav: 'الأقسام', sw: 'حالة الشركة', other: 'English' },
  en: { mess: 'Tangle it', tidy: 'Tidy it up', copy: 'Copy', copied: 'Copied', menu: 'Menu', nav: 'Sections', sw: 'Company state', other: 'العربية' }
};
const SKILLS = [
  ['نظام Odoo ERP', 'Odoo ERP'], ['تحليل إجراءات الأعمال', 'Business process analysis'], ['أتمتة سير العمل', 'Workflow automation'],
  ['تقارير QWeb', 'QWeb reports'], ['XML', 'XML'], ['HTML وCSS', 'HTML and CSS'], ['JavaScript', 'JavaScript'],
  ['تحليل المتطلبات', 'Requirements analysis'], ['تهيئة الأنظمة', 'System configuration'], ['تدريب المستخدمين', 'User training'],
  ['إدارة المشاريع', 'Project management'], ['خدمة العملاء', 'Customer care']
];
const DEPTS = [
  { c: COL[1], ar: ['المبيعات', 'يُكتب الطلب في ملف منفصل.', 'يؤكَّد الطلب مرة واحدة فيراه الجميع.'], en: ['Sales', 'The order goes into a separate file.', 'The order is confirmed once and everyone sees it.'] },
  { c: COL[11], ar: ['المخزون', 'يُسأل المخزن بالهاتف عن الكمية.', 'تُحجز الكمية تلقائياً.'], en: ['Inventory', 'Someone phones the warehouse to check stock.', 'The quantity is reserved automatically.'] },
  { c: COL[10], ar: ['المشتريات', 'يُكتشف النقص متأخراً.', 'النقص يُنشئ طلب شراء.'], en: ['Procurement', 'The shortage is noticed too late.', 'A shortage creates a purchase request.'] },
  { c: '#ffcf0a', ar: ['المحاسبة', 'تُدخل الفاتورة من جديد.', 'تُنشأ الفاتورة من الطلب نفسه.'], en: ['Accounting', 'The invoice is typed in again.', 'The invoice is made from the same order.'] },
  { c: '#ffffff', ar: ['الموارد البشرية', 'تُحسب عمولة الموظف يدوياً.', 'تنتقل العمولة إلى كشف الراتب.'], en: ['Human resources', 'Commission is worked out by hand.', 'Commission carries over to payroll.'] }
];
const STOPS = [
  { c: COL[1], ar: ['2018 – 2021', 'بكالوريوس هندسة الملاحة والتوجيه', 'الجامعة التكنولوجية، قسم هندسة الملاحة والتوجيه', 'أساس هندسي في الأنظمة والتفكير التحليلي وحل المشكلات.'],
    en: ['2018 – 2021', 'BSc in Navigation and Guidance Engineering', 'University of Technology, Navigation and Guidance Engineering', 'An engineering grounding in systems, analytical thinking and problem solving.'] },
  { c: COL[11], ar: ['شباط 2022 – شباط 2023', 'مهندس دعم فني', 'Halasat LTD', 'تابعت مشاكل الوكلاء حتى حلّها، وراقبت الشبكة باستمرار، وأبلغت الأقسام المعنية بالأعطال.'],
    en: ['February 2022 – February 2023', 'Technical support engineer', 'Halasat LTD', 'Followed agents’ issues through to a fix, monitored the network continuously, and reported faults to the right departments.'] },
  { c: COL[10], ar: ['شباط – تموز 2023', 'مهندس ألياف ضوئية', 'EarthLink', 'أشرفت على فرق سحب الكابلات ولحام الألياف ضمن مشروع الإنترنت الوطني، وعلى التزامها بالمعايير الفنية وشروط السلامة.'],
    en: ['February – July 2023', 'Fibre optics engineer', 'EarthLink', 'Supervised cable pulling and fibre splicing teams on the National Internet Project, and their compliance with technical standards and safety requirements.'] },
  { c: '#ffcf0a', cert: 1, ar: ['تشرين الأول 2023 – الآن', 'أخصائي ERP ومستشار أعمال', 'ADVICTS', 'أحلّل عمل الأقسام وترابطها، وأدعم مستخدمي Odoo، وأضبط الصلاحيات، وأخصّص الواجهات والتقارير، وأطوّر وحدات بسيطة.', 'شهادة Odoo 18 Functional Certification'],
    en: ['October 2023 – present', 'ERP specialist and business consultant', 'ADVICTS', 'I study how departments work and connect, support Odoo users, manage access rights, customise views and reports, and develop simple modules.', 'Odoo 18 Functional Certification'] }
];

let lang = 'ar', rtl = true;
const AR = {};
$$('[data-t]').forEach(e => AR[e.dataset.t] ??= e.textContent);

const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
const svg = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };

/* يحوّل كل "ـ" في العنوان إلى كشيدة قابلة للتمدد */
function kashida(e, text) {
  e.textContent = '';
  if (!text.includes('ـ')) { e.textContent = text; e.removeAttribute('aria-label'); return; }
  e.setAttribute('aria-label', text.replaceAll('ـ', ''));
  text.split(' ').forEach((w, n) => {
    if (n) e.append(' ');
    const s = el('span'); s.style.whiteSpace = 'nowrap'; s.setAttribute('aria-hidden', 'true');
    w.split('ـ').forEach((p, i, a) => { if (i) s.append(el('i', 'k')); s.append((i ? J : '') + p + (i < a.length - 1 ? J : '')); });
    e.append(s);
  });
}

/* ───────── الاسم والشعيرات ───────── */
const hero = $('#hero'), h1 = $('#name'), cv = $('#fibres'), ctx = cv.getContext('2d');
let ropes = [], hW = 0, hH = 0, tangled = false, heroOn = true;
const N = 12, PTS = 96;
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const FIB = Array.from({ length: 2 * N }, () => ({
  a: [rnd() * 6.3, rnd() * 6.3, rnd() * 6.3, rnd() * 6.3], f: [1 + rnd() * 1.4, 2 + rnd() * 1.6, 1 + rnd() * 1.3, 2 + rnd() * 1.8],
  T: still ? 0 : 1, v: 0, pl: 0, pt: 0, pulse: rnd(), lag: rnd()
}));

function buildName() {
  h1.textContent = '';
  h1.setAttribute('aria-label', lang === 'ar' ? 'علي محسن' : 'Ali Mohsin');
  const word = (...p) => { const w = el('span', 'word'); w.setAttribute('aria-hidden', 'true'); w.append(...p); h1.append(w); };
  if (lang === 'ar') { word('عل' + J, el('i', 'k'), J + 'ي'); word('مح' + J, el('i', 'k'), J + 'سن'); }
  else {
    const ch = s => [...s].map(c => el('span', 'ch', c));
    word(...ch('Ali'), el('i', 'k')); word(...ch('Mohsin'));
  }
}
function fitName() {
  const W = h1.clientWidth, ks = [...h1.querySelectorAll('.k')], words = [...h1.children];
  h1.style.fontSize = '';
  ks.forEach(k => k.style.width = '0px');
  const nat = w => { const d = w.style.display; w.style.display = 'inline-block'; const n = w.getBoundingClientRect().width; w.style.display = d; return n; };
  const fs = parseFloat(getComputedStyle(h1).fontSize);
  const m = Math.max(...words.map(nat));
  if (m > W * .82) h1.style.fontSize = fs * W * .82 / m + 'px';
  // كل كلمة تتمدد حتى تملأ السطر، والإنكليزي يخرج كيبله من حافة الشاشة
  words.forEach(w => { const k = w.querySelector('.k'); if (k) k.style.width = Math.max(10, W - nat(w) - 2) + (rtl ? 0 : innerWidth * .08) + 'px'; });
  const R = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
  hW = R.width; hH = R.height; cv.width = hW * dpr; cv.height = hH * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const n = h1.getBoundingClientRect(), f = parseFloat(getComputedStyle(h1).fontSize);
  ropes = ks.map(k => {
    const b = k.getBoundingClientRect(), o = rtl ? f * .035 : f * .06;
    return { x0: b.left - R.left - o, x1: b.right - R.left + o, y: (b.top + b.bottom) / 2 - R.top, t: b.height, top: n.top - R.top, bot: n.bottom - R.top };
  });
}

const ptr = { x: -999, y: -999, s: 0, on: false, lx: 0, ly: 0 };
hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (!ptr.on) { ptr.x = x; ptr.y = y; }
  // نقر الوتر عند عبوره
  ropes.forEach((p, j) => { if (x > p.x0 && x < p.x1 && (ptr.ly - p.y) * (y - p.y) <= 0) for (let i = 0; i < N; i++) { const F = FIB[j * N + i]; F.pl = 1; F.pt = 0; } });
  ptr.on = true; ptr.lx = x; ptr.ly = y;
});
hero.addEventListener('pointerleave', () => ptr.on = false);

const buf = new Float32Array(PTS * 2);
function drawHero(now, dt) {
  ctx.clearRect(0, 0, hW, hH); ctx.lineJoin = 'round';
  ptr.s += ((ptr.on ? 1 : 0) - ptr.s) * Math.min(1, dt * 6);
  if (ptr.on) { ptr.x += (ptr.lx - ptr.x) * Math.min(1, dt * 14); ptr.y += (ptr.ly - ptr.y) * Math.min(1, dt * 14); }
  const t = now / 1000;
  ropes.forEach((p, j) => {
    const L = p.x1 - p.x0, up = p.y - p.top * .55, dn = p.bot - p.y, Ry = Math.min(up, dn), Rx = clamp(L * .55, 60, hW * .22), wide = clamp(L / (p.t * 9)), lw = p.t / N * lerp(1.04, 1.5, wide);
    for (let i = 0; i < N; i++) {
      const F = FIB[j * N + i], o = (i - (N - 1) / 2) * p.t * .88 / N;
      F.pt += dt; F.pl *= Math.exp(-dt * 2.6);
      const T = F.T, rest = still ? 0 : 1;
      for (let q = 0; q < PTS; q++) {
        const s = q / (PTS - 1), e = Math.sin(Math.PI * s), e2 = Math.min(1, e * 1.6);
        const w = 6.283 * s, sp = t * .35;
        let x = lerp(p.x0, p.x1, s) + e2 * T * Rx * (Math.sin(F.f[0] * w + F.a[0] + sp) * .8 + Math.sin(F.f[1] * w + F.a[1] - sp) * .5);
        let y = p.y + o + e * o * lerp(1.4, 2.6, wide)
          + e * rest * p.t * lerp(.16, .6, wide) * Math.sin(w * 1.5 - t * 1.6 + i * .35)
          + e2 * T * Ry * (Math.sin(F.f[2] * w + F.a[2] - sp) * .6 + Math.sin(F.f[3] * w + F.a[3] + sp) * .4)
          + e * F.pl * p.t * 1.5 * Math.sin(F.pt * (26 + i * 1.3)) ;
        if (ptr.s > .01) {
          const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy) || 1, rad = clamp(hW * .1, 60, 130);
          if (d < rad) { const k = (1 - d / rad); const m = k * k * rad * .8 * ptr.s * e2; y += (o >= 0 ? 1 : -1) * m * (.4 + Math.abs(o) / p.t); x += dx / d * m * .25; }
        }
        buf[q * 2] = x; buf[q * 2 + 1] = y;
      }
      const line = (a, b) => { ctx.beginPath(); ctx.moveTo(buf[a * 2], buf[a * 2 + 1]); for (let q = a + 1; q < b - 1; q++) ctx.quadraticCurveTo(buf[q * 2], buf[q * 2 + 1], (buf[q * 2] + buf[q * 2 + 2]) / 2, (buf[q * 2 + 1] + buf[q * 2 + 3]) / 2); ctx.lineTo(buf[b * 2 - 2], buf[b * 2 - 1]); ctx.stroke(); };
      ctx.lineCap = 'butt';
      ctx.strokeStyle = '#000'; ctx.lineWidth = lw + 2.2; line(0, PTS);
      ctx.strokeStyle = COL[i]; ctx.lineWidth = lw; line(0, PTS);
      if (!still) { // نبضة ضوء تسير داخل الشعيرة
        const h = Math.floor(((t * .32 + F.pulse) % 1.25) * PTS), a = Math.max(0, h - 8), b = Math.min(PTS, h + 1);
        if (b - a > 1) { ctx.strokeStyle = i === 5 ? '#1746ff' : '#fff'; ctx.lineWidth = lw * .62; ctx.lineCap = 'round'; line(a, b); }
      }
    }
  });
}
let goalAt = 0;
function setTangle(v) {
  tangled = v; goalAt = performance.now();
  FIB.forEach(F => F.from = F.T);
  $('#mess').textContent = UI[lang][v ? 'tidy' : 'mess'];
  if (still) { FIB.forEach(F => F.T = v ? 1 : 0); drawHero(0, 0); }
}
$('#mess').addEventListener('click', () => setTangle(!tangled));

/* حروف الاسم الإنكليزي تتمدد قرب المؤشر */
function stretchLatin() {
  if (rtl || still) return;
  const r = hero.getBoundingClientRect();
  h1.querySelectorAll('.ch').forEach(c => {
    c._x ??= c.getBoundingClientRect().left - r.left + c.offsetWidth / 2;
    const n = ptr.s * Math.max(0, 1 - Math.abs(c._x - ptr.x) / (hW * .16));
    const g = Math.round(108 + n * 17 - ptr.s * 5 * (1 - n));
    if (c._g !== g) { c._g = g; c.style.fontStretch = g + '%'; }
  });
}

/* ───────── المهارات: الكيبل ───────── */
const fan = $('#fan'), fanSvg = $('#fanSvg'), ul = $('#skills');
let fanPaths = [], jacket = null, fanGeo = null;
function buildSkills() {
  ul.textContent = '';
  SKILLS.forEach((s, i) => {
    const li = el('li', '', s[rtl ? 0 : 1]);
    li.addEventListener('pointerenter', () => hot(i, true)); li.addEventListener('pointerleave', () => hot(i, false));
    ul.append(li);
  });
}
function hot(i, on) { fanPaths[i]?.forEach((p, k) => p.setAttribute('stroke-width', on ? [18, 13, 5][k] : fanGeo.w[k])); }
function layoutFan() {
  fanSvg.textContent = ''; fanPaths = [];
  const R = fan.getBoundingClientRect(), W = R.width, small = innerWidth <= 700, X = v => rtl ? W - v : v;
  const lis = [...ul.children].map(l => l.offsetTop + ul.offsetTop + l.offsetHeight / 2), tx = parseFloat(getComputedStyle(ul).marginInlineStart);
  const cy = (lis[0] + lis[11]) / 2, edge = -parseFloat(getComputedStyle($('#about')).paddingInlineStart);
  const st = small ? 7 : 8;
  fanGeo = { small, w: small ? [8, 5, 0] : [11, 7, 0], W, tx, cy };
  const g = svg('g', {}, fanSvg);
  lis.forEach((y, i) => {
    let d;
    if (small) { const lx = 4 + (11 - i) * st; d = `M${X(lx)} 60V${y - 20}Q${X(lx)} ${y} ${X(lx + 20)} ${y}H${X(tx)}`; }
    else { const x0 = W * .2, y0 = cy + (i - 5.5) * st, m = lerp(x0, tx, .52); d = `M${X(x0)} ${y0}H${X(x0 + 20)}C${X(m)} ${y0} ${X(m)} ${y} ${X(tx - 14)} ${y}H${X(tx)}`; }
    fanPaths.push([['#000', 0], [i === 8 ? '#ffcf0a' : COL[i], 1], ['#fff', 2]].map(([c, k]) => svg('path', { d, stroke: c, 'stroke-width': fanGeo.w[k], pathLength: 1, class: 'c', 'stroke-dasharray': k === 2 ? '.06 2' : '1 1' }, g)));
  });
  jacket = svg('g', {}, fanSvg);
  if (small) {
    svg('rect', { x: rtl ? W - 94 : -6, y: -8, width: 100, height: 72, fill: '#ffcf0a', stroke: '#000', 'stroke-width': 4 }, jacket);
    svg('rect', { x: rtl ? W - 100 : -12, y: 58, width: 112, height: 14, fill: '#000' }, jacket);
    const tt = svg('text', { x: rtl ? W - 44 : 44, y: 38, 'text-anchor': 'middle', style: 'font-size:17px;direction:ltr' }, jacket); tt.textContent = 'Odoo 18';
  } else {
    const w = W * .2 - edge + 8, x = rtl ? W * .8 - 8 : edge, h = 12 * st + 18;
    svg('rect', { x: rtl ? x : x - 900, y: cy - h / 2, width: w + 900, height: h, fill: '#ffcf0a', stroke: '#000', 'stroke-width': 4 }, jacket);
    svg('rect', { x: rtl ? x - 10 : x + w - 6, y: cy - h / 2 - 7, width: 16, height: h + 14, fill: '#000' }, jacket);
    const tt = svg('text', { x: rtl ? x + 26 : x + w - 26, y: cy + 9, 'text-anchor': rtl ? 'start' : 'end', style: 'direction:ltr' }, jacket);
    tt.textContent = W > 1000 ? 'Ali Mohsin  Odoo 18' : 'Odoo 18';
  }
  fanScroll();
}
function fanScroll() {
  if (!fanGeo) return;
  const r = fan.getBoundingClientRect(), p = still ? 1 : clamp((innerHeight * .92 - r.top) / (fanGeo.small ? r.height * .95 : Math.min(r.height, innerHeight * .75)));
  fanPaths.forEach((ps, i) => {
    const q = ease(clamp(fanGeo.small ? p * 1.6 - i * .05 : p * 1.35 - Math.abs(i - 5.5) * .05));
    ps[0].style.strokeDashoffset = ps[1].style.strokeDashoffset = 1 - q;
  });
}

/* ───────── Odoo: رحلة الطلب ───────── */
const lineEl = $('#line'), ol = $('#depts'), pkt = $('#pkt');
let linked = false, touched = false, run = 0, sysOn = false, sysSeen = 0, fallen = false;
function buildDepts() {
  ol.textContent = '';
  DEPTS.forEach((d, i) => {
    const li = el('li'), seg = el('div', 'seg'), sp = el('div', 'spark'), b = el('div', 'dept'), h = el('h3'), t = d[lang];
    li.style.setProperty('--c', d.c); li.style.setProperty('--i', i);
    h.append(el('span', '', t[0])); b.append(h, el('p', '', t[linked ? 2 : 1])); li.append(seg, b, sp); ol.append(li);
  });
}
function link(on) {
  linked = on; run = 0;
  lineEl.classList.toggle('off', !on); lineEl.classList.toggle('fuse', on);
  $('#swOn').setAttribute('aria-pressed', on); $('#swOff').setAttribute('aria-pressed', !on);
  [...ol.children].forEach((li, i) => { li.querySelector('p').textContent = DEPTS[i][lang][on ? 2 : 1]; li.classList.remove('at'); });
  if (still) drawOrder(0);
}
$('#swOn').addEventListener('click', () => { touched = true; link(true); });
$('#swOff').addEventListener('click', () => { touched = true; link(false); });
function drawOrder(dt) {
  const vert = innerWidth <= 820, W = ol.offsetWidth, H = ol.offsetHeight, items = [...ol.children];
  run += dt;
  let x, y, rot = 0, op = 1, at = -1;
  const place = s => { // s من 0 إلى 5
    if (vert) { const i = clamp(Math.floor(s), 0, 4), li = items[i]; y = li.offsetTop + li.offsetHeight * (s - i); x = rtl ? W - 17 : 17; }
    else { x = s / 5 * W; if (rtl) x = W - x; y = 22; }
  };
  if (still) { place(linked ? 4.5 : .5); at = linked ? 4 : 0; }
  else if (linked) {
    const T = 7.5, u = Math.max(0, run - .7) % (T + .8), s = clamp(u / T) * 5;
    place(s); at = Math.min(4, Math.floor(s)); op = clamp(u * 6) * clamp((T + .5 - u) * 4);
  } else {
    const u = run % 3.6, s = Math.min(u / 1.5, 1) * .9; place(s); at = u < 1.7 ? 0 : -1; op = clamp(u * 6);
    if (u > 1.5) { const f = u - 1.5; y += 520 * f * f; if (vert) x += (rtl ? -1 : 1) * f * 50; rot = f * 190 * (rtl ? -1 : 1); op = clamp(1.15 - f * 1.3); if (!vert) x += (rtl ? -1 : 1) * f * 70; }
  }
  pkt.style.transform = `translate(${x}px,${y}px) rotate(${rot}deg)`; pkt.style.opacity = op;
  items.forEach((li, i) => li.classList.toggle('at', i === at));
}

