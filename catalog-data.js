/**
 * Sprinkld Artisanal Spices — Shared Catalog, Coupons & Storage Layer
 * Single source of truth synced across index.html, shop.html, checkout.html, and admin.html.
 */

const SPRINKLD_KEYS = {
  cart: 'sprinkld_cart',
  products: 'sprinkld_admin_products',
  coupons: 'sprinkld_admin_coupons',
  orders: 'sprinkld_order_history',
  customerInfo: 'sprinkld_customer_info'
};

const SPRINKLD_DEFAULT_PRODUCTS = [
  {
    id: 'packet-lal-mirch',
    name: 'Kashmiri Lal Mirch Powder (200g)',
    category: 'Powdered Packets',
    terroir: 'Kashmir Valley',
    weight: '200gm Pouch',
    shortDesc: 'Vibrant ruby red chili powder with natural mild heat.',
    fullDesc: '100% pure stemless Kashmiri red chillies, stone-milled under 32°C in micro-batches. Packed in a 200gm freshness-lock resealable zipper packet. Delivers deep crimson natural colour with mild, sweet warmth and zero artificial dye.',
    badge: '200g Pouch',
    price: 249,
    originalPrice: 320,
    stock: 84,
    salesCount: 142,
    status: 'in_stock',
    image: 'assets/packet_lal_mirch.jpg'
  },
  {
    id: 'packet-haldi',
    name: 'Lakadong Turmeric Powder (200g)',
    category: 'Powdered Packets',
    terroir: 'Jaintia Hills · Meghalaya',
    weight: '200gm Pouch',
    shortDesc: '>7.5% High Curcumin golden organic turmeric powder.',
    fullDesc: 'World-renowned Lakadong turmeric powder containing >7.5% natural bio-active curcumin. Single-estate stone-ground in micro-batches and sealed in an airtight 200gm ziplock pouch for radiant golden purity.',
    badge: '200g Pouch',
    price: 229,
    originalPrice: 299,
    stock: 96,
    salesCount: 188,
    status: 'in_stock',
    image: 'assets/packet_haldi.jpg'
  },
  {
    id: 'packet-dhaniya',
    name: 'Single-Origin Coriander Powder (200g)',
    category: 'Powdered Packets',
    terroir: 'Ramganj Mandi · Rajasthan',
    weight: '200gm Pouch',
    shortDesc: 'Slow stone-ground coriander with unextracted citrus oils.',
    fullDesc: 'Cold-milled whole coriander seeds with unextracted natural aromatic oils. Delivers fresh citrusy top notes and deep earthen warmth. Packed in a 200gm freshness ziplock pouch.',
    badge: '200g Pouch',
    price: 199,
    originalPrice: 260,
    stock: 120,
    salesCount: 95,
    status: 'in_stock',
    image: 'assets/packet_dhaniya.jpg'
  },
  {
    id: 'packet-garam-masala',
    name: 'Royal Roasted Garam Masala (200g)',
    category: 'Powdered Packets',
    terroir: '12-Spice Master Estate Blend',
    weight: '200gm Pouch',
    shortDesc: 'Slow roasted 12-spice artisanal finishing blend.',
    fullDesc: '12 royal whole spices roasted on iron tava and slow-ground into a deeply fragrant finishing blend. Packed in a 200gm aroma packet. Elevates curries, dals, and gravies with intense aroma.',
    badge: '200g Pouch',
    price: 299,
    originalPrice: 399,
    stock: 45,
    salesCount: 164,
    status: 'in_stock',
    image: 'assets/packet_garam_masala.jpg'
  },
  {
    id: 'packet-poha-masala',
    name: 'Indori Jeeravan Poha Masala (200g)',
    category: 'Powdered Packets',
    terroir: 'Malwa Heritage · Indore',
    weight: '200gm Pouch',
    shortDesc: 'Zesty tangy 16-spice Jeeravan digestive seasoning.',
    fullDesc: 'The authentic Indori Jeeravan secret seasoning containing 16 roasted digestive spices including amchur, black salt, roasted cumin, clove, and dry ginger. Sealed in a 200gm fresh ziplock packet.',
    badge: '200g Pouch',
    price: 219,
    originalPrice: 280,
    stock: 62,
    salesCount: 210,
    status: 'in_stock',
    image: 'assets/packet_poha_masala.jpg'
  },
  {
    id: 'kashmiri-saffron',
    name: 'Kashmiri Mogra Saffron (Grade 1)',
    category: 'Amber Glass Jars',
    terroir: 'Pampore · Kashmir',
    weight: '5g Luxury Tin',
    shortDesc: 'All-red handpicked stigmas with >8.5% crocin.',
    fullDesc: 'Handpicked all-red supreme grade stigmas from the high-altitude fields of Pampore. Lab-certified >8.5% natural crocin content delivers radiant golden saffron strands, exquisite floral aromatics, and rich therapeutic purity.',
    badge: '-20%',
    price: 899,
    originalPrice: 1100,
    stock: 18,
    salesCount: 89,
    status: 'in_stock',
    image: 'assets/product_saffron.jpg'
  },
  {
    id: 'tellicherry-pepper',
    name: 'Tellicherry Extra Bold Black Pepper',
    category: 'Amber Glass Jars',
    terroir: 'Wayanad · Kerala',
    weight: '85g Glass Jar',
    shortDesc: '4.25mm jumbo peppercorns with pine and citrus heat.',
    fullDesc: '4.25mm jumbo sun-cured black peppercorns harvested from old-growth vines in Wayanad. Delivers an initial rush of pine, citrus, and sweet floral terpenes before unfolding into deep, resonant gastronomic heat.',
    badge: '-17%',
    price: 349,
    originalPrice: 420,
    stock: 75,
    salesCount: 112,
    status: 'in_stock',
    image: 'assets/product_pepper.jpg'
  },
  {
    id: 'kashmiri-chilli',
    name: 'Kashmiri Degi Red Chilli Powder',
    category: 'Amber Glass Jars',
    terroir: 'Himalayan Foothills · Kashmir',
    weight: '100g Glass Jar',
    shortDesc: 'Silky crimson powder providing brilliant red color & sweet heat.',
    fullDesc: 'Finely stone-milled under 32°C from stemless, sun-cured Kashmiri whole chillies. Renowned for its radiant natural crimson red pigmentation and gentle, sweet warmth (1,500 SHU) with zero artificial coloring.',
    badge: '-25%',
    price: 299,
    originalPrice: 399,
    stock: 54,
    salesCount: 142,
    status: 'in_stock',
    image: 'assets/product_chilli.jpg'
  },
  {
    id: 'alleppey-cardamom',
    name: 'Alleppey Extra Bold Green Cardamom',
    category: 'Amber Glass Jars',
    terroir: 'Cardamom Hills · Alleppey',
    weight: '100g Glass Jar',
    shortDesc: '8mm plump emerald pods bursting with camphor & citrus oils.',
    fullDesc: '8mm jumbo emerald green pods cultivated in the high-mist rainforest slopes of Alleppey. Packed with dark essential oil-rich seeds bursting with refreshing eucalyptus, floral camphor, and sweet citrus notes.',
    badge: '-15%',
    price: 450,
    originalPrice: 530,
    stock: 28,
    salesCount: 98,
    status: 'in_stock',
    image: 'assets/product_cardamom.jpg'
  },
  {
    id: 'teakwood-vault',
    name: 'Grand Terroir 6-Jar Teakwood Vault',
    category: 'Gift Vaults',
    terroir: 'Multi-Estate Grand Cru',
    weight: '6 x 85g Glass Jars + Brass Spoon',
    shortDesc: 'Handmade teakwood presentation box with 6 single-origins.',
    fullDesc: 'Heirloom handcrafted teakwood vault with vintage brass latches containing 6 single-origin jars: Kashmiri Mogra Saffron, Tellicherry Pepper, Alleppey Cardamom, Salem Turmeric, Royal Fried Rice Kit Botanicals, and Degi Chilli.',
    badge: 'VAULT',
    price: 2899,
    originalPrice: 3500,
    stock: 14,
    salesCount: 64,
    status: 'in_stock',
    image: 'assets/hero_banner_3.jpg'
  },
  {
    id: 'fried-rice-kit',
    name: 'Royal Fried Rice Kit Botanicals',
    category: 'Gift Vaults',
    terroir: 'Imperial Kitchen',
    weight: 'Imperial Masala + Whole Spices Kit',
    shortDesc: 'Complete fragrant botanicals kit for aromatic fried rice.',
    fullDesc: 'Artisanal wok-tossed fried rice botanicals including stone-milled imperial aromatics, Ceylon sweet bark, star anise, tellicherry black peppercorns, and roasted saffron threads for restaurant-grade fragrant fried rice.',
    badge: 'KIT',
    price: 699,
    originalPrice: 850,
    stock: 36,
    salesCount: 156,
    status: 'in_stock',
    image: 'assets/hero_banner_2.jpg'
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
  const saved = sprinkldReadJson(SPRINKLD_KEYS.products, null);
  if (!Array.isArray(saved) || saved.length === 0) {
    return SPRINKLD_DEFAULT_PRODUCTS.map(p => ({ ...p }));
  }

  // Merge in any newly added default storefront IDs missing from older saved lists
  // (e.g., older admin seeds that lacked kashmiri-chilli / alleppey-cardamom / vaults)
  const merged = saved
    .map(p => {
      if (p.id === 'green-cardamom' && !saved.some(x => x.id === 'alleppey-cardamom')) {
        return { ...p, id: 'alleppey-cardamom' };
      }
      return { ...p };
    });

  SPRINKLD_DEFAULT_PRODUCTS.forEach(def => {
    const existing = merged.find(p => p.id === def.id);
    if (!existing) {
      merged.push({ ...def });
    } else if (!existing.shortDesc) {
      existing.shortDesc = def.shortDesc;
      existing.fullDesc = existing.fullDesc || def.fullDesc;
    }
  });

  return merged;
}

function sprinkldSaveProducts(products) {
  try {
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
