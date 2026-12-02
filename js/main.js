const LOGO = "assets/logo.png";
document.querySelectorAll('[data-logo]').forEach(i => i.src = LOGO);
document.documentElement.classList.add('js');
const rm = matchMedia('(prefers-reduced-motion:reduce)').matches, hov = matchMedia('(hover:hover)').matches;
const $ = id => document.getElementById(id);

/* curated saree photography */
const P = [
  ['Kanchipuram Temple Silk', 'Silk', 'assets/saree-wine-kanchipuram.jpg', 'Deep Wine & Antique Zari'],
  ['Banarasi Zari Brocade', 'Silk', 'assets/saree-navy-banarasi.jpg', 'Midnight Navy & Sand Zari'],
  ['Handloom Soft Cotton', 'Cotton', 'assets/saree-taupe-cotton.jpg', 'Warm Taupe & Ivory Border'],
  ['Artisan Linen Drape', 'Linen', 'assets/saree-sand-linen.jpg', 'Cream Sand & Wine Selvedge'],
  ['Bridal Heritage Wine', 'Bridal', 'assets/saree-wine-drape.jpg', 'Lustrous Wine & Gold Zari'],
  ['Slate Tussar Weave', 'Silk', 'assets/saree-slate-tussar.jpg', 'Slate Navy & Sand Stripes'],
  ['Charcoal Temple Silk', 'Bridal', 'assets/saree-ink-gold.jpg', 'Ink Black & Temple Zari'],
  ['Evening Linen Edit', 'Linen', 'assets/atelier-story.jpg', 'Curated Handloom Stack']
];
const imgUrl = i => `url("${P[i % P.length][2]}")`;

/* marquee */
const row = ['Kanchipuram silk', 'Banarasi', 'Soft cotton', 'Linen', 'Tussar', 'Bridal', 'Festive', 'Everyday'].map(w => `<span>${w}</span><i>✦</i>`).join('');
$('mt').innerHTML = row + row;

/* collections: sticky stacking cards (strict palette) */
const C = [
  ['Kanchipuram silk', 'Temple borders, rich zari and a weight that drapes beautifully.', 0, '#4d0e2a', '#e5ded4', '₹12,500'],
  ['Banarasi brocade', 'Woven floral motifs with an understated evening glow.', 1, '#282d4a', '#e5ded4', '₹8,500'],
  ['Soft cotton', 'Breathable handloom weaves for effortless everyday grace.', 2, '#202020', '#e5ded4', '₹2,400'],
  ['Handloom linen', 'Cool, crisp and structured from morning light to dusk.', 3, '#92806c', '#202020', '₹3,200'],
  ['Bridal heritage', 'Heirloom statement drapes crafted for the day you remember.', 6, '#ddd0bd', '#4d0e2a', '₹18,000']
];
$('stk').innerHTML = C.map((c, i) => `<article class="stk" style="--k:${i};--bgc:${c[3]};--fgc:${c[4]}"><div class="row g-4"><div class="col-md-6 c-t d-flex flex-column justify-content-between"><div><span class="n">0${i + 1} / 05</span><h3>${c[0]}</h3><p>${c[1]}</p></div><div class="stk-foot"><div class="stk-rate"><small>Starting from</small><strong>${c[5]}</strong></div><a class="go" href="#visit">Enquire <i>→</i></a></div></div><div class="col-md-6 c-i"><div class="ph" style="background-image:url('${P[c[2]][2]}')"></div></div></div><div class="dim"></div></article>`).join('');
const cards = [...document.querySelectorAll('.stk')];

/* lookbook: 3-column bento collage with interactive weave filter */
const galGrid = $('galGrid');
const cur = $('cur'), curLbl = cur ? cur.querySelector('.cur-label') : null;
if (cur && hov && matchMedia('(pointer:fine)').matches && !rm) {
  document.body.classList.add('has-cur');
  const setCur = (label, isLink) => {
    cur.classList.toggle('has-label', !!label);
    cur.classList.toggle('is-link', !label && !!isLink);
    if (curLbl && curLbl.textContent !== label) curLbl.textContent = label;
  };
  addEventListener('pointermove', e => {
    cur.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
    cur.classList.add('vis');
    const t = e.target;
    if (t.closest('.pc')) setCur('View drape', false);
    else if (t.closest('a,button')) setCur('', true);
    else if (t.closest('.stk')) setCur('Explore', false);
    else if (t.closest('.portrait')) setCur('Atelier', false);
    else setCur('', false);
  }, { passive: true });
  document.addEventListener('mouseleave', () => cur.classList.remove('vis'));
  addEventListener('blur', () => cur.classList.remove('vis'));
}

const renderLookbook = (filter = 'All', immediate = false) => {
  const list = P.map((p, idx) => ({ p, idx })).filter(({ p }) => filter === 'All' || p[1] === filter);
  galGrid.classList.toggle('is-filtered', filter !== 'All');
  galGrid.innerHTML = list.map(({ p, idx }) => `<figure class="pc${immediate ? ' in' : ''}" data-k="${idx}"><div class="ph-wrap"><div class="ph" style="background-image:url('${p[2]}')"></div></div><figcaption><div><span class="pc-title">${p[0]}</span><span class="pc-sub">${p[3]}</span></div><span class="pc-pill">${p[1]}</span></figcaption></figure>`).join('');
  if (!immediate && typeof io !== 'undefined') galGrid.querySelectorAll('.pc').forEach(el => io.observe(el));
};

/* modal */
const DESC = {
  Silk: 'A richly woven pure silk with a soft lustre, crisp temple border, and graceful fall.',
  Cotton: 'A light, breathable handloom cotton weave that stays poised through warm days.',
  Linen: 'Cool, textured handloom linen with an effortless, modern drape and woven selvedge.',
  Bridal: 'An heirloom statement drape with intricate zari work, curated for milestone celebrations.'
};
const mEl = $('m');
const openPiece = k => {
  const p = P[k];
  $('mimg').style.backgroundImage = imgUrl(k);
  $('mfab').textContent = p[1] + ' • ' + p[3];
  $('mtit').textContent = p[0];
  $('mdesc').textContent = DESC[p[1]];
  $('mchips').innerHTML = ['Weave: ' + p[1], 'Finish: ' + p[3], 'Blouse piece: Included', 'Care: Dry clean recommended'].map(t => `<span>${t}</span>`).join('');
  $('mwa').href = 'https://wa.me/91XXXXXXXXXX?text=' + encodeURIComponent("Hi Oruthoodu, I'd like to enquire about " + p[0] + '.');
  if (window.bootstrap) bootstrap.Modal.getOrCreateInstance(mEl).show();
};
galGrid.addEventListener('click', e => { const f = e.target.closest('.pc'); if (f) openPiece(+f.dataset.k) });

$('gfilters').addEventListener('click', e => {
  const b = e.target.closest('.gf'); if (!b) return;
  $('gfilters').querySelectorAll('.gf').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  renderLookbook(b.dataset.filter, true);
});

/* occasions: Bootstrap editorial accordion */
const O = [
  ['Weddings', 'Heavy Kanchipuram and heirloom zari drapes that photograph effortlessly from the morning rituals to the evening reception.', 4, 'Heirloom Silks', ['Kanchipuram', 'Pure Zari', 'Bridal Edit']],
  ['Festivals', 'Deep wine and midnight-navy tones in lightweight weaves built for long hours of pooja, visiting and celebration.', 0, 'Festive Edit', ['Banarasi', 'Antique Zari', 'Rich Hues']],
  ['Work & Formal', 'Structured tussar silks and crisp cottons that stay composed from your first meeting to dinner.', 5, 'Tailored Drapes', ['Tussar Silk', 'Crisp Borders', 'Breathable']],
  ['Everyday Grace', 'Soft, airy handloom cottons and linens you can reach for effortlessly any day of the week.', 2, 'Daily Wear', ['Soft Cotton', 'Handloom Linen', 'Featherlight']],
  ['Gifting', 'Wrapped in keepsake cloth with personalised colour and fabric guidance for someone you love.', 7, 'Keepsake Wrap', ['Gift Wrapped', 'Video Preview', 'Custom Note']]
];
$('acc').innerHTML = O.map((o, i) => `<div class="accordion-item${i ? '' : ' act'}"><h3 class="accordion-header"><button class="accordion-button${i ? ' collapsed' : ''}" type="button" data-bs-toggle="collapse" data-bs-target="#o${i}" aria-expanded="${i ? 'false' : 'true'}"><span class="idx">0${i + 1}</span><span>${o[0]}</span><span class="occ-tag">${o[3]}</span></button></h3><div id="o${i}" class="accordion-collapse collapse${i ? '' : ' show'}" data-bs-parent="#acc"><div class="accordion-body"><div class="row align-items-center g-4"><div class="col-md-7"><p>${o[1]}</p><div class="occ-meta">${o[4].map(t => `<span>${t}</span>`).join('')}</div><a class="go" href="#visit">Ask for this edit <i>→</i></a></div><div class="col-md-5"><div class="ph" style="background-image:url('${P[o[2]][2]}')"></div></div></div></div></div></div>`).join('');
$('acc').addEventListener('show.bs.collapse', e => e.target.closest('.accordion-item').classList.add('act'));
$('acc').addEventListener('hide.bs.collapse', e => e.target.closest('.accordion-item').classList.remove('act'));

/* preloader */
const pre = $('pre'); document.body.style.overflow = 'hidden';
const go = () => {
  if (document.body.classList.contains('ready')) return;
  document.body.classList.add('ready');
  pre.classList.add('done');
  document.body.style.overflow = '';
  setTimeout(() => pre.remove(), 1250);
};
Promise.all([new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r)), new Promise(r => setTimeout(r, rm ? 200 : 1550))]).then(go);
setTimeout(go, 4500);

/* section starts: split headings, pill eyebrows, section-wide scroll reveal */
document.querySelectorAll('h2').forEach(h => { if (h.closest('.modal')) return; const ns = [...h.childNodes]; h.textContent = ''; let n = 0; ns.forEach(x => { const t = x.nodeType === 3 ? h : x.cloneNode(false); if (t !== h) h.appendChild(t); x.textContent.split(/(\s+)/).forEach(s => { if (!s.trim()) { t.append(s); return } const w = document.createElement('span'); w.className = 'w'; w.innerHTML = `<span style="--i:${n++}">${s}</span>`; t.append(w) }) }) });
const L = ['Our story', 'Collections', 'Lookbook', 'Occasions', 'Kind words'];
document.querySelectorAll('section.sheet:not(.order-sheet)').forEach((s, i) => {
  const d = document.createElement('div');
  d.className = 'eb';
  d.setAttribute('data-r', '');
  d.innerHTML = `<span class="dot" aria-hidden="true"></span><span>${L[i]}</span>`;
  s.querySelector('.container').prepend(d);
});
document.querySelectorAll('.head .head-sub, .head > p.muted, .head .gal-filters, .stk .c-t, .stk .c-i, #acc .accordion-item').forEach(el => el.setAttribute('data-r', ''));
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const el = e.target; io.unobserve(el); const sib = [...el.parentElement.children], dr = el.hasAttribute('data-r'), i = dr ? sib.filter(c => c.hasAttribute('data-r')).indexOf(el) : sib.indexOf(el) % 4; setTimeout(() => { el.classList.add('in'); if (dr) setTimeout(() => el.removeAttribute('data-r'), 2500) }, Math.min(i, 5) * 90) }), { threshold: .08, rootMargin: '0px 0px -4% 0px' });
renderLookbook('All', false);
document.querySelectorAll('[data-r],.pc,h2').forEach(el => io.observe(el));

/* header */
const nav = $('nav'); let ly = 0;
addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('solid', y > 40); nav.classList.toggle('hide', y > ly && y > 300); ly = y }, { passive: true });

/* scroll-linked effects: progress bar, hero fade, card stacking */
const sp = document.createElement('div'); sp.id = 'sp'; document.body.append(sp);
const hw = document.querySelector('.hero .wrap'); let tk = 0;
const upd = () => {
  tk = 0; const h = innerHeight;
  sp.style.transform = 'scaleX(' + scrollY / Math.max(1, document.documentElement.scrollHeight - h) + ')';
  if (scrollY < h * 1.2) { const p = Math.min(1, scrollY / h); hw.style.opacity = 1 - p * 1.1; hw.style.scale = 1 - p * .08 }
  cards.forEach((c, i) => { const n = cards[i + 1]; if (!n) return; const d = n.getBoundingClientRect().top - (92 + 14 * i), t = Math.min(1, Math.max(0, 1 - d / c.offsetHeight)); c.style.transform = 'scale(' + (1 - t * .05) + ')'; c.lastElementChild.style.opacity = t * .5 });
};
addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(upd) }, { passive: true }); addEventListener('resize', upd); upd();
