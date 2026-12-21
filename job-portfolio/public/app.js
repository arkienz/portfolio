// Ribbons, live clocks, the sample pipeline run, role tabs and scroll moments.
// Without JS the page reads top to bottom with every track shown. #developer, #automation
// or #video opens that track, so a cover letter can link straight to the matching work.
document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Motion (motion.dev, MIT, self-hosted in /vendor); every motion is off under reduced motion.
const M = !reduced && window.Motion;
// The hero copy is hidden for its entrance only when Motion is really there to bring it in.
if (M) document.documentElement.classList.add('motion');
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---- Light threads: a bundle of glowing lines that pinch to one bright point and fan out.
// Scrolling sweeps the bundle across the page (eased, so it glides after the wheel stops),
// and lower down it softens into a green haze behind the panels.
function ribbons() {
  const cv = $('#ribbons'), ctx = cv.getContext('2d');
  let w, h, dpr;
  const N = innerWidth < 700 ? 50 : 150, SEG = innerWidth < 700 ? 48 : 72;
  const threads = Array.from({ length: N }, () => ({
    a: (Math.random() * 2 - 1) * (0.35 + 0.65 * Math.random()),
    ph: Math.random() * 6.28, sp: 0.5 + Math.random(),
    kind: Math.random() < 0.13 ? 1 : Math.random() < 0.06 ? 2 : 0,
    al: 0.08 + Math.random() * 0.14,
  }));
  const COLOR = ['196,245,60', '120,205,255', '236,255,214'];
  const sparks = Array.from({ length: 28 }, () => ({ i: Math.random() * N | 0, s: Math.random(), v: 0.0012 + Math.random() * 0.0028 }));
  // Scene at points along the page scroll (0 = top, 1 = bottom): focus point, turn, size, spread, brightness, haze.
  const K = [
    { at: 0.00, ox: 0.47, oy: innerWidth < 700 ? 0.82 : 0.50, rot: -1.65, R: 0.62, sp: 0.50, al: 1.00, fog: 0.30 },
    { at: 0.16, ox: 0.62, oy: 0.42, rot: -0.95, R: 0.80, sp: 0.85, al: 0.70, fog: 0.42 },
    { at: 0.42, ox: 0.28, oy: 0.58, rot: -0.10, R: 0.95, sp: 1.15, al: 0.38, fog: 0.55 },
    { at: 0.72, ox: 0.70, oy: 0.48, rot: 0.70, R: 0.85, sp: 1.00, al: 0.32, fog: 0.50 },
    { at: 1.00, ox: 0.48, oy: 0.62, rot: 1.35, R: 0.65, sp: 0.70, al: 0.55, fog: 0.40 },
  ];
  const ease = x => x * x * (3 - 2 * x);
  const scene = p => {
    let i = 0;
    while (i < K.length - 2 && p > K[i + 1].at) i++;
    const A = K[i], B = K[i + 1], k = ease(Math.min(1, Math.max(0, (p - A.at) / (B.at - A.at))));
    const o = {};
    for (const key in A) o[key] = A[key] + (B[key] - A[key]) * k;
    return o;
  };
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
  };
  // Point s (0..1) on thread i: an arc through the focus, offset sideways more the farther from the pinch.
  const point = (S, th, s, t) => {
    const R = S.R * Math.max(w, h), L = 1.15 * Math.max(w, h);
    const fx = S.ox * w, fy = S.oy * h;
    const cx = fx - Math.cos(S.rot) * R, cy = fy - Math.sin(S.rot) * R;
    const phi = S.rot + (s - 0.5) * L / R;
    const d = 2 * (s - 0.5);
    // Wider on the trailing side, like a horn opening out of the pinch.
    const fan = Math.pow(Math.abs(d), 1.35) * (d > 0 ? 1.5 : 0.75);
    const off = th.a * S.sp * h * 0.75 * fan * (1 + 0.22 * Math.sin(s * 7 + t * 0.0006 * th.sp + th.ph));
    const r = R + off;
    return [cx + Math.cos(phi) * r, cy + Math.sin(phi) * r];
  };
  let pNow = 0;
  const draw = t => {
    const pTarget = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
    pNow += (pTarget - pNow) * (reduced ? 1 : 0.06);
    const S = scene(pNow);
    S.rot += Math.sin(t * 0.00012) * 0.06;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    // Green haze, then a bright core at the pinch.
    const fx = S.ox * w, fy = S.oy * h, big = Math.max(w, h);
    let g = ctx.createRadialGradient(fx, fy, 0, fx, fy, big * 0.6);
    g.addColorStop(0, `rgba(110,160,25,${0.30 * S.fog})`); g.addColorStop(1, 'rgba(110,160,25,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    g = ctx.createRadialGradient(fx, fy, 0, fx, fy, big * 0.08);
    g.addColorStop(0, `rgba(220,255,140,${0.55 * S.al})`); g.addColorStop(1, 'rgba(220,255,140,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 0.9 * dpr;
    for (const th of threads) {
      ctx.beginPath();
      for (let j = 0; j <= SEG; j++) {
        const [x, y] = point(S, th, j / SEG, t);
        j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = `rgba(${COLOR[th.kind]},${th.al * S.al})`;
      ctx.stroke();
    }
    // Sparks riding the threads toward the pinch and past it.
    for (const sp of sparks) {
      if (!reduced) { sp.s += sp.v; if (sp.s > 1) { sp.s = 0; sp.i = Math.random() * N | 0; } }
      const [x, y] = point(S, threads[sp.i], sp.s, t);
      const a = (1 - Math.abs(sp.s - 0.5) * 2) * 0.9 * S.al;
      ctx.fillStyle = `rgba(236,255,200,${a})`;
      ctx.beginPath(); ctx.arc(x, y, 1.3 * dpr, 0, 6.283); ctx.fill();
    }
  };
  size();
  addEventListener('resize', () => { size(); if (reduced) draw(0); });
  if (reduced) { draw(0); return; }
  // About 30 frames a second is enough for slow light; it halves the work on weak phones.
  // The browser already pauses this loop in hidden tabs.
  let last = -1e9;
  const loop = t => { if (t - last >= 32) { last = t; draw(t); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
}

// ---- Clocks: the visitor's time against Malolos time ----
const HOME = 'Asia/Manila';
const hm = (tz, d) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return { h: +p.hour, m: +p.minute };
};
const fmt = (tz, d) => new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' }).format(d);
const partWord = h => h < 5 ? 'night' : h < 12 ? 'morning' : h < 17 ? 'afternoon' : h < 21 ? 'evening' : 'night';
function clocks() {
  const now = new Date();
  const own = Intl.DateTimeFormat().resolvedOptions().timeZone || HOME;
  const a = hm(own, now), b = hm(HOME, now);
  // A visitor on Philippine time (or any UTC+8 city) sees a typical client's clock (New York).
  const local = a.h === b.h && a.m === b.m;
  const tz = local ? 'America/New_York' : own;
  const city = tz.split('/').pop().replace(/_/g, ' ');
  $('#you-k').textContent = local ? `A client in ${city}` : `Your time, ${city}`;
  $('#you-t').textContent = fmt(tz, now);
  $('#me-t').textContent = fmt(HOME, now);
  const you = partWord(hm(tz, now).h), me = partWord(b.h);
  $('#clock-note').textContent = local
    ? `${city}'s ${you} is my ${me}. I work your hours, US shifts included.`
    : `Your ${you} is my ${me}. I work your hours, US shifts included.`;
}

// ---- Sample pipeline run: a spark travels the graph, nodes light, the log fills ----
const LISTINGS = [
  ['8/10', 'Full-stack .NET developer', true],
  ['3/10', 'Cold-call sales agent', false],
  ['9/10', 'n8n automation specialist', true],
  ['7/10', 'Blazor and MAUI app developer', true],
  ['2/10', 'Data entry, 60 hours a week', false],
  ['8/10', 'Claude prompt and workflow writer', true],
];
async function pipeline() {
  const spark = $('#spark');
  const node = n => $(`.node[data-n="${n}"]`);
  const path = id => document.getElementById(id);
  const travel = (p, ms) => new Promise(done => {
    const len = p.getTotalLength(), t0 = performance.now();
    p.classList.add('lit');
    const step = t => {
      const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      const pt = p.getPointAtLength(len * e);
      spark.setAttribute('cx', pt.x); spark.setAttribute('cy', pt.y);
      k < 1 ? requestAnimationFrame(step) : done();
    };
    requestAnimationFrame(step);
  });
  const light = n => node(n).classList.add('on');
  const reset = () => { $$('.node').forEach(n => n.classList.remove('on', 'is-skip')); $$('.flow path').forEach(p => p.classList.remove('lit')); };
  const log = $('#log');
  let i = 0;
  spark.style.opacity = 1;
  for (;;) {
    const [score, title, yes] = LISTINGS[i++ % LISTINGS.length];
    reset();
    light('a'); await wait(500);
    await travel(path('p-ab'), 700); light('b'); await wait(600);
    await travel(path('p-bc'), 500); light('c'); await wait(500);
    if (yes) {
      await travel(path('p-cd'), 700); light('d'); await wait(600);
      await travel(path('p-df'), 500); light('f');
    } else {
      node('e').classList.add('is-skip');
      await travel(path('p-ce'), 700); light('e');
    }
    const li = document.createElement('li');
    if (!yes) li.className = 'skipped';
    li.innerHTML = '<span class="score"></span><span></span><em></em>';
    li.children[0].textContent = score; li.children[1].textContent = title; li.children[2].textContent = yes ? 'sent' : 'skipped';
    log.prepend(li);
    if (M) M.animate(li, { opacity: [0, 1], y: [-10, 0] }, { type: 'spring', bounce: .3, duration: .5 });
    while (log.children.length > 3) log.lastElementChild.remove();
    await wait(1600);
  }
}

// ---- Tabs ----
function tabs() {
  const tabs = $$('.seg [role="tab"]'), ids = tabs.map(t => t.getAttribute('aria-controls')), pill = $('.seg-pill');
  let ready = false;
  const movePill = () => {
    const on = tabs.find(t => t.getAttribute('aria-selected') === 'true');
    const to = { x: on.offsetLeft, width: on.offsetWidth };
    if (M && ready) M.animate(pill, to, { type: 'spring', bounce: .35, duration: .55 });
    else { pill.style.width = to.width + 'px'; pill.style.transform = `translateX(${to.x}px)`; }
    ready = true;
  };
  const show = (id, focus) => {
    tabs.forEach(t => {
      const on = t.getAttribute('aria-controls') === id, panel = document.getElementById(t.getAttribute('aria-controls'));
      const was = !panel.hidden;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; panel.hidden = !on;
      if (on && !was && M && ready) M.animate(panel, { opacity: [0, 1], y: [14, 0] }, { type: 'spring', bounce: .2, duration: .5 });
      if (on && focus) t.focus();
    });
    movePill();
    id === 'automation' ? publishDemo() : clearInterval(pubTimer);
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { show(ids[i]); history.replaceState(null, '', '#' + ids[i]); });
    t.addEventListener('keydown', e => { const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (s) show(ids[(i + s + ids.length) % ids.length], true);
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); show(ids[e.key === 'Home' ? 0 : ids.length - 1], true); } });
  });
  addEventListener('resize', movePill);
  const fromHash = () => { const id = location.hash.slice(1); if (ids.includes(id)) { show(id); $('#work').scrollIntoView(); } };
  show(ids[0]); fromHash(); addEventListener('hashchange', fromHash);
}

// ---- The publish skill demo in the AI automation tab ----
const PUB = [['Scan', 'No secrets or keys found'], ['Licenses', 'Every package and font allowed'], ['Build', 'Static site built'], ['Deploy', 'Live on Cloudflare Workers'], ['Verify', 'Live site checked, pushed']];
let pubTimer;
function publishDemo() {
  clearInterval(pubTimer);
  const items = $$('#stations li'), ticket = $('#ticket');
  let i = 0;
  const step = () => {
    items.forEach((li, n) => li.classList.toggle('on', n <= i));
    $('#ticket-k').textContent = PUB[i][0]; $('#ticket-v').textContent = PUB[i][1];
    if (innerWidth > 600) ticket.style.top = (items[i].offsetTop + 4) + 'px';
    i = (i + 1) % items.length;
  };
  if (reduced) { i = items.length - 1; step(); return; }
  step(); pubTimer = setInterval(step, 1500);
}

// ---- Video tab: the walkthrough plays muted while in view (never under reduced motion) ----
function walkthrough() {
  const v = $('#walk');
  if (reduced || !('IntersectionObserver' in window)) return;
  let auto = true;  // off for good once the viewer touches the controls
  new IntersectionObserver(([e]) => {
    if (auto) e.isIntersecting ? v.play().catch(() => {}) : v.pause();
  }, { threshold: 0.5 }).observe(v);
  ['pointerdown', 'keydown'].forEach(ev => v.addEventListener(ev, () => { auto = false; }));
}

// ---- Everything I've built: filter buttons (aria-pressed), a sliding pill and a polite count ----
function built() {
  const bar = $('.bx-filter'), ind = $('.bx-ind'), btns = [...bar.querySelectorAll('button')];
  const items = $$('#bx-grid > li, .bx-mini > li'), total = items.length;
  const moveInd = () => {
    const on = btns.find(b => b.getAttribute('aria-pressed') === 'true');
    ind.style.width = on.offsetWidth + 'px';
    ind.style.translate = on.offsetLeft + 'px 0';
  };
  const apply = f => {
    btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    let shown = 0;
    items.forEach(li => {
      const hit = f === 'all' || li.dataset.tags.split(' ').includes(f), was = !li.hidden;
      li.hidden = !hit;
      if (hit) { shown++; if (!was && !reduced) { li.classList.remove('in'); void li.offsetWidth; li.classList.add('in'); } }
    });
    $('#bx-count').textContent = shown === total ? `Showing all ${total}` : `Showing ${shown} of ${total}`;
    $('#bx-empty').hidden = shown > 0;
    $('.bx-also').hidden = !$$('.bx-mini > li').some(li => !li.hidden);
    moveInd();
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => apply(b.dataset.f));
    b.addEventListener('keydown', e => {
      const s = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (s) { const n = btns[(i + s + btns.length) % btns.length]; n.focus(); apply(n.dataset.f); }
    });
  });
  $('.bx-reset').addEventListener('click', () => apply('all'));
  addEventListener('resize', moveInd);
  // Fonts change the button widths, so place the pill again once they are in.
  document.fonts?.ready.then(moveInd);
  apply('all');
}

// ---- Copy the email address ----
function copyMail() {
  const btn = $('#copy-mail'), note = $('#copied');
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); note.textContent = 'Copied'; }
    catch {
      // Older browsers and some embedded views block the clipboard API: select the address instead.
      const sel = getSelection();
      sel.selectAllChildren($('.mail'));
      note.textContent = document.execCommand('copy') ? 'Copied' : 'Selected, press Ctrl+C to copy';
    }
    setTimeout(() => { note.textContent = ''; }, 2500);
  });
}

// ---- Scroll moments ----
function moments() {
  // Hero copy comes in once, as one sequence.
  // The headline is never hidden (it is the first thing to paint); the rest comes in after it.
  M.animate($$('.hero-copy > :not(h1)'), { opacity: [0, 1], y: [24, 0] }, { delay: M.stagger(.08, { startDelay: .1 }), type: 'spring', bounce: .2, duration: .8 });
  M.animate('.flow-card', { opacity: [0, 1], y: [40, 0], scale: [.96, 1] }, { delay: .35, type: 'spring', bounce: .2, duration: 1 });

  // App screens start stacked and fan out.
  const a = $('.shot-a'), b = $('.shot-b');
  M.scroll(p => {
    const k = 1 - p;
    a.style.setProperty('--r', (-1.5 - 4 * k).toFixed(2));
    b.style.setProperty('--r', (2 + 6 * k).toFixed(2));
    b.style.setProperty('--fx', (-22 * k).toFixed(1) + '%');
    b.style.setProperty('--fy', (-38 * k).toFixed(1) + '%');
  }, { target: $('.collage'), offset: ['start end', 'center 55%'] });

  // Stats count up and their charts fill when they come into view.
  M.inView('.stats', () => {
    $$('.num').forEach(el => {
      const to = +el.dataset.to, suf = el.dataset.suffix || '';
      M.animate(0, to, { duration: 1.4, ease: [.2, .8, .2, 1], onUpdate: v => { el.textContent = Math.round(v).toLocaleString('en-US') + suf; } });
    });
    M.animate('.bar', { scaleX: [0, 1] }, { delay: M.stagger(.12, { startDelay: .2 }), duration: .9, ease: [.2, .8, .2, 1] });
    M.animate('.era li', { opacity: [0, 1], x: [-10, 0] }, { delay: M.stagger(.07, { startDelay: .2 }) });
  }, { amount: .35 });

  // The amber card grows out of a small rounded square.
  M.scroll(M.animate('#cta', { scale: [.25, 1], borderRadius: ['42%', '28px'] }, { ease: 'linear' }),
    { target: $('.contact'), offset: ['start end', 'start 45%'] });
  M.scroll(M.animate('.cta-in', { opacity: [0, 0, 1], y: [20, 20, 0] }, { ease: 'linear' }),
    { target: $('.contact'), offset: ['start end', 'start 45%'] });

}

document.addEventListener('DOMContentLoaded', () => {
  // Start the light threads once the page has loaded, so they never hold up the first paint.
  const startRibbons = () => setTimeout(ribbons, 300);
  document.readyState === 'complete' ? startRibbons() : addEventListener('load', startRibbons, { once: true });
  clocks(); setInterval(clocks, 30000);
  tabs();
  if (M) moments();
  if (!reduced) pipeline();
  else {
    // A still picture of one finished run that went to Telegram.
    ['a', 'b', 'c', 'd', 'f'].forEach(n => $(`.node[data-n="${n}"]`).classList.add('on'));
    ['p-ab', 'p-bc', 'p-cd', 'p-df'].forEach(id => document.getElementById(id).classList.add('lit'));
  }
  copyMail();
  walkthrough();
  built();
});
