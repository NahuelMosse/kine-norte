(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* The cat stretches the way a cat does: 0 is the logo, MOST is as far as a real one gets. */
const NOTCH = "L531.3 383.4Q530.6 383 529.9 382.7Q506.2 371.9 485 382.5Q468.5 390.7 457.4 410.8Q426 469.5 415.2 529.6Q403.9 592.7 416.7 648.7Q430.5 709 470.8 754.4Q513.7 802.7 583.1 829.7Q610.7 839.8 663 853.2Q708.8 865 729.3 872.6Q761.7 884.6 782.8 901.5Q807.5 921.3 823.1 952.5Q832.7 971.6 839.5 996", HEAD = "M630.7 482.6L630.8 482.6L632 485C633.2 484.8 634.5 484.7 635.7 484.5Q636.7 484.7 637.8 484.9Q641.5 485.3 645.2 484.3Q646.9 483.8 648.4 483C686.9 479.1 724.7 479.9 758 486C786 436 836 396 884 377C906 370 918 384 922 406C934 456 930 506 940 560C972 650 950 744 888 806L1012 862C1058 884 1080 908 1080 942C1080 974 1058 996 1024 996L878.8 996Q870.3 961.9 857.1 935.5Q837.7 896.9 806.6 871.9Q780.6 851.1 742.5 836.9Q720.2 828.7 672.5 816.4Q622 803.5 596.9 794.3Q536 770.6 499.2 729.1Q465.4 691.1 453.8 640.3Q442.7 591.7 452.6 536.4Q462.3 482.2 490.6 429.2Q496 419.5 502 416.5Q506.7 414.1 513.5 417ZM739.8 651.3Q738 653.8 737.4 656.7Q736.7 659.6 737.2 662.5Q737.7 665.5 739.3 668Q740.9 670.5 743.3 672.2Q745.8 674 748.7 674.6Q751.6 675.3 754.5 674.8Q757.5 674.3 760 672.7Q762.5 671.1 764.2 668.7Q785 639.3 812.1 637.7Q838.3 636.2 861.1 660.3Q863.2 662.5 865.9 663.7Q868.6 664.9 871.6 665Q874.6 665.1 877.4 664Q880.2 662.9 882.3 660.9Q884.5 658.8 885.7 656.1Q886.9 653.4 887 650.4Q887.1 647.4 886 644.6Q884.9 641.8 882.9 639.7Q867.4 623.3 849 615.1Q830 606.6 810.4 607.8Q790.3 609 772.2 620.1Q754 631.2 739.8 651.3ZM543.9 659.1Q542.2 661.5 541.4 664.4Q540.7 667.3 541.2 670.2Q541.6 673.2 543.1 675.7Q544.7 678.3 547.1 680.1Q549.5 681.8 552.4 682.6Q555.3 683.3 558.2 682.8Q561.2 682.4 563.7 680.9Q566.3 679.3 568.1 676.9Q589.3 648.2 615.7 647Q641.5 645.8 662.3 671.4Q664.2 673.8 666.8 675.2Q669.5 676.6 672.4 676.9Q675.4 677.2 678.3 676.4Q681.1 675.5 683.4 673.7Q685.8 671.8 687.2 669.2Q688.6 666.5 688.9 663.6Q689.2 660.6 688.4 657.7Q687.5 654.9 685.7 652.6Q671 634.5 652.7 625.3Q634.2 616.1 614.3 617Q594.5 618 576.3 628.9Q558.3 639.7 543.9 659.1Z", MOST = 640;
const mix = (a, b, k) => a + (b - a) * k;
/* Points past the elbow belong to the paw, which reaches a little further than the head. */
const slide = (d, w, e = 0) => d.replace(/(-?[0-9.]+) (-?[0-9.]+)/g, (m, x, y) => (+x + w + (e && +y > 855 && +x > 900 ? e : 0)).toFixed(1) + ' ' + y);
/* w: how far the chest is from its place in the logo. The rump stays high, the back sags, the waist thins, the chest drops. */
function cat(w) {
  const u = Math.min(1, w / MOST), k = u * u * (3 - 2 * u), e = w * .16;
  const p = (x, y, X, Y) => mix(x, X, k).toFixed(1) + ' ' + mix(y, Y, k).toFixed(1);
  const go = (x, y) => (x + w).toFixed(1) + ' ' + y, H = 150 * k;
  const back = 'M350 ' + (254 - H).toFixed(1) + 'C' + p(384.9, 254.0, 450, 104) + ' ' + p(418.2, 260.1, 540, 196) + ' ' + p(449.0, 271.6, 660, 258) + 'C' + p(479.7, 283.2, 770, 311) + ' ' + go(532.3 - mix(24.5, 54, k), +(322.2 - mix(22, 48, k)).toFixed(1)) + ' ' + go(532.3, 322.2) + 'C' + go(562.3, 349.1) + ' ' + go(586.8, 383.4) + ' ' + go(603.7, 423.9);
  const chest = 'L' + go(604, 996) + 'C' + p(470, 996, 1040, 996) + ' ' + p(410, 930, 960, 950) + ' ' + p(370, 850, 850, 838) + 'C' + p(330, 768, 700, 676) + ' ' + p(318, 672, 420, 540) + ' ' + p(246, 672, 262, 564);
  /* The hind leg straightens: the paw stays, everything above it rises. */
  const lift = '104 372C70 300 52 210 72 118C98 42 160 0 222 0C276 0 308 42 296 96C278 168 214 200 208 284C255 262 302 254 350 254'.replace(/([0-9.]+) ([0-9.]+)/g, (m, x, y) => x + ' ' + (y - H).toFixed(1));
  const leg = 'C' + p(178, 672, 196, 560) + ' ' + p(160, 762, 164, 700) + ' ' + p(160, 842, 160, 832) + 'C160 884 216 896 216 948C216 980 194 996 162 996L128 996C92 996 72 978 58 944C' + p(20, 860, 34, 850) + ' ' + p(0, 768, 14, 700) + ' ' + p(0, 688, 8, 590) + 'C' + p(0, 560, 0, 440) + ' ' + p(42, 452, 42, 302) + ' ' + p(104, 372, 104, 222) + 'Z';
  return 'M' + lift + back.slice(back.indexOf('C')) + slide(NOTCH, w) + chest + leg + slide(HEAD, w, e);
}
function setCat(path, w) {
  path.setAttribute('d', cat(w));
  path.w = w;
}
/* runs a value to its target from wherever it is, so a change of mind never jumps */
function run(on, set, from, to, ms) {
  cancelAnimationFrame(on.raf);
  if (still) return set(to);
  const start = performance.now();
  const step = now => {
    const p = Math.min(1, Math.max(0, now - start) / ms);
    set(from + (to - from) * (1 - (1 - p) ** 4));
    if (p < 1) on.raf = requestAnimationFrame(step);
  };
  on.raf = requestAnimationFrame(step);
}
const stretch = (path, to, ms) => run(path, w => setCat(path, w), path.w ?? 0, to, ms);

/* First screen: seven photographs of the same arm. It passes through every one on its way. */
const reach = $('.reach'), wall = $('.wall'), frames = $$('picture', wall);
const DEG = [-90, -50, 0, 33, 50, 72, 90], LAST = DEG.length - 1;
let at = still ? LAST : 0, goal = at, timer = 0, held = !still;
function show(i) {
  frames[at].classList.remove('on');
  at = i;
  frames[at].classList.add('on');
  reach.classList.toggle('done', i === LAST);
  wall.setAttribute('aria-valuenow', i);
  wall.setAttribute('aria-valuetext', i === 0 ? 'abajo' : i === LAST ? 'arriba del todo' : `marca ${i} de ${LAST}`);
}
function go(i, pace = () => 70) {
  goal = Math.max(0, Math.min(LAST, i));
  if (still) return show(goal);
  if (timer) return;
  const step = () => {
    timer = 0;
    if (at === goal) return;
    show(at + Math.sign(goal - at));
    timer = setTimeout(step, pace(at));
  };
  step();
}
/* the mark the pointer asks for, by its angle from the shoulder in the photograph */
function pointed(e) {
  const box = wall.getBoundingClientRect(), wide = innerWidth >= 1000;
  const [w, h, shoulderX, shoulderY] = wide ? [1536, 1114, 960, 610] : [900, 980, 404, 590];
  const scale = Math.max(box.width / w, box.height / h);
  const x = e.clientX - box.left - (box.width - w * scale) / 2 - shoulderX * scale;
  const y = shoulderY * scale - (e.clientY - box.top);
  if (wide && x < -170 * scale) return LAST;
  const deg = Math.atan2(y, Math.max(x, 1)) * 180 / Math.PI;
  return DEG.reduce((best, d, n) => Math.abs(d - deg) < Math.abs(DEG[best] - deg) ? n : best, 0);
}
wall.addEventListener('pointermove', e => { if (!held && (e.pointerType === 'mouse' || e.buttons)) go(pointed(e)); });
wall.addEventListener('pointerdown', e => { held = false; go(pointed(e)); });
wall.addEventListener('pointerleave', e => { if (!held && e.pointerType === 'mouse') go(LAST); });
wall.addEventListener('keydown', e => {
  const to = { ArrowUp: goal + 1, ArrowRight: goal + 1, ArrowDown: goal - 1, ArrowLeft: goal - 1, Home: 0, End: LAST }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  held = false;
  go(to);
});
if (still) frames[0].classList.remove('on');
show(at);
if (!still) Promise.all(frames.map(f => $('img', f).decode().catch(() => {}))).then(() => setTimeout(() => {
  if (!held) return;
  go(LAST, n => [0, 130, 210, 150, 150, 230, 0][n]);
  setTimeout(() => { held = false; }, 1200);
}, 450));

/* Only the page's own links glide; the wheel, the keyboard and the back button land at once. */
if (!still) {
  const root = document.documentElement;
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', () => { root.style.scrollBehavior = 'smooth'; }));
  addEventListener('scrollend', () => { root.style.scrollBehavior = ''; });
}

/* Titles, cats and the closing logo, when they come into view. */
/* The cat over the days goes to the chosen one: the paws reach as far as a stretch allows, then the hind legs follow.
   It turns round to go back. With no day chosen it stays on Monday, stretching. */
const long = $('.long'), body = $('path', long), days = $$('.days .mark');
let x = 0, dir = 1, trip = 0;
const place = v => { x = v; long.style.translate = `${v}px`; };
const turn = to => { dir = to; long.style.scale = `${to} 1`; };
function goTo(day) {
  const box = $('.days').getBoundingClientRect(), u = long.clientHeight / 996, mine = ++trip, slack = 14;
  const fits = v => Math.max(-slack, Math.min(box.width - 1080 * u + slack, v));
  const d = day?.getBoundingClientRect(), centre = day ? d.left + d.width / 2 - box.left : 0;
  /* its face ends over the day, looking the way it came */
  const right = fits(centre - 740 * u), left = fits(centre - 340 * u);
  const end = !day ? 0 : x < right ? right : x > left ? left : x, way = Math.abs(end - x) < 1 ? dir : Math.sign(end - x), rest = day ? 0 : MOST;
  if (still) { place(end); turn(day ? way : 1); setCat(body, rest); return; }
  const move = (toX, toW, ms) => new Promise(done => {
    const x0 = x, w0 = body.w ?? 0;
    run(long, p => { place(x0 + (toX - x0) * p); setCat(body, w0 + (toW - w0) * p); if (p === 1) done(); }, 0, 1, ms);
  });
  const face = async to => {
    if (to === dir) return;
    if (body.w > 1) await move(x + dir * body.w * u, 0, 220);
    if (mine === trip) turn(to);
  };
  (async () => {
    await face(way);
    while (mine === trip && way * (end - x) > 1) {
      const w = body.w ?? 0, by = Math.min(MOST * u, way * (end - x));
      await move(x, Math.max(w, by / u), 320);
      if (mine === trip) await move(x + way * by, Math.max(0, body.w - by / u), 280);
    }
    if (mine === trip) await face(day ? way : 1);
    if (mine === trip) move(end, rest, 420);
  })();
}
const settle = () => goTo(days.find(d => $('input', d).checked));
days.forEach(d => d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') goTo(d); }));
$('.days').addEventListener('pointerleave', () => settle());
$('.days').addEventListener('change', () => settle());
addEventListener('resize', settle);

const seen = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
  if (target.matches('.giant')) return stretch($('[data-cat]', target), isIntersecting ? MOST : 0, 1300);
  if (target === long) return isIntersecting && settle();
  if (isIntersecting) { target.classList.add('in'); seen.unobserve(target); }
}), { rootMargin: '0px 0px -8% 0px', threshold: .15 });
$$('[data-in], .giant, .long').forEach(e => seen.observe(e));

/* The message: what the visitor chooses is what gets sent. */
const say = $('.say'), which = $('.which'), plan = $('#plan'), chosen = {};
function sentences() {
  const list = ['Hola, quiero reservar un primer turno de evaluación.'];
  if (chosen.sport) list.push(`Quiero volver ${chosen.sport}.`);
  list.push(chosen.day ? `Puedo el ${chosen.day}.` : 'Puedo de lunes a sábado.');
  if (chosen.pay === 'particular') list.push('Voy de forma particular.');
  if (chosen.pay === 'obra social') list.push(plan.value.trim() ? `Tengo ${plan.value.trim()}.` : 'Tengo obra social.');
  return list;
}
let before = sentences();
function write() {
  const now = sentences();
  say.replaceChildren(...now.flatMap(text => {
    const s = document.createElement('span');
    s.textContent = text;
    if (!before.includes(text)) s.className = 'new';
    return [s, ' '];
  }));
  before = now;
  const to = document.body.dataset.whatsapp.replace(/\D/g, '');
  $$('[data-wa]').forEach(a => { a.href = `https://wa.me/${to}?text=${encodeURIComponent(now.join(' '))}`; });
}
const shots = $$('.field picture'), facts = $$('.facts p');
document.addEventListener('change', e => {
  const { name, value, dataset } = e.target;
  if (!name) return;
  if (name === 'sport') {
    const i = +dataset.i;
    shots.forEach((s, n) => {
      s.classList.toggle('was', s.classList.contains('on') && n !== i);
      s.classList.toggle('on', n === i);
    });
    facts.forEach((f, n) => f.classList.toggle('on', n === i));
  }
  if (name === 'pay') which.classList.toggle('open', value === 'obra social');
  chosen[name] = value;
  write();
});
/* The sport already on show enters the message when it is tapped, and its strip is stuck again. */
$$('.sport input').forEach(input => input.addEventListener('click', () => {
  if (!still) input.nextElementSibling.animate({ scale: ['.72 1', '1 1'] }, { duration: 640, easing: 'cubic-bezier(.16, 1, .3, 1)' });
  if (chosen.sport === input.value) return;
  chosen.sport = input.value;
  write();
}));
plan.addEventListener('input', write);
write();
})();
