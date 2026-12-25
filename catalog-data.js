/**
 * Sprinkld Artisanal Spices — Shared Catalog, Coupons & Storage Layer
 * Launch Catalog: 4 x 100g Pouches + 4 x 200g Pouches
 * Single source of truth synced across index.html, shop.html, checkout.html, and admin.html.
 */

const SPRINKLD_CATALOG_VERSION = 'launch-v1';

const SPRINKLD_KEYS = {
  cart: 'sprinkld_cart',
  products: 'sprinkld_admin_products',
  catalogVersion: 'sprinkld_catalog_version',
  coupons: 'sprinkld_admin_coupons',
  orders: 'sprinkld_order_history',
  customerInfo: 'sprinkld_customer_info'
};

const SPRINKLD_DEFAULT_PRODUCTS = [
  // ==========================================
  // 100g POUCHES (4 Launch Products)
  // ==========================================
  {
    id: 'chaat-masala-100g',
    name: 'Chaat Masala (100g)',
    category: '100g Pouches',
    terroir: 'Tangy Signature Blend',
    weight: '100g Pouch',
    shortDesc: 'Tangy, zesty blend for fruits, snacks, raita & chaats.',
    fullDesc: 'Bright, lip-smacking chaat masala crafted with sun-dried raw mango (amchur), kala namak, roasted cumin, black pepper, and aromatic spices. Sealed in an airtight 100g freshness-lock pouch.',
    badge: '100g Pouch',
    price: 119,
    originalPrice: 150,
    stock: 100,
    salesCount: 64,
    status: 'in_stock',
    image: 'assets/packet_poha_masala.jpg'
  },
  {
    id: 'chana-masala-100g',
    name: 'Chana Masala (100g)',
    category: '100g Pouches',
    terroir: 'North Indian Heritage Blend',
    weight: '100g Pouch',
    shortDesc: 'Bold, aromatic blend crafted for classic Punjabi chole.',
    fullDesc: 'Slow-roasted whole spices including coriander, anardana, dried ginger, clove, and black cardamom milled fresh for rich, restaurant-style chana masala at home. Packed in a 100g pouch.',
    badge: '100g Pouch',
    price: 129,
    originalPrice: 160,
    stock: 100,
    salesCount: 52,
    status: 'in_stock',
    image: 'assets/packet_garam_masala.jpg'
  },
  {
    id: 'garam-masala-100g',
    name: 'Garam Masala (100g)',
    category: '100g Pouches',
    terroir: '12-Spice Master Blend',
    weight: '100g Pouch',
    shortDesc: 'Slow-roasted 12-spice aromatic finishing blend.',
    fullDesc: '12 royal whole spices roasted on iron tava and slow-ground into a deeply fragrant finishing blend. Packed in a 100g aroma-lock pouch to elevate curries, dals, and sabzis.',
    badge: '100g Pouch',
    price: 149,
    originalPrice: 189,
    stock: 85,
    salesCount: 98,
    status: 'in_stock',
    image: 'assets/packet_garam_masala.jpg'
  },
  {
    id: 'zeeravan-100g',
    name: 'Zeeravan (100g)',
    category: '100g Pouches',
    terroir: 'Malwa Heritage · Indore',
    weight: '100g Pouch',
    shortDesc: 'Authentic Indori Jeeravan sprinkle for poha & snacks.',
    fullDesc: 'The authentic Indori Jeeravan seasoning containing 16 roasted digestive spices including amchur, black salt, roasted cumin, clove, and dry ginger. Sealed in a 100g freshness pouch.',
    badge: '100g Pouch',
    price: 109,
    originalPrice: 140,
    stock: 110,
    salesCount: 126,
    status: 'in_stock',
    image: 'assets/packet_poha_masala.jpg'
  },

  // ==========================================
  // 200g POUCHES (4 Launch Products)
  // ==========================================
  {
    id: 'mirchi-200g',
    name: 'Mirchi (200g)',
    category: '200g Pouches',
    terroir: 'Pure Red Chilli Powder',
    weight: '200g Pouch',
    shortDesc: 'Everyday vibrant red chilli powder with balanced heat.',
    fullDesc: 'Carefully cleaned, sun-dried red chillies stone-ground in small batches for rich colour and bold, balanced everyday heat with zero artificial dye or fillers. Sealed in a 200g pouch.',
    badge: '200g Pouch',
    price: 189,
    originalPrice: 240,
    stock: 120,
    salesCount: 134,
    status: 'in_stock',
    image: 'assets/packet_lal_mirch.jpg'
  },
  {
    id: 'dhaniya-200g',
    name: 'Dhaniya (200g)',
    category: '200g Pouches',
    terroir: 'Ramganj Mandi · Rajasthan',
    weight: '200g Pouch',
    shortDesc: 'Cold-milled coriander powder rich in natural oils.',
    fullDesc: 'Cold-milled whole coriander seeds with unextracted natural aromatic oils. Delivers fresh citrusy top notes and deep earthen warmth. Packed in a 200g freshness-lock pouch.',
    badge: '200g Pouch',
    price: 169,
    originalPrice: 215,
    stock: 120,
    salesCount: 95,
    status: 'in_stock',
    image: 'assets/packet_dhaniya.jpg'
  },
  {
    id: 'haldi-200g',
    name: 'Haldi (200g)',
    category: '200g Pouches',
    terroir: 'High-Curcumin Pure Turmeric',
    weight: '200g Pouch',
    shortDesc: 'Golden pure turmeric powder with natural curcumin.',
    fullDesc: 'Pure, vibrant turmeric fingers stone-ground in micro-batches and sealed in an airtight 200g ziplock pouch for radiant golden colour, earthy aroma, and zero adulteration.',
    badge: '200g Pouch',
    price: 199,
    originalPrice: 250,
    stock: 115,
    salesCount: 168,
    status: 'in_stock',
    image: 'assets/packet_haldi.jpg'
  },
  {
    id: 'k-mirchi-200g',
    name: 'K. Mirchi (200g)',
    category: '200g Pouches',
    terroir: 'Kashmir Valley',
    weight: '200g Pouch',
    shortDesc: 'Kashmiri red chilli for deep crimson colour & mild heat.',
    fullDesc: '100% pure stemless Kashmiri red chillies, stone-milled under 32°C in micro-batches. Packed in a 200g freshness-lock pouch for brilliant natural crimson colour and mild, sweet warmth.',
    badge: '200g Pouch',
    price: 249,
    originalPrice: 320,
    stock: 90,
    salesCount: 142,
    status: 'in_stock',
    image: 'assets/packet_lal_mirch.jpg'
  }
];

const SPRINKLD_DEFAULT_COUPONS = [
  {
    code: 'SPRINKLD10',
    type: 'percent',
    value: 10,
    minSpend: 499,
    usageCount: 78,
    status: 'active',
    expiry: '2027-12-31'
  },
  {
    code: 'FIRSTSPICE',
    type: 'flat',
    value: 100,
    minSpend: 699,
    usageCount: 124,
    status: 'active',
    expiry: '2027-12-31'
  },
  {
    code: 'FESTIVE15',
    type: 'percent',
    value: 15,
    minSpend: 1299,
    usageCount: 42,
    status: 'active',
    expiry: '2027-12-31'
  }
];

const SPRINKLD_BUNDLES = [
  {
    id: 'bundle-100g-blends',
    name: 'Signature Blends Pack (4 × 100g)',
    subtitle: 'Chaat Masala, Chana Masala, Garam Masala & Zeeravan',
    badge: 'SAVE 10%',
    discountPercent: 10,
    featured: false,
    productIds: ['chaat-masala-100g', 'chana-masala-100g', 'garam-masala-100g', 'zeeravan-100g'],
    weight: '4 × 100g Pouches (400g total)',
    terroir: 'Curated Blend Pack',
    image: 'assets/packet_garam_masala.jpg'
  },
  {
    id: 'bundle-200g-essentials',
    name: 'Kitchen Essentials Pack (4 × 200g)',
    subtitle: 'Mirchi, Dhaniya, Haldi & K. Mirchi everyday staples',
    badge: 'SAVE 10%',
    discountPercent: 10,
    featured: false,
    productIds: ['mirchi-200g', 'dhaniya-200g', 'haldi-200g', 'k-mirchi-200g'],
    weight: '4 × 200g Pouches (800g total)',
    terroir: 'Curated Essentials Pack',
    image: 'assets/packet_haldi.jpg'
  },
  {
    id: 'bundle-complete-8',
    name: 'Complete Sprinkld Starter Pack (All 8)',
    subtitle: 'All 4 × 100g blends + all 4 × 200g stone-milled basics',
    badge: 'BEST VALUE · 15% OFF',
    discountPercent: 15,
    featured: true,
    productIds: [
      'chaat-masala-100g', 'chana-masala-100g', 'garam-masala-100g', 'zeeravan-100g',
      'mirchi-200g', 'dhaniya-200g', 'haldi-200g', 'k-mirchi-200g'
    ],
    weight: '8 Pouches (1.2kg total)',
    terroir: 'Complete Launch Box',
    image: 'assets/packet_lal_mirch.jpg'
  }
];

function sprinkldBuildBundleData(bundle, productsList) {
  const products = Array.isArray(productsList) ? productsList : sprinkldGetProducts();
  const included = bundle.productIds
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);
  const regularTotal = included.reduce((sum, p) => sum + Number(p.price || 0), 0);
  const bundlePrice = Math.round(regularTotal * (1 - (Number(bundle.discountPercent || 0) / 100)));
  const savings = Math.max(0, regularTotal - bundlePrice);
  const isAvailable = included.length > 0 && included.every(p => p.status !== 'out_of_stock' && Number(p.stock) > 0);
  const minStock = included.length > 0 ? Math.min(...included.map(p => Number(p.stock || 0))) : 0;
  return {
    ...bundle,
    included,
    regularTotal,
    bundlePrice,
    savings,
    isAvailable,
    minStock
  };
}

function sprinkldReadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch (e) {
    return fallback;
  }
}

function sprinkldGetProducts() {
  const savedVersion = localStorage.getItem(SPRINKLD_KEYS.catalogVersion);
  const saved = sprinkldReadJson(SPRINKLD_KEYS.products, null);

  // Migrate older pre-launch demo catalog cleanly to the 8 launch pouches
  if (savedVersion !== SPRINKLD_CATALOG_VERSION || !Array.isArray(saved) || saved.length === 0) {
    const fresh = SPRINKLD_DEFAULT_PRODUCTS.map(p => ({ ...p }));
    try {
      localStorage.setItem(SPRINKLD_KEYS.catalogVersion, SPRINKLD_CATALOG_VERSION);
      localStorage.setItem(SPRINKLD_KEYS.products, JSON.stringify(fresh));
    } catch (e) {}
    return fresh;
  }

  return saved.map(p => ({ ...p }));
}

function sprinkldSaveProducts(products) {
  try {
    localStorage.setItem(SPRINKLD_KEYS.catalogVersion, SPRINKLD_CATALOG_VERSION);
    localStorage.setItem(SPRINKLD_KEYS.products, JSON.stringify(products));
  } catch (e) {}
}

function sprinkldGetCoupons() {
  const saved = sprinkldReadJson(SPRINKLD_KEYS.coupons, null);
  if (!Array.isArray(saved)) {
    return SPRINKLD_DEFAULT_COUPONS.map(c => ({ ...c }));
  }
  return saved.map(c => ({ ...c }));
}

function sprinkldSaveCoupons(coupons) {
  try {
    localStorage.setItem(SPRINKLD_KEYS.coupons, JSON.stringify(coupons));
  } catch (e) {}
}

function sprinkldFormatINR(value) {
  const num = Number(value) || 0;
  return '₹' + num.toLocaleString('en-IN');
}

function sprinkldGetTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function sprinkldIsCouponExpired(coupon) {
  if (!coupon || !coupon.expiry) return false;
  return coupon.expiry < sprinkldGetTodayISO();
}

function sprinkldValidateCoupon(rawCode, subtotal) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    return { valid: false, message: 'Please enter a coupon code.' };
  }

  const coupons = sprinkldGetCoupons();
  const coupon = coupons.find(c => String(c.code || '').toUpperCase() === code);
  if (!coupon) {
    return { valid: false, message: 'Invalid or unknown coupon code.' };
  }

  if (coupon.status !== 'active') {
    return { valid: false, message: `Coupon ${code} is currently paused or inactive.` };
  }

  if (sprinkldIsCouponExpired(coupon)) {
    return { valid: false, message: `Coupon ${code} expired on ${coupon.expiry}.` };
  }

  const minSpend = Number(coupon.minSpend) || 0;
  if (subtotal < minSpend) {
    return {
      valid: false,
      message: `Add ₹${Math.ceil(minSpend - subtotal)} more to use ${code} (min order ₹${minSpend}).`
    };
  }

  let discount = 0;
  if (coupon.type === 'percent') {
    discount = (subtotal * (Number(coupon.value) || 0)) / 100;
  } else if (coupon.type === 'flat') {
    discount = Math.min(subtotal, Number(coupon.value) || 0);
  }

  const label = coupon.type === 'percent' ? `${coupon.value}%` : `₹${coupon.value}`;
  return {
    valid: true,
    coupon,
    discount,
    label,
    message: `${code} applied! You saved ₹${discount.toFixed(0)} (${label} off).`
  };
}
