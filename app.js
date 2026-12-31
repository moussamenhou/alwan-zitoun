/* Alwan Zitoun - menu, cart and WhatsApp ordering (demo) */
/* demo: no phone target, no invented prices or delivery fees */

const MENU = [
  {id:'platter', cat:'مشاوي', name:'طبق ألوان الزيتون', desc:'قمرون، كلامار، سمك مشوي، بلح البحر، بطاطا وسلطة', img:'img/hero.jpg'},
  {id:'shrimp',  cat:'مشاوي', name:'قمرون مشوي', desc:'قمرون طازج على الفحم مع الثوم والليمون', img:'img/shrimp.jpg'},
  {id:'calamari',cat:'مشاوي', name:'كلامار مقلي', desc:'حلقات كلامار مقرمشة، كتجي مع مايونيز', img:'img/calamari.jpg'},
  {id:'fish',    cat:'مشاوي', name:'سمك مشوي بالوزن', desc:'سمك اليوم، كتختار من اللي كاين، الثمن للكيلو'},
  {id:'soup',    cat:'مقبلات', name:'سوب دي بيسون', desc:'حسوة سمك بالخضر، كتسخن وتشبع'},
  {id:'salad',   cat:'مقبلات', name:'سلطة مغربية', desc:'طماطم، خيار، بصلة، زيت الزيتون'},
  {id:'grill',   cat:'مقبلات', name:'سلطة مشوية', desc:'فلفل مشوي، طماطم، ثوم'},
  {id:'tacos',   cat:'ساندويتش', name:'تاكوس دي بيسون', desc:'سمك، بطاطا، جبن، صوص خاص', img:'img/tacos.jpg'},
  {id:'tuna',    cat:'ساندويتش', name:'ساندويتش تونة', desc:'تونة، زيتون، خضر، خبز طري'},
  {id:'pizza',   cat:'ساندويتش', name:'بيتزا فروتي دي مير', desc:'قمرون، كلامار، جبن، صلصة طماطم'},
  {id:'tea',     cat:'مشروبات', name:'أتاي بالنعنع', desc:'أتاي مغربي'},
  {id:'juice',   cat:'مشروبات', name:'عصير برتقال', desc:'معصور فالحين'},
  {id:'water',   cat:'مشروبات', name:'ماء معدني', desc:'قنينة 50 سل'},
];

const money = () => '—';
const el = id => document.getElementById(id);
let cart = JSON.parse(localStorage.getItem('alwan_cart') || '{}');
let mode = 'توصيل';

/* ---- menu ---- */
const cats = ['الكل', ...new Set(MENU.map(m => m.cat))];
el('filters').innerHTML = cats.map((c,i)=>`<button class="${i===0?'on':''}" data-cat="${c}">${c}</button>`).join('');
el('grid').innerHTML = MENU.map(m => `
  <article class="dish${m.img ? '' : ' noimg'}" data-cat="${m.cat}">
    ${m.img ? `<img src="${m.img}" alt="${m.name}" loading="lazy">` : ''}
    <div class="body">
      <h3>${m.name}</h3>
      <p>${m.desc}</p>
      <div class="dishfoot">
        <span class="price">${money(m.price)}</span>
        <button class="add" data-add="${m.id}">زيد للسلة</button>
      </div>
    </div>
  </article>`).join('');

el('filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  el('filters').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  const cat = b.dataset.cat;
  el('grid').querySelectorAll('.dish').forEach(d => {
    d.style.display = (cat === 'الكل' || d.dataset.cat === cat) ? '' : 'none';
  });
});

el('grid').addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  addToCart(b.dataset.add);
});

/* ---- cart ---- */
function save(){ localStorage.setItem('alwan_cart', JSON.stringify(cart)); render(); }

function addToCart(id){
  cart[id] = (cart[id] || 0) + 1;
  save(); openDrawer();
  const b = el('cartCount'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
}

function changeQty(id, d){
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  save();
}

function subtotal(){
  return Object.entries(cart).reduce((s,[id,q]) => s + (MENU.find(m=>m.id===id)?.price || 0) * q, 0);
}
function deliveryFee(){
  return null; /* demo: the delivery price is the restaurant's to set */
}

function render(){
  const ids = Object.keys(cart);
  const count = ids.reduce((s,id)=>s+cart[id],0);
  el('cartCount').hidden = count === 0;
  el('cartCount').textContent = count;

  if (!ids.length){
    el('cartItems').innerHTML = '<p class="empty">السلة خاوية. زيد شي حاجة من القائمة.</p>';
  } else {
    el('cartItems').innerHTML = ids.map(id => {
      const m = MENU.find(x=>x.id===id);
      return `<div class="ci">
        <div class="nm">${m.name}<div class="pr">${money(m.price)}</div></div>
        <div class="qty">
          <button data-dec="${id}" aria-label="نقص">−</button>
          <span>${cart[id]}</span>
          <button data-inc="${id}" aria-label="زيد">+</button>
        </div>
      </div>`;
    }).join('');
  }

  const st = subtotal(), fee = deliveryFee();
  el('subtotal').textContent = '—';
  el('deliveryRow').style.display = mode === 'توصيل' ? '' : 'none';
  el('deliveryFee').textContent = '—';
  el('total').textContent = '—';
}

el('cartItems').addEventListener('click', e => {
  const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
  if (inc) changeQty(inc.dataset.inc, 1);
  if (dec) changeQty(dec.dataset.dec, -1);
});

el('modes').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  mode = b.dataset.mode;
  el('modes').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  el('modalClose').onclick = () => { el('modal').hidden = true; };
el('modal').addEventListener('click', e => { if (e.target === el('modal')) el('modal').hidden = true; });
el('copyBtn').onclick = async () => {
  const t = el('preview').textContent;
  try { await navigator.clipboard.writeText(t); el('copyBtn').textContent = 'تنسخ'; }
  catch { el('copyBtn').textContent = 'ما قدرتش ننسخ'; }
  setTimeout(() => { el('copyBtn').textContent = 'نسخ النص'; }, 1600);
};

render();
if (location.hash === '#cart') openDrawer();

/* ---- motion: reveal on scroll, header shrink, badge pop ---- */
const io = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
  entries.forEach((en, i) => {
    if (en.isIntersecting){
      const t = en.target;
      setTimeout(() => t.classList.add('in'), Math.min(i * 70, 280));
      io.unobserve(t);
    }
  });
}, {threshold: .12, rootMargin: '0px 0px -8% 0px'}) : null;

function observeNew(){
  document.querySelectorAll('.dish, .infocard, .strip > div').forEach(n => {
    n.classList.add('reveal');
    if (io) io.observe(n); else n.classList.add('in');
  });
}
observeNew();

addEventListener('scroll', () => {
  document.querySelector('.top').classList.toggle('shrunk', scrollY > 40);
}, {passive: true});

});

/* ---- drawer ---- */
function openDrawer(){ el('overlay').hidden = false; requestAnimationFrame(()=>el('overlay').classList.add('show')); el('drawer').classList.add('open'); el('drawer').setAttribute('aria-hidden','false'); }
function closeDrawer(){ el('overlay').classList.remove('show'); setTimeout(()=>{ if(!el('drawer').classList.contains('open')) el('overlay').hidden = true; }, 300); el('drawer').classList.remove('open'); el('drawer').setAttribute('aria-hidden','true'); }
el('cartOpen').onclick = openDrawer;
el('cartClose').onclick = closeDrawer;
el('overlay').onclick = closeDrawer;
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

/* ---- order ---- */
el('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  const ids = Object.keys(cart);
  if (!ids.length){ el('hint').textContent = 'السلة خاوية.'; return; }

  const name = el('name').value.trim();
  const phone = el('phone').value.trim();
  const addr = el('addr').value.trim();
  const note = el('note').value.trim();
  if (mode === 'توصيل' && !addr){ el('hint').textContent = 'كتب العنوان باش نوصلو الطلب.'; el('addr').focus(); return; }

  const lines = ids.map(id => {
    const m = MENU.find(x=>x.id===id);
    return `• ${m.name} × ${cart[id]}`;
  });
  const st = subtotal(), fee = deliveryFee();
  const msg = [
    'طلب من موقع ألوان الزيتون',
    '',
    ...lines,
    '',
    `المجموع: — (كيتحسب مع المطعم)`,
    mode === 'توصيل' ? `التوصيل: — (كيتأكد مع المطعم)` : '',
    `الإجمالي: —`,
    '',
    `النوع: ${mode}`,
    `السمية: ${name}`,
    `التيليفون: \u2066${phone}\u2069`,
    addr ? `العنوان: \u2066${addr}\u2069` : '',
    note ? `ملاحظة: ${note}` : ''
  ].filter(Boolean).join('\n');

  el('preview').textContent = msg;
  el('modal').hidden = false;
  el('hint').textContent = '';
});

render();
