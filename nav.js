/* Shared header + footer for lesson pages. Add a lesson: add one entry to LESSONS. */
(() => {
const LESSONS = [
  { sym: 'ζ', en: { t: 'Riemann zeta — a lesson', h: 'Riemann zeta_ a lesson-english.html' },
              hy: { t: 'Ռիմանի զետա ֆունկցիա՝ դաս', h: 'Ռիմանի զետա ֆունկցիա՝ դաս.html' } },
  { sym: 'ℓ²', en: { t: 'The Invariant Subspace Problem on ℓ²', h: 'invariant_subspace_l2_complete-v8.html' },
               hy: { t: 'Ինվարիանտ ենթատարածության խնդիրը ℓ²-ում', h: 'invariant_subspace_l2_complete-v9-hy.html' } },
  { sym: 'Q', en: { t: 'JEPA: why separate encoders see the same world', h: 'jepa-platonic-explorer.html' },
              hy: { t: 'JEPA. ինչու են առանձին կոդավորիչները տեսնում նույն աշխարհը', h: 'jepa-platonic-explorer-hy.html' } },
  { sym: 'E', en: { t: 'Elliptic curves & cryptography', h: 'elliptic-curves-explorer.html' },
              hy: { t: 'Էլիպտիկ կորեր և կրիպտոգրաֆիա', h: 'elliptic-curves-explorer-hy.html' } },
  { sym: 'λ', en: { t: 'Strange attractors & chaos', h: 'strange-attractors.html' },
              hy: { t: 'Տարօրինակ ատրակտորներ և քաոս', h: 'strange-attractors-hy.html' } },
  { sym: 'Σ', en: { t: 'Harmonic series & the leaning block stack', h: 'leaning-block-stack.html' },
              hy: { t: 'Հարմոնիկ շարքը և թեքվող աշտարակը', h: 'leaning-block-stack-hy.html' } }
];
const UI = {
  en: { home: 'All lessons', lessons: 'Lessons', more: 'More lessons', other: 'Հայերեն', you: 'you are here' },
  hy: { home: 'Բոլոր դասերը', lessons: 'Դասեր', more: 'Այլ դասեր', other: 'English', you: 'դու այստեղ ես' }
};
const here = decodeURIComponent(location.pathname.split('/').pop());
let lang = 'en', cur = -1;
LESSONS.forEach((l, i) => ['en', 'hy'].forEach(k => { if (l[k] && l[k].h === here) { lang = k; cur = i; } }));
const other = lang === 'en' ? 'hy' : 'en';
const url = h => encodeURIComponent(h);
const home = `index.html#${lang}`;

const CSS = `
:host{all:initial;display:block;font:500 14px/1.4 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#ecebe6}
*{box-sizing:border-box}
a{color:inherit;text-decoration:none}
.bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px clamp(12px,3vw,32px);
 background:radial-gradient(120% 220% at 0% 0%,#151a3d 0%,#080a18 55%,#04050b 100%);border-bottom:1px solid #262a40;position:relative}
.bar::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:linear-gradient(90deg,transparent,#43d3e0,#a78bfa,#ff4f9a,transparent);opacity:.7}
.brand{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px;white-space:nowrap}
.brand i{font:italic 700 24px "STIX Two Text",Georgia,serif;background:linear-gradient(100deg,#43d3e0,#a78bfa,#ff4f9a);-webkit-background-clip:text;background-clip:text;color:transparent}
.sp{flex:1}
.btn{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 12px;border:1px solid #2f3450;border-radius:9px;background:rgba(255,255,255,.04);color:#ecebe6;font:inherit;cursor:pointer;white-space:nowrap}
.theme{min-width:34px;justify-content:center;font-size:16px;padding:0}
.btn:hover,.btn:focus-visible,.dd[open]>summary{border-color:#43d3e0;outline:none}
.dd{position:relative}.dd>summary{list-style:none}.dd>summary::-webkit-details-marker{display:none}
.menu{position:absolute;right:0;top:calc(100% + 6px);z-index:1000;min-width:min(340px,92vw);padding:6px;border:1px solid #2f3450;border-radius:12px;background:rgba(10,12,26,.96);box-shadow:0 20px 50px -10px rgba(0,0,0,.6)}
.item{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:8px}
.item:hover{background:rgba(67,211,224,.1)}
.item b{flex:none;width:30px;text-align:center;font:italic 700 18px "STIX Two Text",Georgia,serif;color:#43d3e0}
.item.cur{background:rgba(167,139,250,.12)}.item.cur small{color:#ff4f9a;margin-left:auto;font-size:11px;white-space:nowrap}
.foot{padding:clamp(22px,4vw,40px) clamp(12px,3vw,32px);background:radial-gradient(120% 200% at 100% 100%,#1a1438 0%,#080a18 55%,#04050b 100%);border-top:1px solid #262a40}
.foot h4{margin:0 0 14px;font:600 12px Inter,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#9a9caa}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:12px}
.fc{display:flex;align-items:center;gap:12px;padding:14px 16px;border:1px solid #2a2e46;border-radius:12px;background:rgba(255,255,255,.03);transition:border-color .15s,transform .15s}
.fc:hover{border-color:#43d3e0;transform:translateY(-2px)}
.fc b{font:italic 700 26px "STIX Two Text",Georgia,serif;color:#a78bfa;width:38px;text-align:center}
.fc span{font:600 15px/1.4 Inter,"Noto Sans Armenian",system-ui,sans-serif}
.fc.cur{opacity:.55;pointer-events:none}
.links{margin-top:16px;display:flex;gap:16px;flex-wrap:wrap;color:#43d3e0}
@media(max-width:560px){.brand span{display:none}}
`;
const items = LESSONS.map((l, i) => !l[lang] ? '' :
  `<a class="item${i === cur ? ' cur' : ''}" href="${url(l[lang].h)}" lang="${lang}"><b>${l.sym}</b><span>${l[lang].t}</span>${i === cur ? `<small>● ${UI[lang].you}</small>` : ''}</a>`).join('');
const switchHref = cur >= 0 && LESSONS[cur][other] ? url(LESSONS[cur][other].h) : `index.html#${other}`;

function mount(where, html) {
  const host = document.createElement('div');
  host.setAttribute('data-edd-nav', where);
  const r = host.attachShadow({ mode: 'open' });
  r.innerHTML = `<style>${CSS}</style>${html}`;
  where === 'top' ? document.body.prepend(host) : document.body.append(host);
  return r;
}
const top = mount('top', `<header class="bar">
  <a class="brand" href="${home}"><i>ζ</i><span>Learning math with Edd</span></a>
  <div class="sp"></div>
  <a class="btn" href="${home}">⌂ ${UI[lang].home}</a>
  <details class="dd"><summary class="btn">∑ ${UI[lang].lessons} ▾</summary><div class="menu">${items}</div></details>
  <a class="btn" href="${switchHref}" lang="${other}">⇄ ${UI[lang].other}</a>
  <button class="btn theme" type="button"></button>
</header>`);
mount('bottom', `<footer class="foot"><h4>${UI[lang].more}</h4><div class="grid">${
  LESSONS.map((l, i) => !l[lang] ? '' : `<a class="fc${i === cur ? ' cur' : ''}" href="${url(l[lang].h)}"><b>${l.sym}</b><span>${l[lang].t}</span></a>`).join('')
}</div><div class="links"><a href="${home}">⌂ ${UI[lang].home}</a><a href="${switchHref}">⇄ ${UI[lang].other}</a></div></footer>`);

// ---- global theme: localStorage 'edd-mode', default dark ----
const KEY = 'edd-mode', b = document.body, tb = top.querySelector('.theme');
const get = () => { try { return localStorage.getItem(KEY) || 'dark'; } catch (e) { return 'dark'; } };
function setMode(m) {
  const own = document.getElementById(m === 'light' ? 'thL' : 'thD');   // page's own toggle, if any
  if (own) own.click();
  b.dataset.mode = m;
  try { localStorage.setItem(KEY, m); } catch (e) {}
}
const paint = () => { const d = b.dataset.mode !== 'light'; tb.textContent = d ? '☀' : '☾'; tb.title = tb.ariaLabel = d ? 'Light mode' : 'Dark mode'; };
// a page with <html data-edd-theme="light"> has a fixed theme: no toggle, no switching
const fixed = document.documentElement.dataset.eddTheme;
if (fixed) { tb.remove(); } else {
  tb.onclick = () => setMode(b.dataset.mode === 'light' ? 'dark' : 'light');
  new MutationObserver(paint).observe(b, { attributes: true, attributeFilter: ['data-mode'] });
  addEventListener('storage', e => { if (e.key === KEY) setMode(e.newValue || 'dark'); });
  if (b.dataset.mode !== get()) setMode(get());
  paint();
}

const dd = top.querySelector('.dd');
document.addEventListener('click', e => { if (!e.composedPath().includes(dd)) dd.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') dd.open = false; });
})();
