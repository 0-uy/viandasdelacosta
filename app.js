/* ═══════════════════════════════════════════════════
   VIANDAS DE LA COSTA — App JS
   app.js
═══════════════════════════════════════════════════ */

'use strict';

// ════════════════════════════════════════
// CONFIG
// ════════════════════════════════════════
const CONFIG = {
  waNumber: '59895106213',       // WhatsApp: Uruguay 598 + 95106213
  businessName: 'Viandas de la Costa',
  deliveryHours: '12:00 – 14:00 hs',
  orderDeadline: '11:00 hs',
};

// ════════════════════════════════════════
// MENU DATA
// ════════════════════════════════════════
const MENU_ITEMS = [
  // PLATOS PRINCIPALES
  {
    id: 1,
    name: 'Milanesa napolitana',
    desc: 'Clásica milanesa con salsa de tomate, jamón y queso gratinado. Con guarnición a elección.',
    price: 390,
    emoji: '🍖',
    cat: 'principal',
    tag: 'popular',
    bg: 'linear-gradient(135deg,#f5ede0,#e8c8a0)',
  },
  {
    id: 2,
    name: 'Pollo al horno',
    desc: 'Pechuga a las finas hierbas con arroz con verduras y limón. Liviano y nutritivo.',
    price: 340,
    emoji: '🍗',
    cat: 'principal',
    tag: '',
    bg: 'linear-gradient(135deg,#f8f0e0,#f0d8a8)',
  },
  {
    id: 3,
    name: 'Fideos con tuco casero',
    desc: 'Tallarines con tuco de carne picada, albahaca fresca y parmesano.',
    price: 300,
    emoji: '🍝',
    cat: 'principal',
    tag: 'popular',
    bg: 'linear-gradient(135deg,#fdecd0,#f5c888)',
  },
  {
    id: 4,
    name: 'Guiso de lentejas',
    desc: 'Guiso tradicional con lentejas, chorizo, papa y zanahoria. Abundante y reconfortante.',
    price: 280,
    emoji: '🥘',
    cat: 'principal',
    tag: '',
    bg: 'linear-gradient(135deg,#f5ede0,#deb896)',
  },
  {
    id: 5,
    name: 'Tarta de verduras',
    desc: 'Tarta artesanal de espinaca, choclo, cebolla y queso. Perfecta para el mediodía.',
    price: 270,
    emoji: '🥧',
    cat: 'principal',
    tag: 'nuevo',
    bg: 'linear-gradient(135deg,#eef5e0,#d0e0a8)',
  },
  {
    id: 6,
    name: 'Churrasco con ensalada',
    desc: 'Churrasco de ternera con ensalada mixta y papas rústicas al horno.',
    price: 420,
    emoji: '🥩',
    cat: 'principal',
    tag: 'popular',
    bg: 'linear-gradient(135deg,#f8ece0,#e8b898)',
  },
  {
    id: 7,
    name: 'Cazuela de pollo',
    desc: 'Pollo a la cazuela con papas, morrón y aceitunas. Receta de la abuela.',
    price: 360,
    emoji: '🍲',
    cat: 'principal',
    tag: '',
    bg: 'linear-gradient(135deg,#f5ede0,#e0c8a0)',
  },
  // ENSALADAS
  {
    id: 8,
    name: 'Ensalada César',
    desc: 'Lechuga romana, crutones, parmesano, tomates cherry y aderezo César casero.',
    price: 220,
    emoji: '🥗',
    cat: 'ensalada',
    tag: '',
    bg: 'linear-gradient(135deg,#e8f0d8,#c8dda0)',
  },
  {
    id: 9,
    name: 'Ensalada de quínoa',
    desc: 'Quínoa, palta, tomate, pepino, cilantro y limón. Fresca, saludable y sabrosa.',
    price: 240,
    emoji: '🥙',
    cat: 'ensalada',
    tag: 'nuevo',
    bg: 'linear-gradient(135deg,#e8f4d8,#b8d890)',
  },
  {
    id: 10,
    name: 'Ensalada rusa',
    desc: 'Papa, zanahoria, arvejas, huevo y mayonesa casera. El clásico de siempre.',
    price: 180,
    emoji: '🫙',
    cat: 'ensalada',
    tag: '',
    bg: 'linear-gradient(135deg,#eef5e0,#ccdda8)',
  },
  // POSTRES
  {
    id: 11,
    name: 'Arroz con leche',
    desc: 'Cremoso arroz con leche, canela y ralladura de limón. Tibio o frío.',
    price: 150,
    emoji: '🍮',
    cat: 'postre',
    tag: '',
    bg: 'linear-gradient(135deg,#fff8e8,#f5d888)',
  },
  {
    id: 12,
    name: 'Flan casero',
    desc: 'Flan de vainilla con dulce de leche y crema. Receta de familia.',
    price: 170,
    emoji: '🍯',
    cat: 'postre',
    tag: 'popular',
    bg: 'linear-gradient(135deg,#fdecd0,#f0b870)',
  },
  {
    id: 13,
    name: 'Budín de pan',
    desc: 'Budín esponjoso con pasas de uva y salsa de caramelo dorado.',
    price: 160,
    emoji: '🧁',
    cat: 'postre',
    tag: '',
    bg: 'linear-gradient(135deg,#fdf0e0,#e8c898)',
  },
];

// ════════════════════════════════════════
// STATE
// ════════════════════════════════════════
let cart = {};        // { [id]: quantity }
let cartOpen = false;

// ════════════════════════════════════════
// INIT
// ════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  loadCartFromStorage();
  renderMenu('all');
  updateCartUI();
  initScrollReveal();
  initWAFloat();
});

// ════════════════════════════════════════
// RENDER MENU
// ════════════════════════════════════════
function renderMenu(filter) {
  const grid = document.getElementById('menuGrid');
  const items = filter === 'all' ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === filter);

  grid.innerHTML = items.map((item, idx) => {
    const tagHtml = item.tag
      ? `<span class="card-tag ${item.tag === 'popular' ? 'is-popular' : ''}">${tagLabel(item.tag)}</span>`
      : '';
    return `
      <article
        class="menu-card"
        style="animation-delay:${idx * 0.06}s"
        itemscope itemtype="https://schema.org/MenuItem"
      >
        <div class="card-thumb" style="background:${item.bg}" aria-hidden="true">
          <span>${item.emoji}</span>
          ${tagHtml}
        </div>
        <div class="card-body">
          <h3 class="card-name" itemprop="name">${item.name}</h3>
          <p class="card-desc" itemprop="description">${item.desc}</p>
          <div class="card-footer">
            <div class="card-price" itemprop="offers" itemscope itemtype="https://schema.org/Offer">
              <meta itemprop="priceCurrency" content="UYU" />
              <span itemprop="price" content="${item.price}">$${item.price}</span>
              <small>/ porción</small>
            </div>
            <button
              class="add-to-cart"
              onclick="addToCart(${item.id})"
              aria-label="Agregar ${item.name} al pedido"
              title="Agregar al pedido"
            >+</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function tagLabel(tag) {
  const labels = { popular: '⭐ Popular', nuevo: '✨ Nuevo', fresco: '🌿 Fresco' };
  return labels[tag] || tag;
}

// ════════════════════════════════════════
// FILTER
// ════════════════════════════════════════
function filterMenu(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderMenu(cat);
}

// ════════════════════════════════════════
// CART — CRUD
// ════════════════════════════════════════
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  saveCartToStorage();
  updateCartUI();
  bumpBadge();

  const item = MENU_ITEMS.find(i => i.id === id);
  showToast(`${item.emoji} ${item.name} agregado al pedido`);
}

function changeQty(id, delta) {
  const newQty = (cart[id] || 0) + delta;
  if (newQty <= 0) delete cart[id];
  else cart[id] = newQty;
  saveCartToStorage();
  updateCartUI();
}

function calcTotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = MENU_ITEMS.find(i => i.id == id);
    return item ? sum + item.price * qty : sum;
  }, 0);
}

function totalQty() {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

// ════════════════════════════════════════
// CART — STORAGE
// ════════════════════════════════════════
function saveCartToStorage() {
  try { localStorage.setItem('vdc_cart', JSON.stringify(cart)); } catch (_) {}
}
function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem('vdc_cart');
    if (saved) cart = JSON.parse(saved);
  } catch (_) { cart = {}; }
}

// ════════════════════════════════════════
// CART — UI
// ════════════════════════════════════════
function updateCartUI() {
  const qty   = totalQty();
  const total = calcTotal();

  // Badge
  document.getElementById('cartBadge').textContent = qty;

  // Drawer total
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = '$' + total.toLocaleString('es-UY');

  // Items list
  const itemsEl  = document.getElementById('cartItems');
  const footerEl = document.getElementById('drawerFooter');
  if (!itemsEl) return;

  if (qty === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty" aria-live="polite">
        <span class="cart-empty-icon" aria-hidden="true">🍽️</span>
        <p>Tu pedido está vacío.<br/>¡Elegí tus viandas favoritas!</p>
      </div>`;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (footerEl) footerEl.style.display = 'block';

  itemsEl.innerHTML = Object.entries(cart).map(([id, qty]) => {
    const item = MENU_ITEMS.find(i => i.id == id);
    if (!item) return '';
    return `
      <div class="cart-item" role="listitem">
        <span class="ci-emoji" aria-hidden="true">${item.emoji}</span>
        <div class="ci-info">
          <div class="ci-name">${item.name}</div>
          <div class="ci-unit">$${item.price.toLocaleString('es-UY')} c/u</div>
          <div class="ci-price">$${(item.price * qty).toLocaleString('es-UY')}</div>
        </div>
        <div class="qty-control" role="group" aria-label="Cantidad de ${item.name}">
          <button class="qty-btn" onclick="changeQty(${id},-1)" aria-label="Quitar uno">−</button>
          <span class="qty-num" aria-live="polite">${qty}</span>
          <button class="qty-btn" onclick="changeQty(${id},1)" aria-label="Agregar uno">+</button>
        </div>
      </div>`;
  }).join('');

  // WA links
  const waUrl = buildWAUrl();
  const waBtn = document.getElementById('waBtn');
  const ticketWaBtn = document.getElementById('ticketWaBtn');
  const waFloat = document.getElementById('waFloat');
  if (waBtn) waBtn.href = waUrl;
  if (ticketWaBtn) ticketWaBtn.href = waUrl;
  if (waFloat) waFloat.href = qty > 0 ? waUrl : waFloat.dataset.baseHref;
}

// ════════════════════════════════════════
// WHATSAPP
// ════════════════════════════════════════
function buildWAMessage() {
  const now = new Date();
  const fecha = now.toLocaleDateString('es-UY', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });

  let msg = `🍽️ *Pedido — ${CONFIG.businessName}*\n`;
  msg += `📅 ${fecha}\n`;
  msg += `━━━━━━━━━━━━━━━\n`;

  Object.entries(cart).forEach(([id, qty]) => {
    const item = MENU_ITEMS.find(i => i.id == id);
    if (!item) return;
    msg += `• ${item.emoji} ${item.name} ×${qty} — $${(item.price * qty).toLocaleString('es-UY')}\n`;
  });

  msg += `━━━━━━━━━━━━━━━\n`;
  msg += `💰 *Total: $${calcTotal().toLocaleString('es-UY')}*\n\n`;
  msg += `📍 *¿A qué dirección lo llevamos?*`;

  return msg;
}

function buildWAUrl() {
  return `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(buildWAMessage())}`;
}

// ════════════════════════════════════════
// CART DRAWER
// ════════════════════════════════════════
function toggleCart() {
  cartOpen ? closeCart() : openCart();
}
function openCart() {
  cartOpen = true;
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartOpen = false;
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ════════════════════════════════════════
// TICKET MODAL
// ════════════════════════════════════════
function showTicket() {
  const rows = Object.entries(cart).map(([id, qty]) => {
    const item = MENU_ITEMS.find(i => i.id == id);
    if (!item) return '';
    return `
      <div class="ticket-row">
        <span><span class="t-item">${item.emoji} ${item.name}</span>
        <span class="t-qty">×${qty}</span></span>
        <span class="t-price">$${(item.price * qty).toLocaleString('es-UY')}</span>
      </div>`;
  }).join('');

  document.getElementById('ticketRows').innerHTML = rows;
  document.getElementById('ticketTotal').textContent = '$' + calcTotal().toLocaleString('es-UY');

  const now = new Date();
  document.getElementById('ticketDate').textContent =
    now.toLocaleString('es-UY', { dateStyle: 'full', timeStyle: 'short' });

  document.getElementById('ticketModal').classList.add('open');
}
function closeTicket() {
  document.getElementById('ticketModal').classList.remove('open');
}

// ════════════════════════════════════════
// BADGE ANIMATION
// ════════════════════════════════════════
function bumpBadge() {
  const badge = document.getElementById('cartBadge');
  badge.classList.remove('bump');
  void badge.offsetWidth; // reflow
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 400);
}

// ════════════════════════════════════════
// TOAST
// ════════════════════════════════════════
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

// ════════════════════════════════════════
// SCROLL REVEAL
// ════════════════════════════════════════
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ════════════════════════════════════════
// FLOATING WA BUTTON
// ════════════════════════════════════════
function initWAFloat() {
  const baseHref = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent('¡Hola! Quiero consultar el menú de hoy 🍽️')}`;
  const btn = document.getElementById('waFloat');
  if (btn) {
    btn.dataset.baseHref = baseHref;
    btn.href = baseHref;
  }
}

// ════════════════════════════════════════
// CLOSE ON ESC
// ════════════════════════════════════════
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeCart();
    closeTicket();
  }
});
