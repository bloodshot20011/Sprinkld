/**
 * Sprinkld Artisanal Spices — Core Store Engine
 * Features:
 * - Slide-over Cart Drawer & Free Shipping Meter
 * - Mobile 2-Card Grid Support
 * - 200g Eco-Seal Powdered Spice Packets
 * - Press & Hold / Click & Hold Floating Description Tooltip
 */

// ==========================================
// 1. BRAND CONFIGURATION
// ==========================================
const SPRINKLED_CONFIG = {
  name: 'Sprinkld',
  tagline: 'The Art of Pure Terroir Spices',
  primaryColor: '#f97316',
  secondaryColor: '#121212'
};

// ==========================================
// 2. GLOBAL CART MANAGEMENT
// ==========================================
let cart = [];

function initCart() {
  try {
    const saved = localStorage.getItem('sprinkld_cart');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) cart = parsed;
    }
  } catch (e) {}
  updateCartUI();
}

function saveCart() {
  try {
    localStorage.setItem('sprinkld_cart', JSON.stringify(cart));
  } catch (e) {}
  updateCartUI();
}

function getLiveProductById(id) {
  if (typeof sprinkldGetProducts !== 'function') return null;
  const list = sprinkldGetProducts();
  return list.find(p => p.id === id) || null;
}

function addToCart(item) {
  const live = getLiveProductById(item.id);
  const price = live ? Number(live.price) : Number(item.price);
  const originalPrice = live ? Number(live.originalPrice || price * 1.2) : Number(item.originalPrice || price * 1.2);
  const name = live ? live.name : item.name;
  const terroir = live ? (live.terroir || item.terroir || 'Single Estate Harvest') : (item.terroir || 'Single Estate Harvest');
  const weight = live ? (live.weight || item.weight || '100g Pack') : (item.weight || '100g Pack');
  const image = live ? (live.image || item.image || 'assets/product_chilli.jpg') : (item.image || 'assets/product_chilli.jpg');

  if (live && (live.status === 'out_of_stock' || Number(live.stock) <= 0)) {
    showToast(`${name} is currently sold out`, 'error');
    return;
  }

  const existing = cart.find(i => i.id === item.id);
  const addQty = item.qty || 1;
  const nextQty = (existing ? existing.qty : 0) + addQty;

  if (live && typeof live.stock === 'number' && live.stock > 0 && nextQty > live.stock) {
    showToast(`Only ${live.stock} units available in stock`, 'inventory_2');
    return;
  }

  if (existing) {
    existing.qty = nextQty;
    existing.price = price;
    existing.originalPrice = originalPrice;
  } else {
    cart.push({
      id: item.id,
      name,
      terroir,
      weight,
      price,
      originalPrice,
      qty: addQty,
      image
    });
  }
  saveCart();
  showToast(`Added to Cart: ${name}`, 'shopping_cart');
  toggleCartDrawer(true);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  showToast('Item removed from cart', 'delete');
}

function updateCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    const live = getLiveProductById(id);
    if (delta > 0 && live && typeof live.stock === 'number' && item.qty + delta > live.stock) {
      showToast(`Only ${live.stock} units available in stock`, 'inventory_2');
      return;
    }
    item.qty += delta;
    if (item.qty <= 0) {
      removeFromCart(id);
      return;
    }
    saveCart();
  }
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // Update header count badge & total display
  document.querySelectorAll('.cart-count-badge').forEach(el => {
    el.textContent = totalCount;
  });

  document.querySelectorAll('.cart-header-btn-text').forEach(el => {
    el.textContent = `₹${subtotal.toFixed(0)} (${totalCount})`;
  });

  document.querySelectorAll('.cart-subtotal-val').forEach(el => {
    el.textContent = `₹${subtotal.toFixed(2)}`;
  });

  // Render items in drawer
  const container = document.getElementById('cart-drawer-items');
  if (container) {
    if (cart.length === 0) {
      container.innerHTML = `
        <div class="py-12 text-center text-gray-500 flex flex-col items-center justify-center">
          <span class="material-symbols-outlined text-5xl mb-2 text-gray-300">shopping_cart</span>
          <p class="font-bold text-gray-800 text-base">Your Cart is Empty</p>
          <p class="text-xs text-gray-400 mt-1 mb-6">Explore our pure single-estate spices.</p>
          <a href="shop.html" class="px-6 py-2.5 bg-orange-500 text-white text-xs uppercase font-bold tracking-wider rounded-xl shadow-md">Start Shopping</a>
        </div>
      `;
    } else {
      container.innerHTML = cart.map(item => `
        <div class="flex gap-3.5 pb-4 border-b border-gray-100 items-center">
          <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover border border-gray-200 flex-shrink-0" onerror="this.src='assets/product_pepper.jpg'"/>
          <div class="flex-1 min-w-0">
            <h4 class="text-xs font-bold text-gray-900 truncate leading-snug">${item.name}</h4>
            <p class="text-[10px] text-orange-600 font-semibold">${item.terroir}</p>
            <p class="text-[11px] text-gray-500 mt-0.5 font-medium">${item.weight}</p>
            <div class="flex items-center justify-between mt-2">
              <div class="flex items-center border border-gray-200 rounded-lg">
                <button onclick="updateCartQty('${item.id}', -1)" class="w-6 h-6 flex items-center justify-center text-xs text-gray-600 hover:bg-gray-100">-</button>
                <span class="w-6 text-center text-xs font-bold">${item.qty}</span>
                <button onclick="updateCartQty('${item.id}', 1)" class="w-6 h-6 flex items-center justify-center text-xs text-gray-600 hover:bg-gray-100">+</button>
              </div>
              <span class="font-bold text-xs text-gray-900">₹${(item.price * item.qty).toFixed(0)}</span>
              <button onclick="removeFromCart('${item.id}')" class="text-gray-400 hover:text-red-500 p-1">
                <span class="material-symbols-outlined text-sm">delete</span>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  // Free shipping threshold (₹999)
  const threshold = 999.00;
  const progressPercent = Math.min(100, (subtotal / threshold) * 100);
  const diff = threshold - subtotal;

  const bar = document.getElementById('shipping-progress-bar');
  if (bar) bar.style.width = `${progressPercent}%`;

  const msg = document.getElementById('shipping-progress-msg');
  if (msg) {
    if (diff <= 0) {
      msg.innerHTML = `<span class="text-emerald-700 font-bold">🎉 You unlocked Free Express Shipping!</span>`;
    } else {
      msg.innerHTML = `Add <span class="font-bold text-orange-600">₹${diff.toFixed(0)}</span> more to unlock <strong>Free Shipping</strong>`;
    }
  }
}

function toggleCartDrawer(open) {
  const drawer = document.getElementById('cart-drawer');
  if (!drawer) return;

  if (open) {
    drawer.classList.remove('pointer-events-none', 'opacity-0');
    drawer.classList.add('opacity-100');
    const panel = drawer.querySelector('#cart-drawer-panel');
    if (panel) panel.classList.remove('translate-x-full');
  } else {
    const panel = drawer.querySelector('#cart-drawer-panel');
    if (panel) panel.classList.add('translate-x-full');
    setTimeout(() => {
      drawer.classList.remove('opacity-100');
      drawer.classList.add('pointer-events-none', 'opacity-0');
    }, 250);
  }
}

// ==========================================
// 3. PRESS & HOLD FLOATING DESCRIPTION MODAL
// ==========================================
let holdTimer = null;
let isHolding = false;

function initPressAndHoldDescriptions() {
  // Create global floating tooltip modal if not exists
  let modal = document.getElementById('floating-desc-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'floating-desc-modal';
    modal.className = 'fixed inset-0 z-50 pointer-events-none opacity-0 transition-all duration-300 flex items-center justify-center p-4 backdrop-blur-sm bg-black/40';
    modal.innerHTML = `
      <div id="floating-desc-content" class="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full border border-orange-200 transform scale-90 transition-transform duration-300 pointer-events-auto space-y-3">
        <div class="flex items-center justify-between pb-2 border-b border-gray-100">
          <span class="text-[10px] font-bold uppercase tracking-wider text-orange-600" id="floating-desc-terroir">Terroir Provenance</span>
          <button onclick="closeFloatingDescription()" class="text-gray-400 hover:text-gray-700">
            <span class="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
        <h3 class="font-display text-lg font-bold text-gray-950" id="floating-desc-title">Product Name</h3>
        <p class="text-xs text-gray-600 leading-relaxed" id="floating-desc-text">Description details...</p>
        <div class="pt-2 flex items-center justify-between text-[11px] font-semibold text-gray-500 bg-orange-50/60 p-2.5 rounded-xl">
          <span class="text-orange-700 font-bold">🌱 100% Satvic Verified</span>
          <span id="floating-desc-weight">Pack info</span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    // Close when clicking outside content
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeFloatingDescription();
    });
  }

  // Attach touch/mouse hold listeners to product cards
  document.querySelectorAll('.product-card').forEach(card => {
    if (card.dataset.holdBound === 'true') return;
    card.dataset.holdBound = 'true';
    const title = card.getAttribute('data-title') || card.querySelector('h3')?.textContent || 'Artisanal Spice';
    const terroir = card.getAttribute('data-terroir') || card.querySelector('.text-orange-600')?.textContent || 'Single Origin';
    const fullDesc = card.getAttribute('data-full-desc') || card.querySelector('.product-full-desc')?.textContent || 'Single-estate royal harvests, stone-milled in micro-batches and sealed in climate-protected amber glass jars.';
    const weight = card.getAttribute('data-weight') || 'Pure Micro-Batch';

    const startHold = (e) => {
      // Don't trigger if clicked on '+ Add' button
      if (e.target.closest('button') || e.target.closest('a')) return;
      isHolding = false;
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        isHolding = true;
        openFloatingDescription(title, terroir, fullDesc, weight);
      }, 400); // 400ms hold
    };

    const cancelHold = () => {
      clearTimeout(holdTimer);
    };

    // Touch events for mobile
    card.addEventListener('touchstart', startHold, { passive: true });
    card.addEventListener('touchend', cancelHold);
    card.addEventListener('touchmove', cancelHold);

    // Mouse events for desktop
    card.addEventListener('mousedown', startHold);
    card.addEventListener('mouseup', cancelHold);
    card.addEventListener('mouseleave', cancelHold);
  });
}

function openFloatingDescription(title, terroir, desc, weight) {
  const modal = document.getElementById('floating-desc-modal');
  const titleEl = document.getElementById('floating-desc-title');
  const terroirEl = document.getElementById('floating-desc-terroir');
  const textEl = document.getElementById('floating-desc-text');
  const weightEl = document.getElementById('floating-desc-weight');
  const panel = document.getElementById('floating-desc-content');

  if (modal && titleEl && desc) {
    titleEl.textContent = title;
    if (terroirEl) terroirEl.textContent = terroir;
    if (textEl) textEl.textContent = desc;
    if (weightEl) weightEl.textContent = weight;

    modal.classList.remove('pointer-events-none', 'opacity-0');
    modal.classList.add('opacity-100');
    if (panel) {
      panel.classList.remove('scale-90');
      panel.classList.add('scale-100');
    }
  }
}

function closeFloatingDescription() {
  const modal = document.getElementById('floating-desc-modal');
  const panel = document.getElementById('floating-desc-content');
  if (modal) {
    if (panel) {
      panel.classList.remove('scale-100');
      panel.classList.add('scale-90');
    }
    setTimeout(() => {
      modal.classList.remove('opacity-100');
      modal.classList.add('pointer-events-none', 'opacity-0');
    }, 150);
  }
}

// ==========================================
// 4. TOAST NOTIFICATIONS
// ==========================================
function showToast(message, icon = 'check_circle') {
  let toast = document.getElementById('global-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'global-toast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300 transform opacity-0 translate-y-4';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <div class="px-5 py-3 rounded-full bg-gray-950 text-white shadow-2xl flex items-center gap-3 border border-orange-500/30">
      <span class="material-symbols-outlined text-orange-400 text-lg">${icon}</span>
      <span class="text-xs font-semibold">${message}</span>
    </div>
  `;

  toast.classList.remove('opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');

  clearTimeout(window._toastTimeout);
  window._toastTimeout = setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4');
  }, 2500);
}

// ==========================================
// 5. LIVE STOREFRONT SYNC (ADMIN -> STORE)
// ==========================================
function extractProductIdFromCard(card) {
  const attrId = card.getAttribute('data-product-id');
  if (attrId) return attrId;
  const btn = card.querySelector('button[onclick*="addToCart"]');
  if (!btn) return null;
  const match = (btn.getAttribute('onclick') || '').match(/id\s*:\s*['"]([^'"]+)['"]/);
  return match ? match[1] : null;
}

function createDynamicShopCard(prod) {
  const card = document.createElement('div');
  const isPacket = true;
  const is100g = String(prod.category || '').toLowerCase().includes('100');
  const orig = Number(prod.originalPrice || Math.round(prod.price * 1.25));
  const safeName = String(prod.name || 'Artisanal Spice').replace(/"/g, '&quot;');
  const safeTerroir = String(prod.terroir || 'Single Estate').replace(/"/g, '&quot;');
  const safeWeight = String(prod.weight || (is100g ? '100g Pouch' : '200g Pouch')).replace(/"/g, '&quot;');
  const safeDesc = String(prod.fullDesc || prod.shortDesc || 'Single-estate pure vegetarian harvest added via Sprinkld Admin.').replace(/"/g, '&quot;');
  const safeShort = String(prod.shortDesc || 'Fresh single-estate harvest packed in micro-batches.').replace(/</g, '&lt;');
  const img = prod.image || (is100g ? 'assets/packet_garam_masala.jpg' : 'assets/packet_lal_mirch.jpg');
  const badgeText = prod.badge || (is100g ? '100g Pouch' : '200g Pouch');

  card.className = 'product-card bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-gray-200/80 flex flex-col justify-between relative shadow-sm cursor-pointer select-none hover:border-orange-300 transition-all h-full';
  card.setAttribute('data-product-id', prod.id);
  card.setAttribute('data-dynamic-product', 'true');
  card.setAttribute('data-title', prod.name || 'Artisanal Spice');
  card.setAttribute('data-terroir', prod.terroir || 'Single Estate');
  card.setAttribute('data-full-desc', prod.fullDesc || prod.shortDesc || 'Single-estate pure vegetarian harvest added via Sprinkld Admin.');
  card.setAttribute('data-weight', prod.weight || 'Micro-Batch Pack');

  card.innerHTML = `
    <span class="store-badge absolute top-2.5 left-2.5 sm:top-4 sm:left-4 px-1.5 sm:px-2 py-0.5 ${isPacket ? 'bg-orange-500 text-white' : 'bg-black text-orange-400 border border-orange-500/40'} text-[8px] sm:text-[9px] font-extrabold uppercase rounded-full shadow-md z-10">${badgeText}</span>
    <div>
      <div class="product-image-frame w-full h-32 sm:h-48 rounded-lg bg-white mb-2 sm:mb-3 border border-gray-100 flex items-center justify-center p-1 sm:p-2">
        <img src="${img}" alt="${safeName}" class="w-full h-full object-contain" onerror="this.src='assets/sprinkld_logo.jpg'"/>
      </div>
      <p class="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-orange-600 truncate">${safeTerroir}</p>
      <h3 class="font-bold text-xs sm:text-base text-gray-900 mt-0.5 sm:mt-1 leading-snug line-clamp-2">${safeName}</h3>
      <div class="flex items-center gap-1 mt-1">
        <span class="text-orange-500 text-[10px] sm:text-xs font-bold">★★★★★</span>
        <span class="text-[9px] text-gray-400 font-semibold">(New)</span>
      </div>
      <p class="text-[10px] sm:text-xs text-gray-500 mt-1 line-clamp-1">${safeShort}</p>
    </div>
    <div class="mt-3 sm:mt-5 pt-2 sm:pt-3.5 border-t border-gray-100 flex items-center justify-between gap-1">
      <div>
        <span class="store-orig-price text-[10px] sm:text-xs text-gray-400 line-through block sm:inline">₹${orig.toLocaleString('en-IN')}</span>
        <span class="store-price text-xs sm:text-lg font-bold text-gray-950 sm:ml-1">₹${Number(prod.price).toLocaleString('en-IN')}</span>
      </div>
      <button type="button" class="store-add-btn px-2.5 sm:px-4 py-1.5 sm:py-2 bg-orange-500 hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold uppercase rounded-lg sm:rounded-xl tracking-wider transition-all shadow-sm">
        + Add
      </button>
    </div>
  `;

  const btn = card.querySelector('.store-add-btn');
  if (btn) {
    btn.addEventListener('click', () => addToCart({
      id: prod.id,
      name: prod.name,
      price: Number(prod.price),
      originalPrice: orig,
      terroir: prod.terroir,
      weight: prod.weight,
      image: img
    }));
  }

  return card;
}

function applyProductStateToCard(card, prod) {
  const isOutOfStock = prod.status === 'out_of_stock' || Number(prod.stock) <= 0;
  const isLowStock = !isOutOfStock && Number(prod.stock) > 0 && Number(prod.stock) <= 15;

  // Update displayed price
  const priceEl = card.querySelector('.store-price') || card.querySelector('.border-t .text-gray-950');
  const origEl = card.querySelector('.store-orig-price') || card.querySelector('.border-t .line-through');
  if (priceEl) priceEl.textContent = `₹${Number(prod.price).toLocaleString('en-IN')}`;
  if (origEl && prod.originalPrice && Number(prod.originalPrice) > Number(prod.price)) {
    origEl.textContent = `₹${Number(prod.originalPrice).toLocaleString('en-IN')}`;
    origEl.classList.remove('hidden');
  } else if (origEl) {
    origEl.classList.add('hidden');
  }

  // Update button state
  const btn = card.querySelector('.store-add-btn') || card.querySelector('button[onclick*="addToCart"]');
  if (btn) {
    if (isOutOfStock) {
      btn.disabled = true;
      btn.textContent = 'Sold Out';
      btn.classList.remove('bg-orange-500', 'hover:bg-orange-600', 'text-white');
      btn.classList.add('bg-gray-200', 'text-gray-500', 'cursor-not-allowed');
    } else {
      btn.disabled = false;
      btn.textContent = '+ Add';
      btn.classList.remove('bg-gray-200', 'text-gray-500', 'cursor-not-allowed');
      btn.classList.add('bg-orange-500', 'hover:bg-orange-600', 'text-white');
    }
  }

  // Out-of-stock visual treatment & stock badge
  let stockPill = card.querySelector('.store-stock-pill');
  if (isOutOfStock) {
    card.classList.add('opacity-75');
    if (!stockPill) {
      stockPill = document.createElement('span');
      stockPill.className = 'store-stock-pill absolute top-2.5 right-2.5 sm:top-4 sm:right-4 px-1.5 sm:px-2 py-0.5 bg-red-600 text-white text-[8px] sm:text-[9px] font-extrabold uppercase rounded-full shadow-md z-10';
      card.appendChild(stockPill);
    }
    stockPill.textContent = 'Out of Stock';
    stockPill.className = 'store-stock-pill absolute top-2.5 right-2.5 sm:top-4 sm:right-4 px-1.5 sm:px-2 py-0.5 bg-red-600 text-white text-[8px] sm:text-[9px] font-extrabold uppercase rounded-full shadow-md z-10';
  } else if (isLowStock) {
    card.classList.remove('opacity-75');
    if (!stockPill) {
      stockPill = document.createElement('span');
      card.appendChild(stockPill);
    }
    stockPill.textContent = `Only ${prod.stock} left`;
    stockPill.className = 'store-stock-pill absolute top-2.5 right-2.5 sm:top-4 sm:right-4 px-1.5 sm:px-2 py-0.5 bg-amber-500 text-gray-950 text-[8px] sm:text-[9px] font-extrabold uppercase rounded-full shadow-md z-10';
  } else {
    card.classList.remove('opacity-75');
    if (stockPill) stockPill.remove();
  }
}

function syncStorefrontProducts() {
  if (typeof sprinkldGetProducts !== 'function') return;
  const products = sprinkldGetProducts();
  const renderedIds = new Set();

  // Remove previously injected dynamic cards before re-rendering cleanly
  document.querySelectorAll('.product-card[data-dynamic-product="true"]').forEach(el => el.remove());

  // Apply overlays to existing product cards on index.html and shop.html
  document.querySelectorAll('.product-card').forEach(card => {
    const id = extractProductIdFromCard(card);
    if (!id) return;
    card.setAttribute('data-product-id', id);
    renderedIds.add(id);

    const prod = products.find(p => p.id === id);
    if (prod) {
      applyProductStateToCard(card, prod);
    }
  });

  // Also sync the standalone featured Teakwood Vault banner on index.html
  const vaultBtn = document.querySelector('button[onclick*="teakwood-vault"]');
  const vaultProd = products.find(p => p.id === 'teakwood-vault');
  if (vaultBtn && vaultProd && !vaultBtn.closest('.product-card')) {
    const bannerSection = vaultBtn.closest('.hero-shadow-container');
    if (bannerSection) {
      const pEl = bannerSection.querySelector('.text-orange-400');
      const oEl = bannerSection.querySelector('.line-through');
      if (pEl) pEl.textContent = `₹${Number(vaultProd.price).toLocaleString('en-IN')}`;
      if (oEl && vaultProd.originalPrice) oEl.textContent = `₹${Number(vaultProd.originalPrice).toLocaleString('en-IN')}`;
      if (vaultProd.status === 'out_of_stock' || Number(vaultProd.stock) <= 0) {
        vaultBtn.disabled = true;
        vaultBtn.textContent = 'Currently Sold Out';
        vaultBtn.classList.add('opacity-60', 'cursor-not-allowed');
      } else {
        vaultBtn.disabled = false;
        vaultBtn.textContent = '+ Add Gift Vault to Cart';
        vaultBtn.classList.remove('opacity-60', 'cursor-not-allowed');
      }
    }
  }

  // On shop.html, append any newly added custom admin products into matching pouch section
  const grid100g = document.querySelector('#pouches-100g .grid');
  const grid200g = document.querySelector('#pouches-200g .grid');
  if (grid100g || grid200g) {
    let addedDynamic = false;
    products.forEach(prod => {
      if (renderedIds.has(prod.id)) return;
      const is100g = String(prod.category || '').toLowerCase().includes('100');
      const targetGrid = is100g ? (grid100g || grid200g) : (grid200g || grid100g);
      if (!targetGrid) return;
      const card = createDynamicShopCard(prod);
      applyProductStateToCard(card, prod);
      targetGrid.appendChild(card);
      renderedIds.add(prod.id);
      addedDynamic = true;
    });
    if (addedDynamic) {
      initPressAndHoldDescriptions();
    }
  }
}

// ==========================================
// 6. STORE SEARCH (REDIRECT & LIVE FILTER)
// ==========================================
function initStoreSearch() {
  const shopInput = document.getElementById('shop-search-input');
  const clearBtn = document.getElementById('shop-search-clear');
  const countEl = document.getElementById('shop-search-count');
  const emptyEl = document.getElementById('shop-search-empty');
  const resetBtn = document.getElementById('shop-search-reset');

  if (shopInput) {
    const applyFilter = (rawQuery) => {
      const q = String(rawQuery || '').trim().toLowerCase();
      if (clearBtn) clearBtn.classList.toggle('hidden', q.length === 0);

      let totalMatches = 0;
      const sections = [
        document.getElementById('pouches-100g'),
        document.getElementById('pouches-200g')
      ].filter(Boolean);

      sections.forEach(sec => {
        let secMatches = 0;
        sec.querySelectorAll('.product-card').forEach(card => {
          const haystack = [
            card.getAttribute('data-title'),
            card.getAttribute('data-terroir'),
            card.getAttribute('data-full-desc'),
            card.getAttribute('data-weight'),
            card.textContent
          ].join(' ').toLowerCase();
          const match = !q || haystack.includes(q);
          card.classList.toggle('hidden', !match);
          if (match) {
            secMatches++;
            totalMatches++;
          }
        });
        sec.classList.toggle('hidden', q.length > 0 && secMatches === 0);
      });

      if (countEl) {
        if (q) {
          countEl.textContent = `${totalMatches} spice${totalMatches === 1 ? '' : 's'} found for "${rawQuery.trim()}"`;
          countEl.classList.remove('hidden');
        } else {
          countEl.classList.add('hidden');
        }
      }

      if (emptyEl) {
        emptyEl.classList.toggle('hidden', !(q && totalMatches === 0));
      }
    };

    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get('q') || '';
    if (initialQ) {
      shopInput.value = initialQ;
    }
    applyFilter(initialQ);

    shopInput.addEventListener('input', (e) => {
      const val = e.target.value;
      applyFilter(val);
      const url = new URL(window.location.href);
      if (val.trim()) url.searchParams.set('q', val.trim());
      else url.searchParams.delete('q');
      window.history.replaceState({}, '', url.toString());
    });

    const clearAll = () => {
      shopInput.value = '';
      applyFilter('');
      const url = new URL(window.location.href);
      url.searchParams.delete('q');
      window.history.replaceState({}, '', url.toString());
      shopInput.focus();
    };

    if (clearBtn) clearBtn.addEventListener('click', clearAll);
    if (resetBtn) resetBtn.addEventListener('click', clearAll);
    return;
  }

  // On index.html (and other pages): redirect header search queries to shop.html?q=...
  document.querySelectorAll('.header-search-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const q = input ? input.value.trim() : '';
      window.location.href = q ? `shop.html?q=${encodeURIComponent(q)}` : 'shop.html';
    });
  });
}

// ==========================================
// 7. INITIALIZATION ON DOM READY
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  try {
    localStorage.removeItem('sprinkld_theme');
  } catch (e) {}

  syncStorefrontProducts();
  initCart();
  initPressAndHoldDescriptions();
  initStoreSearch();

  // Live sync when admin updates products or another tab edits cart
  window.addEventListener('storage', (e) => {
    if (e.key === 'sprinkld_admin_products') {
      syncStorefrontProducts();
      const shopInput = document.getElementById('shop-search-input');
      if (shopInput && shopInput.value) {
        shopInput.dispatchEvent(new Event('input'));
      }
    } else if (e.key === 'sprinkld_cart') {
      initCart();
    }
  });

  // Mobile navigation drawer toggle
  const menuBtn = document.getElementById('mobile-menu-trigger');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileClose = document.getElementById('mobile-nav-close');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', () => {
      mobileDrawer.classList.remove('pointer-events-none', 'opacity-0');
      mobileDrawer.classList.add('opacity-100');
      const panel = mobileDrawer.querySelector('#mobile-nav-panel');
      if (panel) panel.classList.remove('-translate-x-full');
    });
  }

  if (mobileClose && mobileDrawer) {
    mobileClose.addEventListener('click', () => {
      const panel = mobileDrawer.querySelector('#mobile-nav-panel');
      if (panel) panel.classList.add('-translate-x-full');
      setTimeout(() => {
        mobileDrawer.classList.remove('opacity-100');
        mobileDrawer.classList.add('pointer-events-none', 'opacity-0');
      }, 250);
    });
  }
});
