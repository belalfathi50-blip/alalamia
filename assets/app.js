{
const $ = id => document.getElementById(id);
const IMG = 'assets/img/';
const ico = i => `<svg class="ico" aria-hidden="true"><use href="#${i}"/></svg>`;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d } catch { return d } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
const keys = Object.keys(S);
const find = (k, n) => S[k]?.rows.find(r => r[0] === n);
const price = id => { const p = PRICES[id]; return p ? `يبدأ من <b>${p[0].toLocaleString('en-US')}</b> جنيه${p[1] ? ' ' + p[1] : ''}` : id.startsWith('signs|') ? 'السعر بعد المعاينة' : 'السعر حسب المطلوب' };
const LBL = { hot: '<span class="lbl star">★ ابدأ بيه</span>', new: '<span class="lbl new">جديد</span>' };
$('yr').textContent = new Date().getFullYear();

// ===== الشريط المتحرك =====
const tick = keys.flatMap((k, i) => [`<span class="${i % 2 ? 'g' : ''}">${S[k].t}</span>`]).join('') + '<span>خدمة 24 ساعة</span>';
$('tickTr').innerHTML = tick.repeat(4);

// ===== الأقسام والخدمات =====
$('ctiles').innerHTML = keys.map((k, i) => { const s = S[k]; return `<a style="--i:${i}" class="ctile${s.img ? '' : ' np'}" href="#c-${k}">${s.img ? `<img src="${IMG + s.img}.webp" alt="" loading="lazy">` : `<svg class="big" aria-hidden="true"><use href="#${s.ic}"/></svg>`}<i class="no">${i + 1}</i><b>${s.t}</b><small>${s.d}</small></a>` }).join('');
$('tabs').innerHTML = keys.map(k => `<a class="tab" href="#c-${k}" data-k="${k}">${S[k].t}</a>`).join('');
$('cats').innerHTML = keys.map(k => { const s = S[k]; return `<div class="cat" id="c-${k}" data-k="${k}"><div class="chd"><div class="cic">${ico(s.ic)}</div><div><h3>${s.t}</h3><p>${s.d}</p></div></div><div class="items${ART[`${k}|${s.rows[0][0]}`] ? ' ar' : ''}">${s.rows.map(([n, d, t]) => `<div class="it" data-id="${k}|${n}" data-s="${(n + ' ' + d + ' ' + s.t).toLowerCase()}">${ART[`${k}|${n}`] || ''}<div class="tx"><h4>${n}${t ? LBL[t] : ''}</h4><div class="sb">${d}</div><div class="prc${PRICES[`${k}|${n}`] ? '' : ' q'}">${price(`${k}|${n}`)}</div></div><button class="add" type="button"></button></div>`).join('')}</div>${PNOTE[k] ? `<p class="pn">${PNOTE[k]}</p>` : ''}</div>` }).join('');

// ===== الطلب =====
let cart = load('alm_cart', []).filter(id => find(...id.split('|')));
const has = id => cart.includes(id);
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 1700) }
function sync() {
  store('alm_cart', cart);
  $('cbar').classList.toggle('on', cart.length > 0); document.body.classList.toggle('hascart', cart.length > 0);
  $('cbN').textContent = cart.length;
  document.querySelectorAll('.it').forEach(el => { const on = has(el.dataset.id), b = el.querySelector('.add'); b.classList.toggle('done', on); b.innerHTML = ico(on ? 'i-check' : 'i-plus'); b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'شيل ' : 'أضف ') + el.dataset.id.split('|')[1]) });
  $('cCnt').textContent = cart.length ? 'الخدمات اللي اخترتها' : 'ابعت طلبك من غير اختيار، أو اختار من منيو الخدمات';
  $('cList').innerHTML = cart.map((id, i) => `<div class="ci"><div class="tx"><b>${id.split('|')[1]}</b><small>${S[id.split('|')[0]].t} · ${price(id).replace(/<\/?b>/g, '')}</small></div><button class="xbtn" data-rm="${i}" aria-label="شيل ${id.split('|')[1]}">${ico('i-x')}</button></div>`).join('') || '<a class="btn btn-line full" style="margin-top:0" href="#services" data-close>اختار من منيو الخدمات</a>';
  drawPack();
}
function toggle(id) { const on = has(id); cart = on ? cart.filter(x => x !== id) : [...cart, id]; sync(); toast(on ? 'اتشالت من طلبك' : `✓ ${id.split('|')[1]} اتضافت لطلبك`) }
$('cats').addEventListener('click', e => { const it = e.target.closest('.it'); if (it) toggle(it.dataset.id) });

// ===== الترشيح حسب النشاط =====
let pk = 0;
function drawPack() {
  const [, t, d, ls] = PACKS[pk], ids = ls.map(l => l.join('|')), all = ids.every(has);
  $('bchips').innerHTML = PACKS.map((p, i) => `<button type="button" class="${i === pk ? 'on' : ''}" aria-pressed="${i === pk}" data-p="${i}">${p[0]}</button>`).join('');
  $('bcard').innerHTML = `<h4>${t}</h4><p class="note" style="font-size:1rem;margin-top:6px">${d}</p><ul class="bln">${ls.map(([k, n]) => `<li><span>${n}</span><small>${S[k].t}</small></li>`).join('')}</ul><button type="button" class="btn ${all ? 'btn-line' : 'btn-gold'} full" id="pAdd" style="margin-top:0">${all ? 'اتضافوا — كمّل الطلب' : 'ضيفهم كلهم لطلبي'}</button>`;
}
$('bchips').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { pk = +b.dataset.p; drawPack(); $('bchips').children[pk].focus({ preventScroll: true }) } });
$('bcard').addEventListener('click', e => { if (!e.target.closest('#pAdd')) return; const ids = PACKS[pk][3].map(l => l.join('|')); $('fType').value = PACKS[pk][0]; keep(); if (ids.every(has)) return openCart(); cart = [...new Set([...cart, ...ids])]; sync(); toast('✓ الخدمات اتضافت لطلبك') });

// ===== نموذج عرض السعر =====
const FIELDS = ['fName', 'fBiz', 'fType', 'fNote'];
$('fType').innerHTML = PACKS.map(p => `<option>${p[0]}</option>`).join('') + '<option>نشاط تاني</option>';
const saved = load('alm_info', {}); FIELDS.forEach(f => { if (saved[f]) $(f).value = saved[f] });
function keep() { store('alm_info', Object.fromEntries(FIELDS.map(f => [f, $(f).value]))) }
FIELDS.forEach(f => $(f).addEventListener('input', () => { $(f).classList.remove('bad'); keep() }));
const lock = () => { document.documentElement.style.overflow = document.querySelector('.ov.on,.drawer.on') ? 'hidden' : '' };
let back;
function openCart() { back = document.activeElement; $('cartOv').classList.add('on'); lock() }
function closeCart() { $('cartOv').classList.remove('on'); lock(); back?.focus({ preventScroll: true }) }
$('cbar').onclick = openCart;
document.querySelectorAll('[data-order]').forEach(b => b.addEventListener('click', openCart));
$('cartOv').addEventListener('click', e => { const r = e.target.closest('[data-rm]'); if (r) { cart.splice(+r.dataset.rm, 1); sync() } else if (e.target.closest('[data-close]')) closeCart() });
$('send').addEventListener('click', e => {
  const bad = ['fName', 'fBiz'].filter(f => !$(f).value.trim());
  ['fName', 'fBiz'].forEach(f => $(f).classList.toggle('bad', bad.includes(f)));
  if (bad.length) { e.preventDefault(); $(bad[0]).focus(); toast('اكتب الاسم واسم المشروع'); return }
  const v = f => $(f).value.trim();
  const L = ['السلام عليكم، عايز عرض سعر من العالمية', '', `الاسم: ${v('fName')}`, `المشروع: ${v('fBiz')}`, `النشاط: ${v('fType')}`];
  if (cart.length) L.push('', '*الخدمات المطلوبة:*', ...cart.map(id => '• ' + id.split('|')[1]));
  if (v('fNote')) L.push('', `تفاصيل: ${v('fNote')}`);
  $('send').href = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(L.join('\n'))}`;
});

// ===== الأعمال =====
let cur = 'الكل';
const types = ['الكل', ...new Set(WORKS.map(w => w[2]))];
function drawWorks() {
  $('flt').innerHTML = types.map(t => `<button type="button" aria-pressed="${t === cur}">${t}</button>`).join('');
  $('gal').innerHTML = WORKS.map((w, i) => cur === 'الكل' || w[2] === cur ? `<figure><button type="button" data-w="${i}" class="${/logo/.test(w[0]) ? 'fit' : 'top'}"><img src="${IMG + w[0]}" alt="" loading="lazy"><span>${w[1]}<small>${w[2]}</small></span></button></figure>` : '').join('');
}
drawWorks();
$('flt').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cur = b.textContent; drawWorks() } });
$('gal').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b) return; const w = WORKS[b.dataset.w]; $('dlgimg').src = IMG + (w[3] || w[0]); $('dlgimg').alt = $('dlgcap').textContent = w[1]; $('dlg').showModal() });
$('dlgx').onclick = () => $('dlg').close();
$('dlg').addEventListener('click', e => { if (e.target === $('dlg')) $('dlg').close() });

// ===== البوسترات =====
let pc = 'الكل';
const clients = ['الكل', ...new Set([...POSTERS.slice(1), POSTERS[0]].map(p => p[2]).sort((a, b) => (a === 'عمو لطفي') - (b === 'عمو لطفي')))];
function drawPosters() {
  $('pflt').innerHTML = clients.map(c => `<button type="button" aria-pressed="${c === pc}">${c}</button>`).join('');
  $('prow').innerHTML = POSTERS.map((p, i) => pc === 'الكل' || p[2] === pc ? `<button type="button" data-i="${i}" style="aspect-ratio:${p[3]}/560"><img src="assets/posters/${p[0]}-t.webp" alt="بوستر ${p[2]}: ${p[1]}" width="${p[3]}" height="560" loading="lazy"></button>` : '').join('');
  $('prow').scrollLeft = 0;
}
drawPosters();
$('pflt').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pc = b.textContent; drawPosters() } });
$('prow').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const p = POSTERS[b.dataset.i]; $('dlgimg').src = `assets/posters/${p[0]}.webp`; $('dlgimg').alt = $('dlgcap').textContent = `${p[2]}: ${p[1]}`; $('dlg').showModal() });
$('sgImg').onclick = () => { $('dlgimg').src = IMG + 'signs-poles.webp'; $('dlgimg').alt = $('dlgcap').textContent = 'يفط على عواميد النور'; $('dlg').showModal() };
const slide = d => $('prow').scrollBy({ left: d * Math.min(innerWidth * .8, 760), behavior: 'smooth' });
$('pNext').onclick = () => slide(-1); $('pPrev').onclick = () => slide(1);

// ===== البحث والتابات =====
function filter(q) { q = q.trim().toLowerCase(); let any = false; document.querySelectorAll('.cat').forEach(c => { let hit = 0; c.querySelectorAll('.it').forEach(r => { const ok = r.dataset.s.includes(q); r.style.display = ok ? '' : 'none'; hit += ok }); c.style.display = hit ? '' : 'none'; any ||= hit > 0 }); $('empty').style.display = any ? 'none' : 'block' }
$('q').addEventListener('input', e => filter(e.target.value));
const tabs = [...document.querySelectorAll('.tab')];
const setTab = k => tabs.forEach(t => { const on = t.dataset.k === k; t.classList.toggle('on', on); if (on) { const p = t.parentElement; p.scrollTo({ left: t.offsetLeft - p.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' }) } });
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setTab(e.target.dataset.k)), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('.cat').forEach(c => spy.observe(c));
tabs.forEach(t => t.addEventListener('click', () => { $('q').value = ''; filter('') }));

// ===== الهيدر والقائمة =====
const onScroll = () => $('hdr').classList.toggle('solid', scrollY > 30); addEventListener('scroll', onScroll, { passive: true }); onScroll();
const dr = $('drawer'), drawer = on => { dr.classList.toggle('on', on); dr.setAttribute('aria-hidden', !on); lock() };
$('burger').onclick = () => drawer(true);
dr.addEventListener('click', e => { if (e.target.closest('[data-dclose]')) drawer(false) });
addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); drawer(false) } });

// ===== التثبيت كتطبيق =====
let inst; addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst = e });
$('dlBtn').onclick = async () => {
  if (inst) { inst.prompt(); inst = null; return }
  const ios = /iphone|ipad/i.test(navigator.userAgent);
  $('isteps').innerHTML = (ios ? ['افتح الموقع من <b>Safari</b>', 'دوس على زرار <b>المشاركة</b>', 'اختار <b>إضافة إلى الشاشة الرئيسية</b>'] : ['افتح الموقع من <b>Chrome</b>', 'دوس على القائمة <b>⋮</b>', 'اختار <b>تثبيت التطبيق</b> أو <b>إضافة للشاشة الرئيسية</b>']).map((t, i) => `<div class="r"><i>${i + 1}</i><span>${t}</span></div>`).join('');
  $('isteps').classList.add('on');
};
if ('serviceWorker' in navigator && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
// ===== الكلمة المتغيرة والحركة =====
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm) {
  const words = ['لشركتك', 'لمحلك', 'لعيادتك', 'لبراندك', 'لمعرضك', 'لمطعمك']; let w = 0; const rot = $('rot');
  setInterval(() => { if (document.hidden) return; rot.classList.add('sw'); setTimeout(() => { rot.textContent = words[w = (w + 1) % words.length]; rot.classList.remove('sw') }, 340) }, 2600);
  const up = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); up.unobserve(e.target); setTimeout(() => e.target.classList.remove('up', 'in'), 900) } }));
  document.querySelectorAll('.sh,.wg,.cl,.sg>div,.stp li,.why li,.app,.sc').forEach(e => { e.classList.add('up'); up.observe(e) });
  document.querySelectorAll('.art').forEach(s => [...s.children].forEach((c, k) => c.style.setProperty('--n', k)));
  const play = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.replace('pre', 'play'); play.unobserve(e.target); setTimeout(() => e.target.classList.remove('play'), 3200) } }), { threshold: .2 });
  document.querySelectorAll('.ctile,.ar .it').forEach(e => { e.classList.add('pre'); play.observe(e) });
  // الحركة تقف لما القسم يخرج من الشاشة، توفير للبطارية
  const vis = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('still', !e.isIntersecting)));
  document.querySelectorAll('.hero,.bro,.sg,.ctiles,.stp,.on24').forEach(e => vis.observe(e));
  // البوسترات تتقلب لوحدها لحد ما الزائر يلمسها
  let auto = true, seen = false; const row = $('prow');
  ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(v => $('posters').addEventListener(v, () => { auto = false }, { passive: true }));
  new IntersectionObserver(es => { seen = es[0].isIntersecting }, { threshold: .4 }).observe(row);
  setInterval(() => { if (!auto || !seen || document.hidden || $('dlg').open) return; const end = -row.scrollLeft + row.clientWidth >= row.scrollWidth - 20; end ? row.scrollTo({ left: 0, behavior: 'smooth' }) : row.scrollBy({ left: -(row.querySelector('button').offsetWidth + 18), behavior: 'smooth' }) }, 3000);
}
sync();
}

// ===== عدد الزيارات =====
// الزيارة تتحسب مرة واحدة في الجلسة. من غير خدمة عد العداد يفضل على صفر، ولو الخدمة وقعت بيختفي
{
  const box = document.getElementById('vis'), odo = document.getElementById('odo');
  const show = n => {
    const d = String(n).padStart(5, '0');
    if (odo.children.length !== d.length) odo.innerHTML = [...d].map(() => '<i><u>0\n1\n2\n3\n4\n5\n6\n7\n8\n9</u></i>').join('');
    box.setAttribute('aria-label', `${n} زيارة للموقع`);
    setTimeout(() => [...odo.children].forEach((e, k) => { e.firstChild.style.transform = `translateY(${-10 * d[k]}%)` }), 60);
  };
  show(0);
  if (VISITS.hit && location.hostname === VISITS.host) { // يعد على اللينك العام بس
    let seen; try { seen = sessionStorage.getItem('alm_v') } catch {}
    fetch(seen ? VISITS.get : VISITS.hit).then(r => r.ok ? r.json() : null).then(d => {
      const n = Number(d && (d.value ?? d.count)); if (!(n > 0)) throw Error('no count');
      try { sessionStorage.setItem('alm_v', '1') } catch {}
      show(n);
    }).catch(() => { box.hidden = true });
  }
}
