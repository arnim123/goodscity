(function () {
  "use strict";

  const DATA = window.GS_DATA || { products: [], collections: [], policies: {} };
  const PRODUCTS = DATA.products;
  const COLLECTIONS = DATA.collections;
  const POLICIES = DATA.policies;
  const PRODUCT_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));
  const PRODUCT_BY_SLUG = new Map(PRODUCTS.map((product) => [product.slug, product]));
  const COLLECTION_BY_SLUG = new Map(COLLECTIONS.map((collection) => [collection.slug, collection]));
  const CATALOG_MIN = Math.min(...PRODUCTS.map((product) => product.price));
  const CATALOG_MAX = Math.ceil(Math.max(...PRODUCTS.map((product) => product.price)) / 100) * 100;
  const STORAGE_CART = "goodscity_ui_cart_v1";
  const STORAGE_WISHLIST = "goodscity_ui_wishlist_v1";
  const MAX_QTY = 10;
  const MAX_FILE_BYTES = 5 * 1024 * 1024;
  const ALLOWED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

  const CONTACT = {
    phoneDisplay: "+91 890 890 1290",
    phoneHref: "tel:+918908901290",
    whatsapp: "https://wa.me/918908901290",
    email: "help@goodscity.in",
    address:
      "DB Brands Pvt. Ltd., Plot No. 5, Mataji Logistics Park, Behind Tilakraj CNG Pump, Urali Dewachi, Mantarwadi, Pune, Maharashtra 412 308",
    map: "https://maps.app.goo.gl/uWXKjJZzg9B5enqF7",
    instagram: "https://www.instagram.com/goodscityindia/",
    facebook: "https://m.facebook.com/GoodscityIndia-103906058754053",
    linkedin: "https://www.linkedin.com/in/goodscity-india-752387223/",
    youtube: "https://www.youtube.com/channel/UCKriRgwg-LXmTLyYCcY6M7Q"
  };

  const TAG_DEFS = [
    {
      id: "portable",
      label: "Portable & travel",
      test: (product) => /portable|cordless|wireless|travel|foldable|suitcase/i.test(productText(product))
    },
    {
      id: "rechargeable",
      label: "USB / rechargeable",
      test: (product) => /rechargeable|usb|type-c|battery/i.test(productText(product))
    },
    {
      id: "everyday",
      label: "Everyday essential",
      test: (product) => /everyday|daily|home/i.test(productText(product))
    },
    {
      id: "warranty",
      label: "1-year warranty",
      test: (product) => /1[- ]year warranty/i.test(productText(product))
    }
  ];

  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>',
    heart:
      '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
    bag: '<path d="M5.5 8h13l1 12h-15l1-12Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "arrow-left": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    "arrow-up-right": '<path d="M7 17 17 7M8 7h9v9"/>',
    "chevron-right": '<path d="m9 6 6 6-6 6"/>',
    "chevron-down": '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    shield:
      '<path d="M12 3 4.5 6v5.5c0 4.7 3.2 7.5 7.5 9.5 4.3-2 7.5-4.8 7.5-9.5V6L12 3Z"/><path d="m8.5 12 2.3 2.3 4.7-5"/>',
    headset:
      '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.5" y="12" width="4" height="6" rx="2"/><rect x="17.5" y="12" width="4" height="6" rx="2"/><path d="M20 18v1a3 3 0 0 1-3 3h-3"/>',
    sparkles:
      '<path d="m12 3 1.3 3.7L17 8l-3.7 1.3L12 13l-1.3-3.7L7 8l3.7-1.3L12 3Z"/><path d="m5 14 .8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14ZM19 14l.6 1.4L21 16l-1.4.6L19 18l-.6-1.4L17 16l1.4-.6L19 14Z"/>',
    users:
      '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    leaf: '<path d="M20 4C12 4 5 8 5 15c0 2 1.2 3.8 3 5 6-1 12-5 12-16Z"/><path d="M4 21c3-6 7-9 12-11"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9.5 20v-6h5v6"/>',
    phone:
      '<path d="M21 16.5v3a2 2 0 0 1-2.2 2A18 18 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.5 11a15 15 0 0 0 4.5 4.5l1.3-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    "map-pin": '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15M15 6v15"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    truck: '<path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/><circle cx="7" cy="6" r="1.5"/><circle cx="16" cy="12" r="1.5"/><circle cx="12" cy="18" r="1.5"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
    "rotate-ccw": '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/>',
    "zoom-in": '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M10.5 7.5v6M7.5 10.5h6"/>',
    message: '<path d="M21 12a8 8 0 0 1-8 8H5l-3 2V11a8 8 0 0 1 8-8h3a8 8 0 0 1 8 9Z"/><path d="M8 10h8M8 14h5"/>',
    wrench: '<path d="M14.5 6.5a4.5 4.5 0 0 0-6 6L3 18l3 3 5.5-5.5a4.5 4.5 0 0 0 6-6l-3 3-3-3 3-3Z"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    quote: '<path d="M9 11H4a1 1 0 0 1-1-1V7a4 4 0 0 1 4-4h2v3H7a1 1 0 0 0-1 1v1h3v7H4l-1-4M21 11h-5a1 1 0 0 1-1-1V7a4 4 0 0 1 4-4h2v3h-2a1 1 0 0 0-1 1v1h3v7h-5l-1-4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13"/><path d="M12 8H8.5a2.5 2.5 0 1 1 0-5C11 3 12 8 12 8ZM12 8h3.5a2.5 2.5 0 1 0 0-5C13 3 12 8 12 8Z"/>',
    "credit-card": '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8a1 1 0 0 1 1-1Z"/>',
    linkedin: '<rect x="3" y="9" width="4" height="12" rx=".5"/><circle cx="5" cy="5" r="2"/><path d="M11 21V9h4v2a5 5 0 0 1 4-2c2.5 0 3.5 1.7 3.5 4.7V21h-4v-6.5c0-1.5-.5-2.5-1.8-2.5-1.5 0-2.2 1-2.2 2.8V21h-3.5Z"/>',
    youtube: '<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z"/>',
    whatsapp:
      '<path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8.5 8.5c.3 3 2.8 5.6 5.8 6.2.8.1 1.5-.5 1.7-1.3l-2-1-1 .9c-1.2-.5-2.2-1.5-2.8-2.7l.9-1-1-2c-.9.2-1.6.9-1.6 1.9Z"/>'
  };

  function icon(name, extraClass = "") {
    return `<svg class="icon ${extraClass}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.info}</svg>`;
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeAttr(value) {
    return escapeHTML(value).replace(/`/g, "&#096;");
  }

  function formatINR(value) {
    return `₹${Number(value).toLocaleString("en-IN")}`;
  }

  function productUrl(product) {
    return `/product/${product.slug}/`;
  }

  function productDocumentTitle(product) {
    const name = String(product.shortName || product.name || "").trim();
    const sku = String(product.sku || "").trim();
    if (!sku) return name || "GoodsCity";
    const lowerName = name.toLowerCase();
    const lowerSku = sku.toLowerCase();
    if (lowerName.includes(lowerSku)) return name;
    if (lowerSku.includes(lowerName)) return sku;
    return `${name} ${sku}`;
  }

  function collectionUrl(slug) {
    return `/product-category/${slug}/`;
  }

  function productText(product) {
    const collection = COLLECTION_BY_SLUG.get(product.collection)?.name || "";
    return [
      product.name,
      product.shortName,
      product.sku,
      product.storeCategory,
      collection,
      product.shortDescription,
      product.description,
      ...(product.features || []),
      ...(product.specs || []).map((spec) => `${spec.label} ${spec.value}`)
    ].join(" ");
  }

  function savings(product) {
    return Math.max(0, Number(product.compareAt || product.price) - Number(product.price));
  }

  function discountPercent(product) {
    if (!product.compareAt || product.compareAt <= product.price) return 0;
    return Math.round((savings(product) / product.compareAt) * 100);
  }

  function normalizePath(pathname) {
    let path = pathname || "/";
    try {
      path = decodeURIComponent(path);
    } catch (_) {
      path = pathname || "/";
    }
    path = path.replace(/\/+$/, "");
    return path || "/";
  }

  function normalizeQuery(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function collectionCount(slug) {
    return PRODUCTS.filter((product) => product.collection === slug).length;
  }

  function catalogSnapshot(collectionSlug = null) {
    const items = collectionSlug
      ? PRODUCTS.filter((product) => product.collection === collectionSlug)
      : PRODUCTS;
    const prices = items.map((product) => product.price);
    return {
      count: items.length,
      inStock: items.filter((product) => product.stock === "in").length,
      minPrice: prices.length ? Math.min(...prices) : 0,
      bestDiscount: items.length ? Math.max(...items.map(discountPercent)) : 0
    };
  }

  function departmentCount(department) {
    return PRODUCTS.filter((product) => product.storeCategory === department).length;
  }

  function tagCount(tagId) {
    const definition = TAG_DEFS.find((tag) => tag.id === tagId);
    return definition ? PRODUCTS.filter(definition.test).length : 0;
  }

  function getDepartments() {
    return [...new Set(PRODUCTS.map((product) => product.storeCategory))].sort((a, b) => a.localeCompare(b));
  }

  function readStored(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function loadCart() {
    const stored = readStored(STORAGE_CART, []);
    if (!Array.isArray(stored)) return [];
    return stored
      .map((item) => ({ id: String(item.id || ""), qty: Math.max(1, Math.min(MAX_QTY, Number(item.qty) || 1)) }))
      .filter((item) => PRODUCT_BY_ID.has(item.id));
  }

  function loadWishlist() {
    const stored = readStored(STORAGE_WISHLIST, []);
    if (!Array.isArray(stored)) return [];
    return [...new Set(stored.filter((id) => PRODUCT_BY_ID.has(String(id))).map(String))];
  }

  const state = {
    cart: loadCart(),
    wishlist: loadWishlist(),
    drawer: null,
    searchOpen: false,
    searchQuery: "",
    modal: null,
    lightboxIndex: null,
    chatOpen: false,
    lastFocus: null,
    shop: null,
    pdp: null,
    homeSpotlight: 0,
    formSnapshot: null,
    catalogTimer: null,
    searchPageTimer: null,
    searchPageQuery: ""
  };

  function saveCart() {
    try {
      window.localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
    } catch (_) {
      /* Local persistence is optional. */
    }
  }

  function saveWishlist() {
    try {
      window.localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(state.wishlist));
    } catch (_) {
      /* Local persistence is optional. */
    }
  }

  function cartDetails() {
    return state.cart
      .map((item) => ({ product: PRODUCT_BY_ID.get(item.id), qty: item.qty }))
      .filter((item) => item.product);
  }

  function cartTotals() {
    return cartDetails().reduce(
      (totals, item) => {
        totals.count += item.qty;
        totals.subtotal += item.product.price * item.qty;
        totals.original += Number(item.product.compareAt || item.product.price) * item.qty;
        return totals;
      },
      { count: 0, subtotal: 0, original: 0 }
    );
  }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function showToast(message, iconName = "check") {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `${icon(iconName)}<span>${escapeHTML(message)}</span>`;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 2600);
  }

  function productCard(product, options = {}) {
    const saved = state.wishlist.includes(product.id);
    const isOut = product.stock !== "in";
    const discount = discountPercent(product);
    const collection = COLLECTION_BY_SLUG.get(product.collection);
    const loading = options.eager ? "eager" : "lazy";
    const badges = [];
    if (discount > 0) badges.push(`<span class="product-badge sale">Save ${discount}%</span>`);
    if (isOut) badges.push('<span class="product-badge out">Out of stock</span>');
    if (!isOut && !discount && product.badge) badges.push(`<span class="product-badge">${escapeHTML(product.badge)}</span>`);

    return `
      <article class="product-card${isOut ? " is-out" : ""}" data-product-card="${escapeAttr(product.id)}">
        <div class="product-media">
          <a class="product-image-link" href="${productUrl(product)}" aria-label="View ${escapeAttr(product.name)}">
            <img class="product-image" src="${escapeAttr(product.cardImage)}" alt="${escapeAttr(product.name)} by GoodsCity" width="300" height="300" loading="${loading}" decoding="async" />
          </a>
          <div class="product-badges">${badges.join("")}</div>
          <button class="wishlist-btn${saved ? " is-active" : ""}" type="button" data-action="toggle-wishlist" data-id="${escapeAttr(product.id)}" aria-pressed="${saved}" aria-label="${saved ? "Remove" : "Save"} ${escapeAttr(product.shortName)} ${saved ? "from" : "to"} wishlist">
            ${icon("heart")}
          </button>
        </div>
        <div class="product-info">
          <div class="product-eyebrow-row">
            <span class="product-category-label">${escapeHTML(collection?.name || product.storeCategory)}</span>
            <span class="product-sku">${escapeHTML(product.sku)}</span>
          </div>
          <h3 class="product-title"><a href="${productUrl(product)}">${escapeHTML(product.shortName)}</a></h3>
          <div class="price-row">
            <span class="price-now">${formatINR(product.price)}</span>
            ${product.compareAt > product.price ? `<span class="price-was">${formatINR(product.compareAt)}</span><span class="price-save">Save ${formatINR(savings(product))}</span>` : ""}
          </div>
          <span class="product-status-note${isOut ? " out" : ""}">${isOut ? "Currently out of stock" : "In stock · ready to bring home"}</span>
          <div class="card-shop-actions">
            <button class="product-add-btn" type="button" data-action="add-to-cart" data-id="${escapeAttr(product.id)}" ${isOut ? "disabled" : ""}>
              ${icon("bag", "icon-sm")}<span>${isOut ? "Out of stock" : "Add to Cart"}</span>
            </button>
            <button class="product-quick-btn" type="button" data-action="quick-view" data-id="${escapeAttr(product.id)}" aria-label="Quick view ${escapeAttr(product.shortName)}" title="Quick view">
              ${icon("eye", "icon-sm")}
            </button>
          </div>
        </div>
      </article>`;
  }

  function renderSkeletons(count = 8) {
    return `<div class="product-grid" aria-label="Loading products" aria-busy="true">${Array.from({ length: count }, () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton skeleton-media"></div>
        <div class="skeleton skeleton-line short"></div>
        <div class="skeleton skeleton-line medium"></div>
        <div class="skeleton skeleton-line short"></div>
      </div>`).join("")}</div>`;
  }

  function socialLinks() {
    return `
      <a href="${CONTACT.instagram}" target="_blank" rel="noopener noreferrer" aria-label="GoodsCity on Instagram">${icon("instagram")}</a>
      <a href="${CONTACT.facebook}" target="_blank" rel="noopener noreferrer" aria-label="GoodsCity on Facebook">${icon("facebook")}</a>
      <a href="${CONTACT.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="GoodsCity on LinkedIn">${icon("linkedin")}</a>
      <a href="${CONTACT.youtube}" target="_blank" rel="noopener noreferrer" aria-label="GoodsCity on YouTube">${icon("youtube")}</a>
      <a href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="GoodsCity on WhatsApp">${icon("whatsapp")}</a>`;
  }

  function breadcrumb(items) {
    return `<nav class="breadcrumb" aria-label="Breadcrumb">${items.map((item, index) => {
      const part = item.href && index < items.length - 1
        ? `<a href="${item.href}">${escapeHTML(item.label)}</a>`
        : `<span aria-current="${index === items.length - 1 ? "page" : "false"}">${escapeHTML(item.label)}</span>`;
      return `${index > 0 ? icon("chevron-right") : ""}${part}`;
    }).join("")}</nav>`;
  }

  const HOME_SPOTLIGHT_IDS = ["gc281", "gc0111", "gc271"];

  function renderHomeSpotlight() {
    const product = PRODUCT_BY_ID.get(HOME_SPOTLIGHT_IDS[state.homeSpotlight % HOME_SPOTLIGHT_IDS.length]);
    const isOut = product.stock !== "in";
    const discount = discountPercent(product);
    const collection = COLLECTION_BY_SLUG.get(product.collection);
    const tabs = HOME_SPOTLIGHT_IDS.map((id, index) => {
      const tabProduct = PRODUCT_BY_ID.get(id);
      return `<button class="spotlight-tab${index === state.homeSpotlight ? " is-active" : ""}" type="button" data-action="spotlight-tab" data-index="${index}" aria-pressed="${index === state.homeSpotlight}">${escapeHTML(tabProduct.shortName)}</button>`;
    }).join("");

    return `
      <div class="spotlight">
        <div class="spotlight-media">
          <span class="pill">${escapeHTML(product.badge || "Good living edit")}</span>
          <img src="${escapeAttr(product.images[0])}" alt="${escapeAttr(product.name)} by GoodsCity" width="640" height="640" loading="lazy" decoding="async" />
        </div>
        <div class="spotlight-content">
          <span class="eyebrow">${escapeHTML(collection?.name || "The GoodsCity edit")}</span>
          <h2 class="spotlight-title">${escapeHTML(product.shortName)}</h2>
          <p class="spotlight-desc">${escapeHTML(product.description)}</p>
          <ul class="spotlight-features">
            ${product.features.slice(0, 4).map((feature) => `<li>${icon("check")}<span>${escapeHTML(feature)}</span></li>`).join("")}
          </ul>
          <div class="spotlight-buy">
            <button class="btn btn-light" type="button" data-action="add-to-cart" data-id="${escapeAttr(product.id)}" ${isOut ? "disabled" : ""}>${icon("bag")}<span>${isOut ? "Out of stock" : "Add to Cart"}</span></button>
            <div class="spotlight-price"><strong>${formatINR(product.price)}</strong>${product.compareAt > product.price ? `<del>${formatINR(product.compareAt)}</del>` : ""}${discount > 0 ? `<span class="spotlight-save">Save ${discount}%</span>` : ""}</div>
            <a class="text-link" href="${productUrl(product)}">Explore the product ${icon("arrow-right", "icon-sm")}</a>
          </div>
          <div class="spotlight-tabs" role="group" aria-label="Switch featured product">${tabs}</div>
        </div>
      </div>`;
  }

  function renderHomePage() {
    const featured = PRODUCTS.filter((product) => product.featured).slice(0, 8);
    const heroProduct = PRODUCT_BY_ID.get("gc281") || PRODUCTS[0];
    const heroSecondary = PRODUCT_BY_ID.get("gc0111") || PRODUCTS.find((product) => product.id !== heroProduct.id) || heroProduct;
    const heroDiscount = discountPercent(heroProduct);
    const heroOut = heroProduct.stock !== "in";
    const dealItems = PRODUCTS
      .filter((product) => product.stock === "in" && discountPercent(product) > 0)
      .sort((a, b) => discountPercent(b) - discountPercent(a) || savings(b) - savings(a))
      .slice(0, 4);
    const topDealDiscount = dealItems.length ? discountPercent(dealItems[0]) : 0;
    const collectionFromPrice = (slug) => Math.min(...PRODUCTS.filter((product) => product.collection === slug).map((product) => product.price));
    const sceneItems = [
      { id: "multicook" },
      { id: "gc0111" },
      { id: "gc151" },
      { id: "gc171" }
    ];
    const values = [
      { title: "Innovative Products", icon: "sparkles", text: "Reliable, high-performance products developed in-house by blending traditional expertise with modern technology." },
      { title: "Seamless Daily Life", icon: "leaf", text: "Thoughtfully designed appliances that make everyday routines simpler, calmer and more refreshing." },
      { title: "Suitable for All Ages", icon: "users", text: "From the first cup of chai to family dinners, our products are made to fit every age and every day." },
      { title: "365 Days Customer Support", icon: "headset", text: "Dedicated help for product guidance, spare-part assistance and whatever else keeps your home moving." }
    ];
    const trustItems = [
      { icon: "shield", title: "1-Year Warranty", text: "On GoodsCity products" },
      { icon: "headset", title: "365 Days Support", text: "Dedicated customer support" },
      { icon: "wrench", title: "Spare-Part Assistance", text: "Help keeping things going" },
      { icon: "users", title: "Product Guidance", text: "For every age and everyday" }
    ];

    return `
      <div class="densely-enter home-commerce">
        <section class="hero hero-commerce" aria-labelledby="hero-title">
          <div class="container hero-grid">
            <div class="hero-copy">
              <span class="eyebrow">Home appliances, thoughtfully chosen</span>
              <h1 class="hero-title" id="hero-title"><span>Bring</span> <span><em>Great</em> Things</span> <span>Home.</span></h1>
              <p class="lead">Shop thoughtfully designed appliances for everyday life at every age — with clear prices, honest stock states and support that stays close.</p>
              <form class="hero-search-form" id="hero-search-form" role="search">
                <label class="sr-only" for="hero-search-input">Search the GoodsCity collection</label>
                <span class="hero-search-icon">${icon("search")}</span>
                <input id="hero-search-input" name="q" type="search" placeholder="Search steamer, kettle, GC-281…" autocomplete="off" />
                <button class="btn btn-primary" type="submit">Search</button>
              </form>
              <div class="hero-actions">
                <a class="btn btn-primary" href="/shop/">Shop the Collection ${icon("arrow-right", "icon-sm")}</a>
                <a class="btn btn-outline" href="#rituals">Shop by Category</a>
              </div>
              <ul class="hero-trust" aria-label="Our promises">
                <li>${icon("shield", "icon-sm")}1-Year Warranty</li>
                <li>${icon("headset", "icon-sm")}365 Days of Support</li>
                <li>${icon("users", "icon-sm")}Designed for All Ages</li>
              </ul>
            </div>
            <div class="hero-stage" aria-label="Featured GoodsCity products">
              <div class="hero-arch" aria-hidden="true"></div>
              <a class="hero-browse-pill" href="/shop/">${icon("bag", "icon-sm")} Shop all ${PRODUCTS.length} pieces ${icon("arrow-right", "icon-sm")}</a>
              <img class="hero-product-side" src="${escapeAttr(heroSecondary.cardImage)}" alt="${escapeAttr(heroSecondary.name)}" width="300" height="300" decoding="async" />
              <img class="hero-product-main" src="${escapeAttr(heroProduct.cardImage)}" alt="${escapeAttr(heroProduct.name)}" width="300" height="300" fetchpriority="high" decoding="async" />
              <div class="hero-shop-card">
                <span class="hero-shop-kicker">Featured piece · ${escapeHTML(heroProduct.sku)}</span>
                <h2>${escapeHTML(heroProduct.shortName)}</h2>
                <div class="hero-shop-price">
                  <strong>${formatINR(heroProduct.price)}</strong>
                  ${heroProduct.compareAt > heroProduct.price ? `<del>${formatINR(heroProduct.compareAt)}</del><span>Save ${heroDiscount}%</span>` : ""}
                </div>
                <div class="hero-shop-actions">
                  <button class="btn btn-primary btn-sm" type="button" data-action="add-to-cart" data-id="${escapeAttr(heroProduct.id)}" ${heroOut ? "disabled" : ""}>${icon("bag", "icon-sm")}<span>${heroOut ? "Out of stock" : "Add to Cart"}</span></button>
                  <a class="btn btn-outline btn-sm" href="${productUrl(heroProduct)}">View details</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="home-trust-rail" aria-label="GoodsCity shopping promises">
          <div class="container">
            <ul class="home-trust-grid">
              ${trustItems.map((item) => `<li><span class="home-trust-icon">${icon(item.icon)}</span><span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.text)}</small></span></li>`).join("")}
            </ul>
          </div>
        </section>

        <section class="section home-rituals-section" id="rituals" aria-labelledby="rituals-title">
          <div class="container">
            <div class="section-head">
              <div>
                <span class="eyebrow">Shop by Everyday Ritual</span>
                <h2 class="display-title" id="rituals-title">Shop by category,<br /><em>find it faster.</em></h2>
              </div>
              <a class="text-link" href="/shop/">Shop all ${PRODUCTS.length} pieces ${icon("arrow-right", "icon-sm")}</a>
            </div>
            <div class="collection-grid home-collection-grid">
              ${COLLECTIONS.map((collection) => `
                <a class="collection-card" href="${collectionUrl(collection.slug)}" data-mode="${escapeAttr(collection.imageMode)}" style="background-color: ${escapeAttr(collection.tone)}">
                  <div class="collection-card-copy">
                    <span class="collection-kicker">${escapeHTML(collection.kicker)}</span>
                    <h3>${escapeHTML(collection.name)}</h3>
                    <span class="collection-price">From ${formatINR(collectionFromPrice(collection.slug))}</span>
                  </div>
                  <img class="collection-image" src="${escapeAttr(collection.image)}" alt="${escapeAttr(collection.name)} collection" width="1000" height="1000" loading="lazy" decoding="async" />
                  <div class="collection-meta">
                    <span class="collection-count">${collectionCount(collection.slug)} pieces</span>
                    <span class="collection-arrow">${icon("arrow-up-right")}</span>
                  </div>
                </a>`).join("")}
            </div>
          </div>
        </section>

        <section class="section featured-section home-featured-section" id="featured" aria-labelledby="featured-title">
          <div class="container">
            <div class="section-head">
              <div>
                <span class="eyebrow">The Good Living Edit</span>
                <h2 class="display-title" id="featured-title">Shop the <em>Good Living Edit.</em></h2>
              </div>
              <div class="home-section-aside">
                <p class="lead">Everyday helpers for the kitchen, wardrobe and every corner in between — with prices and availability right on the card.</p>
                <a class="text-link" href="#value-edit">See current savings ${icon("arrow-right", "icon-sm")}</a>
              </div>
            </div>
            <div class="product-grid">${featured.map((product) => productCard(product)).join("")}</div>
            <div class="featured-footer"><a class="btn btn-outline" href="/shop/">Explore all ${PRODUCTS.length} pieces ${icon("arrow-right", "icon-sm")}</a></div>
          </div>
        </section>

        <section class="section home-value-section" id="value-edit" aria-labelledby="value-title">
          <div class="container">
            <div class="home-value-panel">
              <div class="section-head">
                <div>
                  <span class="eyebrow">The Price Edit</span>
                  <h2 class="display-title" id="value-title">Good prices,<br /><em>thoughtfully chosen.</em></h2>
                </div>
                <div class="home-section-aside">
                  <p class="lead">Save up to ${topDealDiscount}% on selected pieces while their listed prices and stock are available.</p>
                  <a class="text-link" href="/shop/">View all pieces ${icon("arrow-right", "icon-sm")}</a>
                </div>
              </div>
              <div class="product-grid home-value-grid">${dealItems.map((product) => productCard(product)).join("")}</div>
            </div>
          </div>
        </section>

        <section class="section spotlight-wrap home-spotlight-section" aria-labelledby="spotlight-kicker-title">
          <div class="container">
            <div class="spotlight-kicker">
              <span class="eyebrow" id="spotlight-kicker-title">GoodsCity product spotlight</span>
            </div>
            <div id="home-spotlight">${renderHomeSpotlight()}</div>
          </div>
        </section>

        <section class="section scene-section home-scene-section" aria-labelledby="scene-title">
          <div class="container">
            <div class="scene-shell">
              <div class="scene-header">
                <div>
                  <span class="eyebrow">The Home Edit</span>
                  <h2 class="display-title" id="scene-title">Shop the <em>Home.</em></h2>
                </div>
                <p>Four everyday favourites, hand-picked for the rooms where life happens. Open a product or take a quick look without leaving the page.</p>
              </div>
              <div class="scene-grid" aria-label="Featured GoodsCity products">
                ${sceneItems.map((item, index) => {
                  const product = PRODUCT_BY_ID.get(item.id);
                  const category = COLLECTION_BY_SLUG.get(product.collection)?.name || "GoodsCity";
                  const productDiscount = discountPercent(product);
                  return `<article class="scene-card">
                    <a class="scene-card-media" href="${productUrl(product)}" aria-label="View ${escapeAttr(product.shortName)}">
                      <span class="scene-card-index">0${index + 1}</span>
                      <img src="${escapeAttr(product.cardImage)}" alt="${escapeAttr(product.name)}" width="300" height="300" loading="lazy" decoding="async" />
                    </a>
                    <div class="scene-card-copy">
                      <div>
                        <span class="scene-card-category">${escapeHTML(category)}</span>
                        <h3><a href="${productUrl(product)}">${escapeHTML(product.shortName)}</a></h3>
                      </div>
                      <div class="scene-card-meta">
                        <div class="scene-card-price">
                          <strong>${formatINR(product.price)}</strong>
                          ${product.compareAt > product.price ? `<del>${formatINR(product.compareAt)}</del><span>${productDiscount}% off</span>` : ""}
                        </div>
                        <button class="scene-card-quick" type="button" data-action="quick-view" data-id="${escapeAttr(product.id)}" aria-label="Quick view ${escapeAttr(product.shortName)}">
                          ${icon("plus", "icon-sm")}<span>Quick view</span>
                        </button>
                      </div>
                    </div>
                  </article>`;
                }).join("")}
              </div>
            </div>
          </div>
        </section>

        <section class="section home-why-section" aria-labelledby="why-title">
          <div class="container">
            <div class="why-intro home-why-intro">
              <div>
                <span class="eyebrow">Why GoodsCity</span>
                <h2 class="display-title" id="why-title">Built well.<br /><em>Chosen easily.</em></h2>
              </div>
              <p class="lead">Four practical reasons our home appliances are designed to fit into everyday life — and backed after they arrive.</p>
            </div>
            <div class="values-grid home-values-grid">
              ${values.map((value, index) => `
                <article class="value-item">
                  <span class="value-index">0${index + 1}</span>
                  <span class="value-icon">${icon(value.icon, "icon-lg")}</span>
                  <h3>${escapeHTML(value.title)}</h3>
                  <p>${escapeHTML(value.text)}</p>
                </article>`).join("")}
            </div>
          </div>
        </section>

        <section class="section home-story-section" aria-labelledby="story-title">
          <div class="container about-teaser-grid">
            <div class="about-collage" aria-label="GoodsCity product collage">
              <div class="collage-main"><img src="/images/lifestyle/multicook-kettle.png" alt="GoodsCity Electric Multi Cook Kettle" width="1000" height="1000" loading="lazy" decoding="async" /></div>
              <div class="collage-small"><img src="/images/products/gc0111.jpg" alt="GoodsCity Garment Steamer" width="300" height="300" loading="lazy" decoding="async" /></div>
              <div class="collage-seal">1 lakh+<br />customers</div>
            </div>
            <div class="about-teaser-copy">
              <span class="eyebrow">Our story</span>
              <h2 class="display-title" id="story-title">A little tradition.<br /><em>A lot of today.</em></h2>
              <p class="lead">GoodsCity blends 40 years of traditional expertise with 10 years of modern technology to create reliable, high-performance in-house products. In the last four years, we have become a startup loved by more than one lakh customers.</p>
              <div class="proof-stats">
                <div class="proof-stat"><strong>40</strong><span>Years of expertise</span></div>
                <div class="proof-stat"><strong>10</strong><span>Years of modern tech</span></div>
                <div class="proof-stat"><strong>1 lakh+</strong><span>Customers in 4 years</span></div>
              </div>
              <a class="btn btn-dark" href="/about-us/">Our Story ${icon("arrow-right", "icon-sm")}</a>
            </div>
          </div>
        </section>

        <section class="section home-support-section" aria-labelledby="support-title">
          <div class="container">
            <div class="support-band">
              <div class="support-copy">
                <span class="eyebrow">Support &amp; Care</span>
                <h2 class="display-title" id="support-title">Here for you,<br /><em>long after.</em></h2>
                <p class="lead">A 1-year warranty, 365 days of dedicated customer support, spare-part assistance and real product guidance — whenever you need us.</p>
                <a class="btn btn-dark" href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")} Chat on WhatsApp</a>
              </div>
              <div class="support-actions">
                <a class="support-action" href="/warranty-registration/">
                  <div class="support-action-top"><span class="support-action-icon">${icon("shield")}</span>${icon("arrow-up-right", "icon-sm")}</div>
                  <h3>Warranty Registration</h3>
                </a>
                <a class="support-action" href="/complaint-form/">
                  <div class="support-action-top"><span class="support-action-icon">${icon("message")}</span>${icon("arrow-up-right", "icon-sm")}</div>
                  <h3>Complaint Form</h3>
                </a>
                <a class="support-action" href="/extended-warranty/">
                  <div class="support-action-top"><span class="support-action-icon">${icon("calendar")}</span>${icon("arrow-up-right", "icon-sm")}</div>
                  <h3>Extended Warranty</h3>
                </a>
                <a class="support-action" href="/contact-us/">
                  <div class="support-action-top"><span class="support-action-icon">${icon("headset")}</span>${icon("arrow-up-right", "icon-sm")}</div>
                  <h3>Contact Us</h3>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section class="section home-bulk-section" aria-labelledby="bulk-title">
          <div class="container">
            <div class="bulk-banner">
              <div class="bulk-copy">
                <span class="eyebrow">Return gifts &amp; bulk orders</span>
                <h2 class="display-title" id="bulk-title">Good living,<br /><em>shared.</em></h2>
                <p>Planning a celebration, corporate gifting or a bulk order? Talk to us about thoughtful GoodsCity products for your people.</p>
                <a class="btn btn-light" href="/contact-us/?subject=Bulk%20or%20return%20gift%20enquiry">Talk to Us ${icon("arrow-right", "icon-sm")}</a>
              </div>
              <div class="bulk-visual"><img src="/images/lifestyle/juicer-set.png" alt="GoodsCity Portable USB Juicer GC-141" width="1600" height="1600" loading="lazy" decoding="async" /></div>
            </div>
          </div>
        </section>
      </div>`;
  }
  function formatAttr(value) {
    return String(value);
  }

  function ensureShopState(routeCollection = null) {
    const routeKey = normalizePath(window.location.pathname);
    if (!state.shop || state.shop.routeKey !== routeKey) {
      state.shop = {
        routeKey,
        query: "",
        collections: new Set(routeCollection ? [routeCollection] : []),
        departments: new Set(),
        tags: new Set(),
        stockOnly: false,
        maxPrice: CATALOG_MAX,
        sort: "featured",
        view: "grid",
        visible: 8,
        loading: true
      };
    }
    return state.shop;
  }

  function filteredCatalog() {
    const shop = ensureShopState();
    const query = normalizeQuery(shop.query);
    const terms = query.split(" ").filter(Boolean);
    const list = PRODUCTS.filter((product) => {
      const haystack = normalizeQuery(productText(product));
      if (terms.length && !terms.every((term) => haystack.includes(term))) return false;
      if (shop.collections.size && !shop.collections.has(product.collection)) return false;
      if (shop.departments.size && !shop.departments.has(product.storeCategory)) return false;
      if (shop.stockOnly && product.stock !== "in") return false;
      if (product.price > shop.maxPrice) return false;
      if (shop.tags.size) {
        for (const tagId of shop.tags) {
          const definition = TAG_DEFS.find((tag) => tag.id === tagId);
          if (!definition || !definition.test(product)) return false;
        }
      }
      return true;
    });

    const sorters = {
      featured: (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || PRODUCTS.indexOf(a) - PRODUCTS.indexOf(b),
      "price-low": (a, b) => a.price - b.price,
      "price-high": (a, b) => b.price - a.price,
      name: (a, b) => a.shortName.localeCompare(b.shortName),
      savings: (a, b) => savings(b) - savings(a)
    };
    return list.sort(sorters[shop.sort] || sorters.featured);
  }

  function renderCollectionPills() {
    const shop = ensureShopState();
    const allActive = shop.collections.size === 0 && shop.maxPrice >= CATALOG_MAX;
    const underActive = shop.maxPrice === 2000;
    return `
      <nav class="category-pills" id="collection-pills" aria-label="Shop by collection">
        <a class="category-pill${allActive ? " is-active" : ""}" href="/shop/">All pieces <small>${PRODUCTS.length}</small></a>
        ${COLLECTIONS.map((collection) => {
          const active = shop.collections.size === 1 && shop.collections.has(collection.slug);
          return `<a class="category-pill${active ? " is-active" : ""}" href="${collectionUrl(collection.slug)}">${escapeHTML(collection.name)} <small>${collectionCount(collection.slug)}</small></a>`;
        }).join("")}
        <button class="category-pill${underActive ? " is-active" : ""}" type="button" data-action="set-max-price" data-value="2000" aria-pressed="${underActive}">Under ₹2,000</button>
      </nav>`;
  }

  function renderFilterGroups(scope) {
    const shop = ensureShopState();
    const departments = getDepartments();
    return `
      <div class="filter-group">
        <h2 class="filter-title"><span>Everyday ritual</span>${shop.collections.size ? `<small>${shop.collections.size} selected</small>` : ""}</h2>
        <div class="filter-options">
          ${COLLECTIONS.map((collection) => {
            const active = shop.collections.has(collection.slug);
            return `<button class="filter-option${active ? " is-active" : ""}" type="button" data-action="toggle-filter-collection" data-value="${escapeAttr(collection.slug)}" aria-pressed="${active}"><span>${escapeHTML(collection.name)}</span><small>${collectionCount(collection.slug)}</small></button>`;
          }).join("")}
        </div>
      </div>
      <div class="filter-group">
        <h2 class="filter-title"><span>Department</span>${shop.departments.size ? `<small>${shop.departments.size} selected</small>` : ""}</h2>
        <div class="filter-options">
          ${departments.map((department) => {
            const active = shop.departments.has(department);
            return `<button class="filter-option${active ? " is-active" : ""}" type="button" data-action="toggle-filter-department" data-value="${escapeAttr(department)}" aria-pressed="${active}"><span>${escapeHTML(department)}</span><small>${departmentCount(department)}</small></button>`;
          }).join("")}
        </div>
      </div>
      <div class="filter-group">
        <h2 class="filter-title"><span>Availability</span></h2>
        <label class="checkbox-row" for="${scope}-stock"><input id="${scope}-stock" type="checkbox" data-filter-stock ${shop.stockOnly ? "checked" : ""} /><span>In stock only</span></label>
      </div>
      <div class="filter-group">
        <h2 class="filter-title"><span>Price</span></h2>
        <div class="price-values"><span>Up to</span><strong id="${scope}-price-value">${formatINR(shop.maxPrice)}</strong></div>
        <div class="range-field">
          <label for="${scope}-price">Maximum price</label>
          <input id="${scope}-price" type="range" min="${CATALOG_MIN}" max="${CATALOG_MAX}" step="100" value="${shop.maxPrice}" data-filter-price />
        </div>
      </div>
      <div class="filter-group">
        <h2 class="filter-title"><span>Good for</span>${shop.tags.size ? `<small>${shop.tags.size} selected</small>` : ""}</h2>
        <div class="filter-options">
          ${TAG_DEFS.map((tag) => {
            const active = shop.tags.has(tag.id);
            return `<button class="filter-option${active ? " is-active" : ""}" type="button" data-action="toggle-filter-tag" data-value="${escapeAttr(tag.id)}" aria-pressed="${active}"><span>${escapeHTML(tag.label)}</span><small>${tagCount(tag.id)}</small></button>`;
          }).join("")}
        </div>
      </div>`;
  }

  function renderActiveFilterChips() {
    const shop = ensureShopState();
    const chips = [];
    if (shop.query) chips.push({ kind: "query", value: shop.query, label: `Search: “${shop.query}”` });
    shop.collections.forEach((slug) => chips.push({ kind: "collection", value: slug, label: COLLECTION_BY_SLUG.get(slug)?.name || slug }));
    shop.departments.forEach((department) => chips.push({ kind: "department", value: department, label: department }));
    if (shop.stockOnly) chips.push({ kind: "stock", value: "in", label: "In stock only" });
    if (shop.maxPrice < CATALOG_MAX) chips.push({ kind: "price", value: String(shop.maxPrice), label: `Up to ${formatINR(shop.maxPrice)}` });
    shop.tags.forEach((tagId) => chips.push({ kind: "tag", value: tagId, label: TAG_DEFS.find((tag) => tag.id === tagId)?.label || tagId }));
    if (!chips.length) return "";
    return `${chips.map((chip) => `<button class="active-filter" type="button" data-action="remove-filter" data-kind="${escapeAttr(chip.kind)}" data-value="${escapeAttr(chip.value)}" aria-label="Remove ${escapeAttr(chip.label)} filter">${escapeHTML(chip.label)} ${icon("x", "icon-sm")}</button>`).join("")}<button class="active-filter" type="button" data-action="reset-filters">${icon("rotate-ccw", "icon-sm")} Reset all</button>`;
  }

  function renderCatalogMeta(filteredCount, loading = false) {
    return `
      <span class="catalog-count" aria-live="polite">${loading ? "Curating your edit…" : `${filteredCount} ${filteredCount === 1 ? "piece" : "pieces"} found`}</span>
      <div class="active-filters">${renderActiveFilterChips()}</div>`;
  }

  function renderCatalogResults(options = {}) {
    const root = document.getElementById("catalog-results");
    if (!root) return;
    const shop = ensureShopState();
    const loading = Boolean(options.loading);
    const filtered = filteredCatalog();
    const shown = filtered.slice(0, shop.visible);
    const meta = document.getElementById("catalog-meta-area");
    const pills = document.getElementById("collection-pills-wrap");

    if (pills) pills.innerHTML = renderCollectionPills();
    if (meta) meta.innerHTML = renderCatalogMeta(filtered.length, loading);
    document.querySelectorAll('[data-action="view-toggle"]').forEach((button) => {
      const active = button.dataset.view === shop.view;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-filter-price]").forEach((input) => { input.value = String(shop.maxPrice); });
    document.querySelectorAll("#side-price-value, #drawer-price-value").forEach((label) => { label.textContent = formatINR(shop.maxPrice); });
    const drawerCount = document.getElementById("filter-show-count");
    if (drawerCount) drawerCount.textContent = `${filtered.length} ${filtered.length === 1 ? "piece" : "pieces"}`;

    if (loading) {
      root.innerHTML = renderSkeletons(Math.min(8, Math.max(4, shown.length)));
      return;
    }

    if (!filtered.length) {
      root.innerHTML = `
        <div class="empty-panel">
          <span class="empty-icon">${icon("search")}</span>
          <h3>No pieces match just yet.</h3>
          <p>Try a different word, widen the price range or clear a filter. The right everyday helper may be one click away.</p>
          <div class="hero-actions" style="justify-content:center;margin-bottom:0">
            <button class="btn btn-primary" type="button" data-action="reset-filters">Clear all filters</button>
            <a class="btn btn-outline" href="/contact-us/">Ask for guidance</a>
          </div>
        </div>`;
      return;
    }

    root.innerHTML = `
      <div class="product-grid${shop.view === "list" ? " list-view" : ""}">${shown.map((product) => productCard(product)).join("")}</div>
      <div class="load-more-wrap">
        <p>Showing ${shown.length} of ${filtered.length} ${filtered.length === 1 ? "piece" : "pieces"}</p>
        ${shown.length < filtered.length ? `<button class="btn btn-outline" type="button" data-action="load-more">Load more ${icon("chevron-down", "icon-sm")}</button>` : ""}
      </div>`;
  }

  function renderCatalogSkeletonShell() {
    const shop = ensureShopState();
    return `
      <div id="catalog-meta-area" class="catalog-meta">${renderCatalogMeta(0, true)}</div>
      <div id="catalog-results">${renderSkeletons(Math.min(8, shop.visible))}</div>`;
  }

  function renderCatalogHero(collection) {
    const snapshot = catalogSnapshot(collection?.slug || null);
    const pageLabel = collection ? collection.name : "All GoodsCity pieces";
    const heroKicker = collection ? collection.kicker : "The GoodsCity collection";
    const collectionParts = collection ? collection.name.split(" & ") : [];
    const heroTitle = collection
      ? `${escapeHTML(collectionParts[0])} <em>&amp; ${escapeHTML(collectionParts.slice(1).join(" & ") || "more")}.</em>`
      : "Find your <em>everyday</em> essential.";
    const heroLead = collection ? collection.description : "Thank you for choosing us! Bring great things home.";
    const heroArt = collection ? collection.image : "/images/products/gc281.jpg";
    const artAlt = collection ? `${collection.name} collection at GoodsCity` : "GoodsCity SmartCook Kettle Pro";

    return `
      <section class="catalog-hero">
        <div class="container">
          ${breadcrumb(collection ? [{ label: "Home", href: "/" }, { label: "Shop", href: "/shop/" }, { label: collection.name }] : [{ label: "Home", href: "/" }, { label: "Shop" }])}
          <div class="catalog-hero-grid">
            <div class="catalog-hero-copy">
              <span class="eyebrow">${escapeHTML(heroKicker)}</span>
              <h1 class="catalog-hero-title">${heroTitle}</h1>
              <p class="catalog-hero-lead">${escapeHTML(heroLead)}</p>
              <div class="catalog-hero-actions">
                <a class="btn btn-primary btn-sm" href="#catalog-results">Browse ${snapshot.count} ${snapshot.count === 1 ? "piece" : "pieces"} ${icon("arrow-right", "icon-sm")}</a>
                ${collection
                  ? `<a class="text-link" href="/shop/">Shop all ${PRODUCTS.length} pieces</a>`
                  : `<a class="text-link" href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", "icon-sm")} Ask for guidance</a>`}
              </div>
            </div>
            <div class="catalog-hero-panel" role="group" aria-label="${escapeAttr(pageLabel)} at a glance">
              <div class="catalog-hero-visual">
                <img src="${escapeAttr(heroArt)}" alt="${escapeAttr(artAlt)}" width="160" height="160" decoding="async" />
              </div>
              <dl class="catalog-hero-facts">
                <div class="catalog-fact">
                  <dt>To explore</dt>
                  <dd>${snapshot.count} pieces</dd>
                </div>
                <div class="catalog-fact">
                  <dt>Prices from</dt>
                  <dd>${formatINR(snapshot.minPrice)}</dd>
                </div>
                <div class="catalog-fact">
                  <dt>In stock now</dt>
                  <dd>${snapshot.inStock} pieces</dd>
                </div>
                <div class="catalog-fact${snapshot.bestDiscount ? " is-save" : ""}">
                  <dt>Current savings</dt>
                  <dd>${snapshot.bestDiscount ? `Up to ${snapshot.bestDiscount}%` : "1-year warranty"}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>`;
  }

  function renderShopPage(routeCollection = null) {
    const collection = routeCollection ? COLLECTION_BY_SLUG.get(routeCollection) : null;
    const shop = ensureShopState(routeCollection);
    const activeSort = shop.sort;
    const isListView = shop.view === "list";

    return `
      <div class="densely-enter">
        ${renderCatalogHero(collection)}

        <section class="catalog-listing">
          <div class="container">
            <div class="catalog-shortcuts-label">Shop by everyday ritual</div>
            <div id="collection-pills-wrap">${renderCollectionPills()}</div>
            <div class="shop-layout">
              <aside class="shop-sidebar" aria-label="Product filters">
                <div id="side-filter-groups">${renderFilterGroups("side")}</div>
                <div class="sidebar-help" style="margin-top:24px">
                  ${icon("headset", "icon-lg")}
                  <strong>Need a hand choosing?</strong>
                  <p>Tell us how you live and we will help you find the right fit.</p>
                  <a class="text-link" href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer">Ask on WhatsApp ${icon("arrow-up-right", "icon-sm")}</a>
                </div>
              </aside>

              <div>
                <div class="shop-toolbar">
                  <div class="shop-toolbar-left">
                    <button class="btn btn-outline btn-sm filter-mobile-btn" type="button" data-action="open-filters">${icon("filter", "icon-sm")} Filters</button>
                    <label class="catalog-search" for="catalog-search-input">
                      <span class="sr-only">Search the catalogue</span>
                      ${icon("search")}
                      <input id="catalog-search-input" type="search" value="${escapeAttr(shop.query)}" placeholder="Search name or code…" autocomplete="off" />
                    </label>
                  </div>
                  <div class="shop-toolbar-right">
                    <label class="sr-only" for="catalog-sort">Sort products</label>
                    <select class="select-control" id="catalog-sort">
                      <option value="featured"${activeSort === "featured" ? " selected" : ""}>Sort: Featured</option>
                      <option value="price-low"${activeSort === "price-low" ? " selected" : ""}>Price: Low to high</option>
                      <option value="price-high"${activeSort === "price-high" ? " selected" : ""}>Price: High to low</option>
                      <option value="savings"${activeSort === "savings" ? " selected" : ""}>Biggest saving</option>
                      <option value="name"${activeSort === "name" ? " selected" : ""}>Name: A to Z</option>
                    </select>
                    <div class="view-toggle" role="group" aria-label="Catalogue view">
                      <button type="button" data-action="view-toggle" data-view="grid" class="${!isListView ? "is-active" : ""}" aria-pressed="${!isListView}" aria-label="Grid view">${icon("grid", "icon-sm")}</button>
                      <button type="button" data-action="view-toggle" data-view="list" class="${isListView ? "is-active" : ""}" aria-pressed="${isListView}" aria-label="List view">${icon("list", "icon-sm")}</button>
                    </div>
                  </div>
                </div>
                ${renderCatalogSkeletonShell()}
              </div>
            </div>
          </div>
        </section>
      </div>`;
  }

  const PDP_TABS = [
    { id: "description", label: "Description" },
    { id: "features", label: "Specifications & Features" },
    { id: "in-box", label: "What’s in the Box" },
    { id: "support", label: "Warranty & Support" }
  ];

  function ensurePdpState(product) {
    if (!state.pdp || state.pdp.slug !== product.slug) {
      state.pdp = { slug: product.slug, imageIndex: 0, qty: 1, tab: "description" };
    }
    return state.pdp;
  }

  function renderPdpTabPanel(product, tab) {
    if (tab === "features") {
      return `
        <h2>Everything it brings to the everyday.</h2>
        <p>${escapeHTML(product.shortDescription)}</p>
        <ul class="feature-list">${product.features.map((feature) => `<li>${icon("check")}<span>${escapeHTML(feature)}</span></li>`).join("")}</ul>
        <table class="spec-table">
          <caption class="sr-only">Specifications for ${escapeHTML(product.name)}</caption>
          <tbody>${product.specs.map((spec) => `<tr><th scope="row">${escapeHTML(spec.label)}</th><td>${escapeHTML(spec.value)}</td></tr>`).join("")}</tbody>
        </table>`;
    }
    if (tab === "in-box") {
      if (product.inBox && product.inBox.length) {
        return `
          <h2>Inside the box.</h2>
          <p>Your GoodsCity product arrives with the following items included.</p>
          <ul class="box-list">${product.inBox.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
      }
      return `
        <h2>Inside the box.</h2>
        <div class="prototype-note">${icon("info")}<span>We do not have a verified packing list for this product in the prototype yet. Ask our support team if you need to confirm the exact contents before ordering.</span></div>
        <div class="hero-actions" style="margin-bottom:0"><a class="btn btn-outline btn-sm" href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", "icon-sm")} Ask on WhatsApp</a></div>`;
    }
    if (tab === "support") {
      return `
        <h2>Here for the long run.</h2>
        <p>Every GoodsCity purchase is backed by a 1-year warranty and 365 days of dedicated customer support. Our team can help with product guidance and spare-part assistance whenever you need it.</p>
        ${product.manual ? `<div class="manual-callout">
          <div class="manual-callout-icon">${icon("file")}</div>
          <div class="manual-callout-copy">
            <strong>${escapeHTML(product.manualLabel || "User Manual")}</strong>
            <p>Setup steps, care guidance and troubleshooting for your ${escapeHTML(product.shortName)}.</p>
          </div>
          <a class="btn btn-outline btn-sm" href="${escapeAttr(product.manual)}" target="_blank" rel="noopener noreferrer">${icon("file", "icon-sm")}<span>Open ${product.manual.endsWith(".pdf") ? "PDF" : "Guide"}</span></a>
        </div>` : ""}
        <div class="buybox-assurances" style="margin-bottom:24px">
          <div class="buybox-assurance">${icon("shield")}<span>1-year warranty</span></div>
          <div class="buybox-assurance">${icon("headset")}<span>365 days customer support</span></div>
          <div class="buybox-assurance">${icon("wrench")}<span>Spare-part assistance</span></div>
        </div>
        <div class="hero-actions" style="margin-bottom:0">
          <a class="btn btn-dark" href="/warranty-registration/">Register your warranty</a>
          <a class="btn btn-outline" href="/contact-us/">Contact support</a>
        </div>`;
    }
    return `
      <h2>Made for the rhythm of home.</h2>
      <p>${escapeHTML(product.description)}</p>
      <div class="box-list">
        <span class="pill pill-soft">${escapeHTML(COLLECTION_BY_SLUG.get(product.collection)?.name || "GoodsCity")}</span>
        <span class="pill">Code ${escapeHTML(product.sku)}</span>
        <span class="pill">1-year warranty</span>
      </div>`;
  }

  function relatedProducts(product) {
    const related = PRODUCTS.filter((item) => item.collection === product.collection && item.id !== product.id);
    for (const candidate of PRODUCTS) {
      if (related.length >= 4) break;
      if (candidate.id !== product.id && !related.includes(candidate) && candidate.featured) related.push(candidate);
    }
    return related.slice(0, 4);
  }

  function renderProductDetailPage(product) {
    const pdp = ensurePdpState(product);
    const collection = COLLECTION_BY_SLUG.get(product.collection);
    const image = product.images[pdp.imageIndex] || product.images[0];
    const isOut = product.stock !== "in";
    const saved = state.wishlist.includes(product.id);
    const discount = discountPercent(product);
    const discountPill = discount > 0 ? `<span class="pill pill-clay">Save ${discount}%</span>` : "";
    const outPill = isOut ? `<span class="pill">Out of stock</span>` : "";
    const multi = product.images.length > 1;
    const whatsappText = encodeURIComponent(`Hi GoodsCity, I'd like to know more about ${product.name} (${product.sku}).`);
    const related = relatedProducts(product);
    const keyFeatures = (product.features || []).slice(0, 3);

    return `
      <div class="product-detail-page densely-enter">
        <div class="container">
          ${breadcrumb([{ label: "Home", href: "/" }, { label: "Shop", href: "/shop/" }, { label: collection?.name || "Collection", href: collection ? collectionUrl(collection.slug) : "/shop/" }, { label: product.shortName }])}
          <div class="product-detail-grid">
            <div class="product-gallery" id="product-gallery" data-product-id="${escapeAttr(product.id)}">
              <div class="gallery-main" id="gallery-main">
                <div class="gallery-badges">${discountPill}${outPill}</div>
                <img class="gallery-main-image" id="gallery-main-image" src="${escapeAttr(image)}" alt="${escapeAttr(product.name)} — view ${pdp.imageIndex + 1} of ${product.images.length}" width="900" height="590" data-action="open-lightbox" decoding="async" />
                <div class="gallery-tools">
                  ${multi ? `<button class="icon-btn small" type="button" data-action="gallery-prev" aria-label="Previous image">${icon("arrow-left", "icon-sm")}</button>` : ""}
                  <span class="pill" id="gallery-count" aria-live="polite">${pdp.imageIndex + 1} / ${product.images.length}</span>
                  ${multi ? `<button class="icon-btn small" type="button" data-action="gallery-next" aria-label="Next image">${icon("arrow-right", "icon-sm")}</button>` : ""}
                  <button class="icon-btn small" type="button" data-action="open-lightbox" aria-label="Open image lightbox">${icon("zoom-in", "icon-sm")}</button>
                </div>
              </div>
              ${multi ? `
                <div class="gallery-thumbs" aria-label="Product images">
                  ${product.images.map((thumb, index) => `<button class="gallery-thumb${index === pdp.imageIndex ? " is-active" : ""}" type="button" data-action="gallery-select" data-index="${index}" aria-label="Show image ${index + 1}" aria-pressed="${index === pdp.imageIndex}"><img src="${escapeAttr(thumb)}" alt="" width="120" height="120" loading="lazy" decoding="async" /></button>`).join("")}
                </div>` : ""}
              <p class="gallery-hint">${icon("zoom-in", "icon-sm")}<span>Tap image to zoom${multi ? " · Swipe thumbnails to browse" : ""}</span></p>
            </div>

            <div class="product-buybox">
              <a class="buybox-collection" href="${collection ? collectionUrl(collection.slug) : "/shop/"}">${escapeHTML(collection?.name || "GoodsCity")} ${icon("arrow-up-right", "icon-sm")}</a>
              <h1>${escapeHTML(product.shortName)}</h1>
              <p class="buybox-subtitle">${escapeHTML(product.shortDescription)}</p>
              <div class="buybox-price-row">
                <strong class="buybox-price">${formatINR(product.price)}</strong>
                ${product.compareAt > product.price ? `<span class="buybox-was">${formatINR(product.compareAt)}</span><span class="buybox-save">Save ${formatINR(savings(product))}</span>` : ""}
              </div>
              <div class="buybox-meta">
                <span class="stock-pill${isOut ? " out" : ""}">${isOut ? "Currently out of stock" : "In stock"}</span>
                <span>Product code: ${escapeHTML(product.sku)}</span>
              </div>
              ${keyFeatures.length ? `<ul class="buybox-highlights" aria-label="Key features">${keyFeatures.map((feature) => `<li>${icon("check", "icon-sm")}<span>${escapeHTML(feature)}</span></li>`).join("")}</ul>` : ""}
              <div class="buybox-actions">
                <div class="qty-control large" aria-label="Quantity">
                  <button type="button" data-action="pdp-qty-minus" aria-label="Decrease quantity" ${pdp.qty <= 1 ? "disabled" : ""}>${icon("minus", "icon-sm")}</button>
                  <span id="pdp-qty" aria-live="polite">${pdp.qty}</span>
                  <button type="button" data-action="pdp-qty-plus" aria-label="Increase quantity" ${pdp.qty >= MAX_QTY ? "disabled" : ""}>${icon("plus", "icon-sm")}</button>
                </div>
                <button class="btn btn-primary" id="pdp-add-btn" type="button" data-action="add-to-cart" data-id="${escapeAttr(product.id)}" data-qty-source="pdp" ${isOut ? "disabled" : ""}>${icon("bag")}<span id="pdp-add-label">${isOut ? "Out of stock" : "Add to Cart"}</span></button>
                <button class="icon-btn wishlist-square${saved ? " is-active" : ""}" type="button" data-action="toggle-wishlist" data-id="${escapeAttr(product.id)}" aria-pressed="${saved}" aria-label="${saved ? "Remove from" : "Save to"} wishlist">${icon("heart")}<span class="wishlist-text">${saved ? "Saved" : "Wishlist"}</span></button>
              </div>
              ${isOut ? '<p class="product-status-note out">This piece is currently unavailable. Contact support for availability guidance.</p>' : ""}
              <div class="buybox-assurances">
                <div class="buybox-assurance">${icon("shield")}<span>1-year warranty</span></div>
                <div class="buybox-assurance">${icon("headset")}<span>365-day support</span></div>
                <div class="buybox-assurance">${icon("wrench")}<span>Spare-part assistance</span></div>
              </div>
              <div class="buybox-support-row">
                <a class="buybox-whatsapp" href="${CONTACT.whatsapp}?text=${whatsappText}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", "icon-sm")}<span>Ask about this product on WhatsApp</span></a>
                ${product.manual ? `<a class="buybox-manual-link" href="${escapeAttr(product.manual)}" target="_blank" rel="noopener noreferrer">${icon("file", "icon-sm")}<span>${escapeHTML(product.manualLabel || "User Manual")}</span></a>` : ""}
                <a class="buybox-guide-link" href="/forms/">Support &amp; Care ${icon("arrow-up-right", "icon-sm")}</a>
              </div>
            </div>
          </div>

          <div class="mobile-buy-bar">
            <div class="mobile-buy-price">
              <strong>${formatINR(product.price)}</strong>
              ${product.compareAt > product.price ? `<small>Save ${formatINR(savings(product))}</small>` : ""}
            </div>
            <button class="btn btn-primary" type="button" data-action="add-to-cart" data-id="${escapeAttr(product.id)}" data-qty-source="pdp" ${isOut ? "disabled" : ""}>${icon("bag", "icon-sm")}<span>${isOut ? "Out of stock" : "Add to Cart"}</span></button>
          </div>

          <section class="product-tabs-section" aria-label="Product information">
            <div class="product-tabs-nav" role="tablist" aria-label="Product details">
              ${PDP_TABS.map((tab) => `<button class="product-tab-btn${pdp.tab === tab.id ? " is-active" : ""}" id="tab-${tab.id}" type="button" role="tab" aria-selected="${pdp.tab === tab.id}" aria-controls="pdp-tab-panel" tabindex="${pdp.tab === tab.id ? "0" : "-1"}" data-action="pdp-tab" data-tab="${tab.id}"><span>${escapeHTML(tab.label)}</span>${icon("arrow-right", "icon-sm")}</button>`).join("")}
            </div>
            <div class="product-tab-panel" id="pdp-tab-panel" role="tabpanel" aria-labelledby="tab-${pdp.tab}" tabindex="0">${renderPdpTabPanel(product, pdp.tab)}</div>
          </section>

          <section class="related-section" aria-labelledby="related-title">
            <div class="section-head">
              <div>
                <span class="eyebrow">Complete the Home</span>
                <h2 class="display-title" id="related-title">More good things<br /><em>for your everyday.</em></h2>
              </div>
              <a class="text-link" href="/shop/">Shop all pieces ${icon("arrow-right", "icon-sm")}</a>
            </div>
            <div class="product-grid">${related.map((item) => productCard(item)).join("")}</div>
          </section>
        </div>
      </div>`;
  }

  function updatePdpGallery(nextIndex) {
    if (!state.pdp) return;
    const product = PRODUCT_BY_SLUG.get(state.pdp.slug);
    if (!product) return;
    const total = product.images.length;
    state.pdp.imageIndex = ((nextIndex % total) + total) % total;
    const image = document.getElementById("gallery-main-image");
    const counter = document.getElementById("gallery-count");
    if (image) {
      image.src = product.images[state.pdp.imageIndex];
      image.alt = `${product.name} — view ${state.pdp.imageIndex + 1} of ${total}`;
    }
    if (counter) counter.textContent = `${state.pdp.imageIndex + 1} / ${total}`;
    document.querySelectorAll(".gallery-thumb").forEach((thumb) => {
      const active = Number(thumb.dataset.index) === state.pdp.imageIndex;
      thumb.classList.toggle("is-active", active);
      thumb.setAttribute("aria-pressed", String(active));
    });
    if (state.lightboxIndex !== null) {
      state.lightboxIndex = state.pdp.imageIndex;
      renderModal();
    }
  }

  function updatePdpQty(delta) {
    if (!state.pdp) return;
    state.pdp.qty = Math.max(1, Math.min(MAX_QTY, state.pdp.qty + delta));
    const qty = document.getElementById("pdp-qty");
    if (qty) qty.textContent = String(state.pdp.qty);
    const root = document.getElementById("product-gallery");
    const wrap = root?.closest(".product-detail-grid");
    if (wrap) {
      wrap.querySelectorAll('[data-action="pdp-qty-minus"]').forEach((button) => { button.disabled = state.pdp.qty <= 1; });
      wrap.querySelectorAll('[data-action="pdp-qty-plus"]').forEach((button) => { button.disabled = state.pdp.qty >= MAX_QTY; });
    }
  }

  function setPdpTab(tabId) {
    if (!state.pdp) return;
    const product = PRODUCT_BY_SLUG.get(state.pdp.slug);
    if (!product || !PDP_TABS.some((tab) => tab.id === tabId)) return;
    state.pdp.tab = tabId;
    document.querySelectorAll(".product-tab-btn").forEach((button) => {
      const active = button.dataset.tab === tabId;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
    const panel = document.getElementById("pdp-tab-panel");
    if (panel) {
      panel.setAttribute("aria-labelledby", `tab-${tabId}`);
      panel.innerHTML = renderPdpTabPanel(product, tabId);
    }
  }

  function renderAboutPage() {
    const promises = [
      { icon: "shield", title: "Warranty Registration", text: "Keep your product and purchase details ready.", href: "/warranty-registration/" },
      { icon: "message", title: "Complaint Form", text: "Tell us what happened and share your invoice.", href: "/complaint-form/" },
      { icon: "calendar", title: "Extended Warranty", text: "See the extra six-month eligibility preview.", href: "/extended-warranty/" },
      { icon: "gift", title: "Return Gifts & Bulk Orders", text: "Planning a celebration or corporate order? Talk to us.", href: "/contact-us/?subject=Bulk%20or%20return%20gift%20enquiry" }
    ];

    return `
      <div class="densely-enter">
        <section class="page-hero with-art">
          <div class="container">
            ${breadcrumb([{ label: "Home", href: "/" }, { label: "About Us" }])}
            <div class="page-hero-grid">
              <div>
                <span class="eyebrow">About GoodsCity</span>
                <h1 class="page-title">Good things,<br /><em>thoughtfully made.</em></h1>
                <p class="lead">Forty years of traditional expertise. Ten years of modern technology. One simple idea: thoughtfully designed products make daily life seamless and refreshing for every age.</p>
              </div>
              <div class="page-hero-art"><img src="/images/lifestyle/standing-steamers.png" alt="GoodsCity standing garment steamers" width="1000" height="1000" decoding="async" /></div>
            </div>
          </div>
        </section>

        <section class="section" aria-labelledby="about-story-title">
          <div class="container about-story-grid">
            <div class="about-visual-stack" aria-label="GoodsCity product imagery">
              <div class="about-visual-main"><img src="/images/lifestyle/standing-steamers.png" alt="GoodsCity standing steamer collection" width="1000" height="1000" loading="lazy" decoding="async" /></div>
              <div class="about-visual-small"><img src="/images/lifestyle/juicer-set.png" alt="GoodsCity Portable USB Juicer GC-141" width="1600" height="1600" loading="lazy" decoding="async" /></div>
            </div>
            <div class="about-copy">
              <span class="eyebrow">Our story</span>
              <h2 class="display-title" id="about-story-title">Experience, made <em>modern.</em></h2>
              <p>GoodsCity blends 40 years of traditional expertise with 10 years of modern technology to create reliable, high-performance in-house products.</p>
              <p>It is a startup loved by more than one lakh customers in the last four years. That milestone was not built on shortcuts, but on products that quietly do their job — morning after morning, meal after meal.</p>
              <p>We believe thoughtfully designed products make daily life seamless and refreshing for every age. From the first cup of chai to getting ready for the day, our appliances are made to sit naturally within the rhythms of a contemporary Indian home.</p>
            </div>
          </div>
        </section>

        <section class="section-tight-top section" aria-label="GoodsCity at a glance">
          <div class="container">
            <div class="about-stats-band">
              <div class="about-stat"><strong>40</strong><span>Years of traditional expertise</span></div>
              <div class="about-stat"><strong>10</strong><span>Years of modern technology</span></div>
              <div class="about-stat"><strong>1 lakh+</strong><span>Customers served in the last four years</span></div>
            </div>
          </div>
        </section>

        <section class="section-tight-top section" aria-label="Our mission">
          <div class="container container-narrow">
            <div class="mission-quote">
              ${icon("quote")}
              <blockquote>At GoodsCity, we believe that each of us must maximise the potential of every day, no matter the age. Our vision is to provide beyond the limits of the home, and fulfil every need for a seamless life.</blockquote>
              <cite>The GoodsCity mission</cite>
            </div>
          </div>
        </section>

        <section class="section" aria-labelledby="about-care-title">
          <div class="container">
            <div class="support-band">
              <div class="support-copy">
                <span class="eyebrow">Our promise</span>
                <h2 class="display-title" id="about-care-title">Made well.<br /><em>Backed warmly.</em></h2>
                <p class="lead">A 1-year warranty, 365 days of dedicated customer support, spare-part assistance and honest product guidance. The care continues long after the box comes home.</p>
                <div class="hero-actions" style="margin-bottom:0">
                  <a class="btn btn-dark" href="/shop/">Shop the Collection ${icon("arrow-right", "icon-sm")}</a>
                  <a class="btn btn-outline" href="/forms/">Support &amp; Care</a>
                </div>
              </div>
              <div class="support-actions">
                ${promises.map((item) => `<a class="support-action" href="${item.href}"><div class="support-action-top"><span class="support-action-icon">${icon(item.icon)}</span>${icon("arrow-up-right", "icon-sm")}</div><div><h3>${escapeHTML(item.title)}</h3><p style="margin:5px 0 0;color:var(--muted);font-size:.76rem;line-height:1.45">${escapeHTML(item.text)}</p></div></a>`).join("")}
              </div>
            </div>
          </div>
        </section>

        <section class="section section-tight-top" aria-labelledby="about-bulk-title">
          <div class="container">
            <div class="bulk-banner">
              <div class="bulk-copy">
                <span class="eyebrow">Return gifts &amp; bulk orders</span>
                <h2 class="display-title" id="about-bulk-title">Thoughtful gifts,<br /><em>chosen with care.</em></h2>
                <p>For return gifts, corporate gifting and larger orders, our team can help you choose GoodsCity products that feel useful, warm and right for the occasion.</p>
                <a class="btn btn-light" href="/contact-us/?subject=Bulk%20or%20return%20gift%20enquiry">Talk to Us ${icon("arrow-right", "icon-sm")}</a>
              </div>
              <div class="bulk-visual"><img src="/images/lifestyle/juicer-set.png" alt="GoodsCity Portable USB Juicer GC-141" width="1600" height="1600" loading="lazy" decoding="async" /></div>
            </div>
          </div>
        </section>
      </div>`;
  }

  function renderSupportHubPage() {
    const cards = [
      { href: "/complaint-form/", icon: "message", title: "Complaint Form", text: "Tell us what went wrong with your GoodsCity product. Share your purchase and invoice details so our team can understand the issue." },
      { href: "/warranty-registration/", icon: "shield", title: "Warranty Registration", text: "Register your product purchase and keep your invoice and serial number handy when you begin." },
      { href: "/extended-warranty/", icon: "calendar", title: "Extended Warranty", text: "Already own at least two GoodsCity products? Preview an application for six more months of cover." },
      { href: "/contact-us/", icon: "headset", title: "Contact Us", text: "Questions about a product, an order, bulk purchases or return gifts? Write to us or visit our Pune address." }
    ];
    return `
      <div class="densely-enter">
        <section class="page-hero centered">
          <div class="container container-narrow">
            ${breadcrumb([{ label: "Home", href: "/" }, { label: "Support & Care" }])}
            <span class="eyebrow no-rule">Support &amp; Care</span>
            <h1 class="page-title">Happy to help.</h1>
            <p class="lead">Please choose your query from the list below.</p>
          </div>
        </section>
        <section class="section-sm">
          <div class="container">
            <div class="support-hub-grid">
              ${cards.map((card) => `
                <a class="support-hub-card" href="${card.href}">
                  <span class="support-hub-icon">${icon(card.icon, "icon-lg")}</span>
                  <div>
                    <h2>${escapeHTML(card.title)}</h2>
                    <p>${escapeHTML(card.text)}</p>
                    <span class="text-link">Open form ${icon("arrow-right", "icon-sm")}</span>
                  </div>
                </a>`).join("")}
            </div>
            <div class="prototype-note" style="margin-top:24px;margin-bottom:0">${icon("info")}<span>These forms are UI prototypes. They validate locally, but nothing is sent, stored or uploaded. For immediate help, call <a href="${CONTACT.phoneHref}"><u>${CONTACT.phoneDisplay}</u></a>, email <a href="mailto:${CONTACT.email}"><u>${CONTACT.email}</u></a> or <a href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer"><u>message us on WhatsApp</u></a>.</span></div>
          </div>
        </section>
      </div>`;
  }

  function prototypeNote(text) {
    return `<div class="prototype-note">${icon("info")}<span>${text}</span></div>`;
  }

  function productDatalist() {
    return `<datalist id="product-options">${PRODUCTS.map((product) => `<option value="${escapeAttr(product.name)}">${escapeHTML(product.sku)}</option>`).join("")}</datalist>`;
  }

  function formAside(title, text, tips, activeLabel = "Support & Care") {
    const crumb = title.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    return `
      <aside class="form-aside">
        ${breadcrumb([{ label: "Home", href: "/" }, { label: activeLabel, href: "/forms/" }, { label: crumb }])}
        <h1>${title}</h1>
        <p>${text}</p>
        <div class="form-aside-card">
          <h2>Good to know</h2>
          <ul>${tips.map((tip) => `<li>${icon("check")}<span>${tip}</span></li>`).join("")}</ul>
        </div>
      </aside>`;
  }

  function renderField(config) {
    const id = `field-${config.name}`;
    const hintId = config.hint ? `${id}-hint` : "";
    const errorId = `${id}-error`;
    const describedBy = [hintId, errorId].filter(Boolean).join(" ");
    const required = Boolean(config.required);
    const reqAttrs = `data-validate data-kind="${escapeAttr(config.kind || "text")}" data-required="${required}" ${required ? 'aria-required="true"' : ""}`;
    const label = `<label class="field-label" for="${id}">${escapeHTML(config.label)}${required ? ' <span class="req" aria-hidden="true">*</span>' : ' <span class="field-hint">(optional)</span>'}</label>`;
    const hint = config.hint ? `<p class="field-hint" id="${hintId}">${escapeHTML(config.hint)}</p>` : "";
    const error = `<p class="field-error" id="${errorId}" role="alert"></p>`;
    const common = `id="${id}" name="${escapeAttr(config.name)}" ${reqAttrs} aria-describedby="${describedBy}" aria-invalid="false"`;
    let control = "";

    if (config.type === "textarea") {
      control = `<textarea ${common} rows="${config.rows || 5}" placeholder="${escapeAttr(config.placeholder || "")}" ${config.maxlength ? `maxlength="${config.maxlength}"` : ""}>${escapeHTML(config.value || "")}</textarea>`;
    } else if (config.type === "select") {
      control = `<select ${common}><option value="">${escapeHTML(config.placeholder || "Select an option")}</option>${(config.options || []).map((option) => `<option value="${escapeAttr(option)}"${config.value === option ? " selected" : ""}>${escapeHTML(option)}</option>`).join("")}</select>`;
    } else {
      const type = config.type || "text";
      const extras = [
        config.placeholder ? `placeholder="${escapeAttr(config.placeholder)}"` : "",
        config.autocomplete ? `autocomplete="${escapeAttr(config.autocomplete)}"` : "",
        config.inputmode ? `inputmode="${escapeAttr(config.inputmode)}"` : "",
        config.maxlength ? `maxlength="${config.maxlength}"` : "",
        config.list ? `list="${escapeAttr(config.list)}"` : "",
        config.max ? `max="${escapeAttr(config.max)}"` : ""
      ].filter(Boolean).join(" ");
      control = `<input type="${escapeAttr(type)}" ${common} value="${escapeAttr(config.value || "")}" ${extras} />`;
    }

    return `<div class="field${config.full ? " full" : ""}" data-field="${escapeAttr(config.name)}">${label}${control}${hint}${error}</div>`;
  }

  function renderUploadField(config) {
    const id = `field-${config.name}`;
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const required = Boolean(config.required);
    return `
      <div class="field upload-field" data-field="${escapeAttr(config.name)}">
        <label class="field-label" for="${id}">${escapeHTML(config.label)}${required ? ' <span class="req" aria-hidden="true">*</span>' : ' <span class="field-hint">(optional)</span>'}</label>
        <label class="upload-dropzone" for="${id}">
          <input id="${id}" name="${escapeAttr(config.name)}" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" data-validate data-kind="file" data-required="${required}" ${required ? 'aria-required="true"' : ""} aria-describedby="${hintId} ${errorId}" aria-invalid="false" />
          <span class="upload-icon">${icon("upload")}</span>
          <span class="upload-copy"><strong>Drop your file here or browse</strong><span>PDF, JPG, PNG or WebP · up to 5 MB · stays on this device</span></span>
        </label>
        <span class="upload-file-name" id="${id}-filename" aria-live="polite">No file selected</span>
        <p class="field-hint" id="${hintId}">${escapeHTML(config.hint || "Choose a file only to preview its filename. Nothing is uploaded.")}</p>
        <p class="field-error" id="${errorId}" role="alert"></p>
      </div>`;
  }

  function formErrorSummary() {
    return '<p class="form-summary-error" id="form-summary-error" role="alert" tabindex="-1" hidden></p>';
  }

  function renderContactPage() {
    const subject = new URLSearchParams(window.location.search).get("subject") || "";
    const messageValue = subject ? `Hello GoodsCity,\n\nI would like to talk to you about: ${subject}.\n\n` : "";
    return `
      <div class="densely-enter">
        <section class="page-hero centered">
          <div class="container container-narrow">
            ${breadcrumb([{ label: "Home", href: "/" }, { label: "Contact Us" }])}
            <span class="eyebrow no-rule">Contact Us</span>
            <h1 class="page-title">A real person is<br /><em>never far away.</em></h1>
            <p class="lead">A question about a product, an order, or a big idea for gifting? Write to us, call, or come say hello in Pune.</p>
          </div>
        </section>
        <section class="section-sm">
          <div class="container contact-layout">
            <div class="form-card" data-form-card>
              ${prototypeNote("UI prototype: validation runs locally, but this form does not send or store your message. To reach GoodsCity now, use the phone, email or WhatsApp details alongside.")}
              <form id="contact-form" data-form="contact" novalidate>
                ${formErrorSummary()}
                <div class="form-section">
                  <div class="form-section-heading"><span class="form-section-number">01</span><h2>Write to us</h2></div>
                  <div class="form-grid">
                    ${renderField({ name: "name", label: "Your Name", required: true, kind: "name", autocomplete: "name", placeholder: "Your full name" })}
                    ${renderField({ name: "email", label: "Your Email", type: "email", required: true, kind: "email", autocomplete: "email", placeholder: "you@example.com" })}
                    ${renderField({ name: "message", label: "Your Message", type: "textarea", required: true, kind: "message", full: true, rows: 7, placeholder: "Tell us how we can help…", value: messageValue })}
                  </div>
                </div>
                <div class="form-submit-row">
                  <p>Nothing is sent or stored. Required fields are marked with <span class="req">*</span>.</p>
                  <div class="hero-actions" style="margin-bottom:0"><button class="btn btn-outline" type="reset">Clear</button><button class="btn btn-primary" type="submit">${icon("eye")} Preview message</button></div>
                </div>
              </form>
            </div>
            <aside class="store-card" aria-labelledby="store-title">
              <div class="store-map"><a class="map-pin" href="${CONTACT.map}" target="_blank" rel="noopener noreferrer" aria-label="Open GoodsCity’s Pune address in Google Maps">${icon("map-pin", "icon-lg")}</a></div>
              <div class="store-content">
                <span class="eyebrow">Visit or call</span>
                <h2 id="store-title">GoodsCity, Pune</h2>
                <p>${escapeHTML(CONTACT.address)}</p>
                <div class="store-contact-list">
                  <div class="store-contact-item">${icon("phone")}<a href="${CONTACT.phoneHref}">${CONTACT.phoneDisplay}</a></div>
                  <div class="store-contact-item">${icon("whatsapp")}<a href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp us</a></div>
                  <div class="store-contact-item">${icon("mail")}<a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div>
                </div>
                <a class="btn btn-dark btn-full" href="${CONTACT.map}" target="_blank" rel="noopener noreferrer">${icon("map")} Open in Google Maps</a>
                <p class="field-hint" style="margin:14px 0 0">The map illustration above links to the verified Google Maps listing.</p>
              </div>
            </aside>
          </div>
        </section>
      </div>`;
  }

  function renderComplaintPage() {
    return `
      <div class="form-page densely-enter">
        <div class="container form-layout">
          ${formAside(
            "Let’s make it right.",
            "Tell us what happened and share your purchase details. Our support team will use this information to understand the issue and guide the next step.",
            ["Keep your invoice and product code handy.", "Describe the issue as clearly as you can.", "Files only show a filename here — nothing is uploaded."]
          )}
          <div class="form-card" data-form-card>
            ${prototypeNote("This complaint form is a UI prototype. It validates locally, but nothing is sent, stored or uploaded and no support ticket is created.")}
            <form id="complaint-form" data-form="complaint" novalidate>
              ${formErrorSummary()}
              ${productDatalist()}
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">01</span><h2>Your details</h2></div>
                <div class="form-grid">
                  ${renderField({ name: "fullName", label: "Full Name", required: true, kind: "name", autocomplete: "name", placeholder: "Your full name" })}
                  ${renderField({ name: "phone", label: "Phone Number", type: "tel", required: true, kind: "phone", autocomplete: "tel", inputmode: "numeric", maxlength: 10, placeholder: "10-digit mobile number", hint: "Enter exactly 10 digits." })}
                  ${renderField({ name: "email", label: "Email", type: "email", required: true, kind: "email", autocomplete: "email", placeholder: "you@example.com" })}
                  ${renderField({ name: "city", label: "City", required: false, autocomplete: "address-level2", placeholder: "Your city" })}
                  ${renderField({ name: "address", label: "Address", required: false, autocomplete: "street-address", full: true, placeholder: "House / flat, street and area" })}
                  ${renderField({ name: "state", label: "State / Province", required: false, autocomplete: "address-level1", placeholder: "e.g. Maharashtra" })}
                  ${renderField({ name: "orderInvoice", label: "Order ID / Invoice Number", required: false, placeholder: "e.g. order or invoice reference" })}
                </div>
              </div>
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">02</span><h2>Your purchase</h2></div>
                <div class="form-grid">
                  ${renderField({ name: "productName", label: "Product Name", required: true, kind: "name", list: "product-options", placeholder: "Start typing a GoodsCity product" })}
                  ${renderField({ name: "placeOfPurchase", label: "Place of Purchase", required: true, placeholder: "GoodsCity website, marketplace or store" })}
                  ${renderField({ name: "purchaseDate", label: "Date of Purchase", type: "date", required: true, kind: "date", max: new Date().toISOString().slice(0, 10), autocomplete: "off" })}
                </div>
              </div>
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">03</span><h2>Tell us what happened</h2></div>
                <div class="form-grid">
                  ${renderField({ name: "complaint", label: "Your Complaint", type: "textarea", required: true, kind: "message", full: true, rows: 6, placeholder: "What happened, and when did you notice it?" })}
                  ${renderUploadField({ name: "invoiceCopy", label: "Invoice Copy", required: false, hint: "Optional for this prototype preview. Add an invoice image or PDF if you have one handy." })}
                </div>
              </div>
              <div class="form-submit-row">
                <p>Nothing is sent, stored or uploaded. Required fields are marked with <span class="req">*</span>.</p>
                <div class="hero-actions" style="margin-bottom:0"><button class="btn btn-outline" type="reset">Clear</button><button class="btn btn-primary" type="submit">${icon("eye")} Preview complaint</button></div>
              </div>
            </form>
          </div>
        </div>
      </div>`;
  }

  function renderWarrantyPage() {
    return `
      <div class="form-page densely-enter">
        <div class="container form-layout">
          ${formAside(
            "A little care,<br /><em>registered.</em>",
            "Keep your product details and proof of purchase together in one simple preview. This prototype shows the full registration layout without sending your information anywhere.",
            ["Use the product name and code from your invoice.", "A serial number is usually on the product or box.", "Your selected files never leave this browser tab."]
          )}
          <div class="form-card" data-form-card>
            ${prototypeNote("This warranty registration is a UI prototype. It validates locally, but your details are not sent or stored and your product is not registered.")}
            <form id="warranty-form" data-form="warranty" novalidate>
              ${formErrorSummary()}
              ${productDatalist()}
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">01</span><h2>Your details</h2></div>
                <div class="form-grid">
                  ${renderField({ name: "fullName", label: "Full Name", required: true, kind: "name", autocomplete: "name", placeholder: "Your full name" })}
                  ${renderField({ name: "phone", label: "Phone Number", type: "tel", required: true, kind: "phone", autocomplete: "tel", inputmode: "numeric", maxlength: 10, placeholder: "10-digit mobile number", hint: "Enter exactly 10 digits." })}
                  ${renderField({ name: "email", label: "Email", type: "email", required: true, kind: "email", autocomplete: "email", full: true, placeholder: "you@example.com" })}
                </div>
              </div>
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">02</span><h2>Product &amp; purchase</h2></div>
                <div class="form-grid">
                  ${renderField({ name: "productName", label: "Product Name", required: true, kind: "name", list: "product-options", placeholder: "Start typing a GoodsCity product" })}
                  ${renderField({ name: "placeOfPurchase", label: "Place of Purchase", required: true, placeholder: "GoodsCity website, marketplace or store" })}
                  ${renderField({ name: "orderInvoice", label: "Order ID / Invoice Number", required: true, placeholder: "e.g. order or invoice reference" })}
                  ${renderField({ name: "serialNumber", label: "Serial Number", required: true, placeholder: "On the product label or box" })}
                </div>
              </div>
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">03</span><h2>Proof of purchase</h2></div>
                <div class="form-grid">
                  ${renderUploadField({ name: "invoiceCopy", label: "Invoice Copy", required: true, hint: "Choose an invoice image or PDF to check the upload preview state. Nothing is uploaded." })}
                </div>
              </div>
              <div class="form-submit-row">
                <p>Nothing is sent, stored or uploaded. Required fields are marked with <span class="req">*</span>.</p>
                <div class="hero-actions" style="margin-bottom:0"><button class="btn btn-outline" type="reset">Clear</button><button class="btn btn-primary" type="submit">${icon("eye")} Preview registration</button></div>
              </div>
            </form>
          </div>
        </div>
      </div>`;
  }

  function renderExtendedWarrantyPage() {
    return `
      <div class="form-page densely-enter">
        <div class="container form-layout">
          ${formAside(
            "A little <em>longer.</em>",
            "Good cover should last as long as the things you love to use. Check the application layout and see whether your purchases fit the stated eligibility.",
            ["Eligibility requires at least two GoodsCity purchases.", "Keep both order or invoice numbers ready.", "This prototype does not assess eligibility or submit an application."]
          )}
          <div class="form-card" data-form-card>
            <div class="extended-offer">
              <div>
                <span class="eyebrow">Extended Warranty</span>
                <h2>1 year is not enough? How about 6 more months?</h2>
                <p>Eligibility requires at least two GoodsCity purchases. Share both invoice details and a screenshot of the additional purchase to preview your application.</p>
              </div>
              <div class="offer-stamp" aria-hidden="true">+ 6<br />months</div>
            </div>
            ${prototypeNote("This extended-warranty form is a UI prototype. Nothing is sent, stored or uploaded; eligibility is not assessed and no application is submitted.")}
            <form id="extended-warranty-form" data-form="extended" novalidate>
              ${formErrorSummary()}
              ${productDatalist()}
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">01</span><h2>Your details</h2></div>
                <div class="form-grid">
                  ${renderField({ name: "fullName", label: "Full Name", required: true, kind: "name", autocomplete: "name", placeholder: "Your full name" })}
                  ${renderField({ name: "phone", label: "Phone Number", type: "tel", required: true, kind: "phone", autocomplete: "tel", inputmode: "numeric", maxlength: 10, placeholder: "10-digit mobile number", hint: "Enter exactly 10 digits." })}
                  ${renderField({ name: "email", label: "Email", type: "email", required: true, kind: "email", autocomplete: "email", full: true, placeholder: "you@example.com" })}
                </div>
              </div>
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">02</span><h2>Product &amp; two purchases</h2></div>
                <div class="form-grid">
                  ${renderField({ name: "productName", label: "Product Name", required: true, kind: "name", list: "product-options", placeholder: "Start typing a GoodsCity product" })}
                  ${renderField({ name: "placeOfPurchase", label: "Place of Purchase", required: true, placeholder: "GoodsCity website, marketplace or store" })}
                  ${renderField({ name: "firstOrder", label: "First Order / Invoice Number", required: true, placeholder: "Your first GoodsCity purchase" })}
                  ${renderField({ name: "secondOrder", label: "Second Order / Invoice Number", required: true, placeholder: "Your additional GoodsCity purchase" })}
                  ${renderField({ name: "serialNumber", label: "Serial Number", required: true, full: true, placeholder: "On the product label or box" })}
                </div>
              </div>
              <div class="form-section">
                <div class="form-section-heading"><span class="form-section-number">03</span><h2>Supporting documents</h2></div>
                <div class="form-grid">
                  ${renderUploadField({ name: "invoiceCopy", label: "Invoice Copy", required: true, hint: "Add the invoice for your product purchase. The file stays on this device." })}
                  ${renderUploadField({ name: "additionalPurchaseScreenshot", label: "Screenshot of Additional Purchase", required: true, hint: "Show proof of your second GoodsCity purchase to meet the stated eligibility. Nothing is uploaded." })}
                </div>
              </div>
              <div class="form-submit-row">
                <p>Nothing is sent, stored or uploaded. Required fields are marked with <span class="req">*</span>.</p>
                <div class="hero-actions" style="margin-bottom:0"><button class="btn btn-outline" type="reset">Clear</button><button class="btn btn-primary" type="submit">${icon("eye")} Preview eligibility details</button></div>
              </div>
            </form>
          </div>
        </div>
      </div>`;
  }

  function policyParagraphs(items) {
    if (!Array.isArray(items)) return "";
    return items.map((item) => `<p>${escapeHTML(item)}</p>`).join("");
  }

  function renderPolicyHubPage() {
    const cards = [
      { title: "Replacement Policy", text: "What to do if a product arrives damaged, defective or not as described, and when a replacement applies.", href: "#replacement-policy", action: "Read the policy" },
      { title: "Shipping Policy", text: "Dispatch, delivery timelines, addresses, delivery confirmation and reporting shortages or damage.", href: "#shipping-policy", action: "Read the policy" },
      { title: "Privacy Policy", text: "How GoodsCity’s published policy describes the collection and use of personal information.", href: "/privacy-policy/", action: "Open privacy policy" },
      { title: "Terms & Conditions", text: "The general terms for using the GoodsCity website, purchasing products and resolving disputes.", href: "/terms-and-conditions/", action: "Open terms" }
    ];
    return `
      <div class="densely-enter">
        <section class="page-hero centered">
          <div class="container container-narrow">
            ${breadcrumb([{ label: "Home", href: "/" }, { label: "Policies" }])}
            <span class="eyebrow no-rule">Policies</span>
            <h1 class="page-title">The fine print,<br /><em>made clear.</em></h1>
            <p class="lead">Replacement, shipping, privacy and terms — based on the policy content published by GoodsCity, arranged for easy reading.</p>
          </div>
        </section>
        <section class="section-sm">
          <div class="container policy-hub-grid">
            ${cards.map((card) => `
              <a class="policy-hub-card" href="${card.href}">
                <div><h2>${escapeHTML(card.title)}</h2><p>${escapeHTML(card.text)}</p></div>
                <span class="text-link">${escapeHTML(card.action)} ${icon("arrow-right", "icon-sm")}</span>
              </a>`).join("")}
          </div>
        </section>
        <section class="policy-document" aria-labelledby="replacement-shipping-title">
          <div class="container policy-grid">
            <aside class="policy-toc" aria-label="On this page">
              <h2>On this page</h2>
              <a href="#replacement-policy">Replacement Policy</a>
              <a href="#shipping-policy">Shipping Policy</a>
              <a href="/privacy-policy/">Privacy Policy</a>
              <a href="/terms-and-conditions/">Terms &amp; Conditions</a>
            </aside>
            <article class="policy-article">
              <header>
                <span class="eyebrow">GoodsCity policies</span>
                <h2 id="replacement-shipping-title">Replacement &amp; Shipping</h2>
                <p>These sections follow the current Replacement Policy and Shipping Policy published on goodscity.in. They are formatted here for the UI prototype.</p>
              </header>
              <section class="policy-section" id="replacement-policy">
                <h2>Replacement Policy</h2>
                ${policyParagraphs(POLICIES.replacement)}
              </section>
              <section class="policy-section" id="shipping-policy">
                <h2>Shipping Policy</h2>
                ${policyParagraphs(POLICIES.shipping)}
              </section>
            </article>
          </div>
        </section>
      </div>`;
  }

  function renderPolicyDocumentPage(kind) {
    const isPrivacy = kind === "privacy";
    const sections = isPrivacy ? POLICIES.privacy : POLICIES.terms;
    const title = isPrivacy ? "Privacy Policy" : "Terms & Conditions";
    const intro = isPrivacy
      ? "How the current GoodsCity Privacy Policy describes the collection, use and handling of personal information."
      : "The general terms and conditions on which GoodsCity provides products and services through its website.";
    return `
      <div class="policy-document densely-enter">
        <div class="container policy-grid">
          <aside class="policy-toc" aria-label="On this page">
            <h2>On this page</h2>
            ${sections.map((section) => `<a href="#${escapeAttr(section.id)}">${escapeHTML(section.title)}</a>`).join("")}
            <a href="/policies/">All policies</a>
          </aside>
          <article class="policy-article">
            <header>
              ${breadcrumb([{ label: "Home", href: "/" }, { label: "Policies", href: "/policies/" }, { label: title }])}
              <span class="eyebrow">GoodsCity policies</span>
              <h1>${escapeHTML(title)}</h1>
              <p>${escapeHTML(intro)} Lasting content is reused from the existing policy for this prototype and should be reviewed before production launch.</p>
            </header>
            ${sections.map((section) => `
              <section class="policy-section" id="${escapeAttr(section.id)}">
                <h2>${escapeHTML(section.title)}</h2>
                ${policyParagraphs(section.body)}
                ${section.note ? `<p class="policy-source-note">${escapeHTML(section.note)}</p>` : ""}
              </section>`).join("")}
          </article>
        </div>
      </div>`;
  }

  function renderCartSummary() {
    const totals = cartTotals();
    return `
      <aside class="cart-summary-card" aria-labelledby="summary-title">
        <h2 id="summary-title">Order summary</h2>
        <div class="summary-row"><span>Subtotal (${totals.count} ${totals.count === 1 ? "item" : "items"})</span><span>${formatINR(totals.subtotal)}</span></div>
        <div class="summary-row"><span>Original price</span><span>${formatINR(totals.original)}</span></div>
        <div class="summary-row"><span>You save</span><span>− ${formatINR(Math.max(0, totals.original - totals.subtotal))}</span></div>
        <div class="summary-row total"><span>Total</span><strong>${formatINR(totals.subtotal)}</strong></div>
        <p class="summary-disclaimer">UI prototype only. Delivery, taxes and payment are not calculated here. Checkout stops at a clearly labelled placeholder.</p>
        <button class="btn btn-primary btn-full" type="button" data-action="open-checkout">${icon("lock")} Checkout placeholder</button>
        <a class="btn btn-outline btn-full" href="/shop/" style="margin-top:9px">Continue shopping</a>
        <p class="cart-note" style="margin:15px 0 0;text-align:center">Bag contents are saved only in this browser.</p>
      </aside>`;
  }

  function renderCartPageContent() {
    const details = cartDetails();
    if (!details.length) {
      return `
        <div class="empty-panel">
          <span class="empty-icon">${icon("bag")}</span>
          <h2>Your bag is waiting for something good.</h2>
          <p>Explore thoughtful appliances for the kitchen, wardrobe and every corner of home.</p>
          <a class="btn btn-primary" href="/shop/">Explore the collection ${icon("arrow-right", "icon-sm")}</a>
        </div>`;
    }
    return `
      <div class="cart-page-grid">
        <div class="cart-page-lines">
          ${details.map(({ product, qty }) => {
            const compare = Number(product.compareAt || product.price);
            const collection = COLLECTION_BY_SLUG.get(product.collection);
            return `
              <article class="cart-page-line">
                <a class="cart-line-media" href="${productUrl(product)}" aria-label="View ${escapeAttr(product.name)}"><img src="${escapeAttr(product.cardImage)}" alt="${escapeAttr(product.name)}" width="300" height="300" loading="lazy" decoding="async" /></a>
                <div>
                  <h2><a href="${productUrl(product)}">${escapeHTML(product.shortName)}</a></h2>
                  <p class="cart-page-line-meta">${escapeHTML(collection?.name || product.storeCategory)} · ${escapeHTML(product.sku)}</p>
                  <div class="cart-line-bottom" style="justify-content:flex-start">
                    <div class="qty-control" aria-label="Quantity for ${escapeAttr(product.shortName)}">
                      <button type="button" data-action="cart-decrease" data-id="${escapeAttr(product.id)}" data-source="page" aria-label="Decrease quantity for ${escapeAttr(product.shortName)}">${icon("minus", "icon-sm")}</button>
                      <span aria-live="polite">${qty}</span>
                      <button type="button" data-action="cart-increase" data-id="${escapeAttr(product.id)}" data-source="page" aria-label="Increase quantity for ${escapeAttr(product.shortName)}" ${qty >= MAX_QTY ? "disabled" : ""}>${icon("plus", "icon-sm")}</button>
                    </div>
                    <button class="remove-link" type="button" data-action="cart-remove" data-id="${escapeAttr(product.id)}" data-source="page">Remove</button>
                  </div>
                </div>
                <div class="cart-page-line-price">
                  <strong>${formatINR(product.price * qty)}</strong>
                  ${compare > product.price ? `<span class="cart-line-meta">Original ${formatINR(compare * qty)}</span>` : ""}
                  <span class="cart-line-meta" style="display:block">${qty} × ${formatINR(product.price)}</span>
                </div>
              </article>`;
          }).join("")}
        </div>
        ${renderCartSummary()}
      </div>`;
  }

  function renderCartPage() {
    const totals = cartTotals();
    return `
      <div class="densely-enter">
        <section class="page-hero centered">
          <div class="container container-narrow">
            ${breadcrumb([{ label: "Home", href: "/" }, { label: "Cart" }])}
            <span class="eyebrow no-rule">Your bag</span>
            <h1 class="page-title">Your <em>home edit.</em></h1>
            <p class="lead">${totals.count ? `${totals.count} ${totals.count === 1 ? "piece" : "pieces"}, ready when you are. Review your edit before the checkout placeholder.` : "A few good things for the everyday, all in one place."}</p>
          </div>
        </section>
        <section class="section-sm"><div class="container" id="cart-page-content">${renderCartPageContent()}</div></section>
      </div>`;
  }

  function renderWishlistContent() {
    const saved = state.wishlist.map((id) => PRODUCT_BY_ID.get(id)).filter(Boolean);
    if (!saved.length) {
      return `
        <div class="empty-panel">
          <span class="empty-icon">${icon("heart")}</span>
          <h2>Nothing saved just yet.</h2>
          <p>Tap the heart on any product to keep a shortlist here. Your saved items stay in this browser only.</p>
          <a class="btn btn-primary" href="/shop/">Discover the collection ${icon("arrow-right", "icon-sm")}</a>
        </div>`;
    }
    return `
      <p class="catalog-count" style="margin-bottom:22px">${saved.length} saved ${saved.length === 1 ? "piece" : "pieces"}</p>
      <div class="product-grid">${saved.map((product) => productCard(product)).join("")}</div>`;
  }

  function renderWishlistPage() {
    return `
      <div class="densely-enter">
        <section class="page-hero centered">
          <div class="container container-narrow">
            ${breadcrumb([{ label: "Home", href: "/" }, { label: "Wishlist" }])}
            <span class="eyebrow no-rule">Saved for home</span>
            <h1 class="page-title">Good things,<br /><em>kept close.</em></h1>
            <p class="lead">Your shortlist of thoughtful pieces, saved locally in this browser.</p>
          </div>
        </section>
        <section class="section-sm"><div class="container" id="wishlist-content">${renderWishlistContent()}</div></section>
      </div>`;
  }

  function searchProducts(query) {
    const terms = normalizeQuery(query).split(" ").filter(Boolean);
    if (!terms.length) return [];
    return PRODUCTS.filter((product) => {
      const haystack = normalizeQuery(productText(product));
      return terms.every((term) => haystack.includes(term));
    });
  }

  function renderSearchResultRows(products, limit = 6) {
    return products.slice(0, limit).map((product) => `
      <a class="search-result" href="${productUrl(product)}">
        <img src="${escapeAttr(product.cardImage)}" alt="" width="64" height="64" loading="lazy" />
        <div><strong>${escapeHTML(product.shortName)}</strong><span>${escapeHTML(product.sku)} · ${escapeHTML(COLLECTION_BY_SLUG.get(product.collection)?.name || product.storeCategory)}</span></div>
        <span class="search-result-price">${formatINR(product.price)}</span>
      </a>`).join("");
  }

  function renderSearchOverlayResults(rawQuery) {
    const query = String(rawQuery || "").trim();
    const normalized = normalizeQuery(query);
    const results = normalized ? searchProducts(query) : PRODUCTS.filter((product) => product.featured).slice(0, 4);
    const label = normalized ? (results.length ? `${results.length} ${results.length === 1 ? "match" : "matches"} for “${escapeHTML(query)}”` : `No matches for “${escapeHTML(query)}”`) : "A good place to start";
    const suggestions = ["Garment steamer", "SmartCook", "Blender", "Room heater", "GC-0111", "Steam & Style"];
    return `
      <div class="search-suggested-label">${label}</div>
      ${results.length ? `<div class="search-results">${renderSearchResultRows(results, 6)}</div>` : `<div class="search-empty">Try a product name, a code such as GC-281, or a collection like “Cook &amp; Nourish”.</div>`}
      ${normalized && results.length ? `<div class="search-suggested-label">See the full search</div><div class="search-suggested"><button type="button" data-action="submit-overlay-search">View all ${results.length} ${results.length === 1 ? "match" : "matches"} ${icon("arrow-right", "icon-sm")}</button></div>` : ""}
      <div class="search-suggested-label">Try searching for</div>
      <div class="search-suggested">${suggestions.map((suggestion) => `<button type="button" data-action="search-suggestion" data-value="${escapeAttr(suggestion)}">${escapeHTML(suggestion)}</button>`).join("")}</div>`;
  }

  function renderSearchPageResults(rawQuery) {
    const query = String(rawQuery || "").trim();
    const results = query ? searchProducts(query) : PRODUCTS.filter((product) => product.featured).slice(0, 4);
    if (!query) {
      return `
        <div class="section-head" style="margin-bottom:30px"><div><span class="eyebrow">A good place to start</span><h2 class="display-title">Explore a few <em>favourites.</em></h2></div></div>
        <div class="product-grid">${results.map((product) => productCard(product)).join("")}</div>`;
    }
    if (!results.length) {
      return `
        <div class="empty-panel">
          <span class="empty-icon">${icon("search")}</span>
          <h2>No matches for “${escapeHTML(query)}”.</h2>
          <p>Try a shorter product name, a code such as GC-281, or a collection name. You can also ask our team for guidance.</p>
          <div class="hero-actions" style="justify-content:center;margin-bottom:0"><button class="btn btn-primary" type="button" data-action="clear-search-page">Clear search</button><a class="btn btn-outline" href="/shop/">Browse all pieces</a></div>
        </div>`;
    }
    return `
      <div class="catalog-meta"><span class="catalog-count">${results.length} ${results.length === 1 ? "piece" : "pieces"} found for “${escapeHTML(query)}”</span><a class="text-link" href="/shop/">Browse the full collection ${icon("arrow-right", "icon-sm")}</a></div>
      <div class="product-grid">${results.map((product) => productCard(product)).join("")}</div>`;
  }

  function renderSearchPage() {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q") || "";
    state.searchPageQuery = query;
    return `
      <div class="densely-enter">
        <section class="page-hero centered">
          <div class="container container-narrow">
            ${breadcrumb([{ label: "Home", href: "/" }, { label: "Search" }])}
            <span class="eyebrow no-rule">Search GoodsCity</span>
            <h1 class="page-title">What can we<br /><em>find for you?</em></h1>
            <p class="lead">Search by product name, product code or collection.</p>
            <form class="search-page-form" id="search-page-form" role="search" style="margin-inline:auto">
              <label class="sr-only" for="search-page-input">Search products</label>
              <input id="search-page-input" name="q" type="search" value="${escapeAttr(query)}" placeholder="Try “steamer”, “GC-281” or “blender”" autocomplete="off" />
              <button class="btn btn-primary" type="submit">${icon("search")} Search</button>
            </form>
          </div>
        </section>
        <section class="section-sm"><div class="container" id="search-page-results" aria-live="polite">${renderSearchPageResults(query)}</div></section>
      </div>`;
  }

  function renderNotFoundPage() {
    return `
      <section class="not-found densely-enter">
        <div class="container">
          <div class="not-found-art"><img src="/images/products/gc281.jpg" alt="GoodsCity SmartCook Kettle Pro" width="300" height="300" /></div>
          <span class="eyebrow no-rule">404 · Lost in the home</span>
          <h1>This page has<br /><em>wandered off.</em></h1>
          <p>The address may have changed, or the page may be taking a little break. Let’s get you back to something good.</p>
          <div class="hero-actions" style="justify-content:center;margin-bottom:0">
            <a class="btn btn-primary" href="/">Back to Home</a>
            <a class="btn btn-outline" href="/shop/">Shop the Collection</a>
          </div>
        </div>
      </section>`;
  }

  function isSupportPath(path) {
    return ["/forms", "/support", "/contact-us", "/complaint-form", "/warranty-registration", "/extended-warranty", "/policies", "/privacy-policy", "/terms-and-conditions"].includes(path);
  }

  function announcementHTML() {
    return `<div class="announcement"><span>1-Year Warranty <i></i> <span class="desktop-only">365 Days of Customer Support <i></i></span> Thoughtfully designed for every age</span></div>`;
  }

  function headerHTML() {
    const path = normalizePath(window.location.pathname);
    const homeActive = path === "/";
    const shopActive = path === "/shop" || path.startsWith("/product");
    const aboutActive = path === "/about-us";
    const supportActive = isSupportPath(path);
    return `
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <a class="brand" href="/" aria-label="GoodsCity home">
            <img src="/images/brand/logo-color.png" alt="GoodsCity — Bring Great Things Home" width="74" height="48" />
          </a>
          <nav class="desktop-nav" aria-label="Main navigation">
            <div class="nav-item"><a class="nav-link${homeActive ? " is-active" : ""}" href="/">Home</a></div>
            <div class="nav-item">
              <a class="nav-link${shopActive ? " is-active" : ""}" href="/shop/" aria-haspopup="true">Shop ${icon("chevron-down", "icon-sm")}</a>
              <div class="nav-dropdown wide" aria-label="Shop collections">
                <div class="dropdown-grid">
                  <a class="dropdown-link" href="/shop/"><span>All pieces<small>Browse all ${PRODUCTS.length} products</small></span>${icon("arrow-up-right", "icon-sm")}</a>
                  ${COLLECTIONS.map((collection) => `<a class="dropdown-link" href="${collectionUrl(collection.slug)}"><span>${escapeHTML(collection.name)}<small>${escapeHTML(collection.kicker)} · ${collectionCount(collection.slug)} pieces</small></span>${icon("arrow-up-right", "icon-sm")}</a>`).join("")}
                </div>
                <a class="dropdown-feature" href="${productUrl(PRODUCT_BY_ID.get("gc281"))}">
                  <img src="/images/products/gc281.jpg" alt="" width="112" height="96" />
                  <span><strong>Good living edit</strong><span>Meet the SmartCook Kettle Pro GC281 — one thoughtful piece for so many kitchen rituals.</span></span>
                </a>
              </div>
            </div>
            <div class="nav-item"><a class="nav-link${aboutActive ? " is-active" : ""}" href="/about-us/">About Us</a></div>
            <div class="nav-item">
              <a class="nav-link${supportActive ? " is-active" : ""}" href="/forms/" aria-haspopup="true">Support &amp; Care ${icon("chevron-down", "icon-sm")}</a>
              <div class="nav-dropdown" aria-label="Support links">
                <div class="dropdown-grid">
                  <a class="dropdown-link" href="/forms/"><span>Support hub<small>Choose your query</small></span>${icon("chevron-right", "icon-sm")}</a>
                  <a class="dropdown-link" href="/contact-us/"><span>Contact Us<small>Write, call or visit</small></span>${icon("chevron-right", "icon-sm")}</a>
                  <a class="dropdown-link" href="/complaint-form/"><span>Complaint Form<small>Tell us what happened</small></span>${icon("chevron-right", "icon-sm")}</a>
                  <a class="dropdown-link" href="/warranty-registration/"><span>Warranty Registration<small>Register your purchase</small></span>${icon("chevron-right", "icon-sm")}</a>
                  <a class="dropdown-link" href="/extended-warranty/"><span>Extended Warranty<small>The six-month application</small></span>${icon("chevron-right", "icon-sm")}</a>
                  <a class="dropdown-link" href="/policies/"><span>Policies<small>Replacement, shipping &amp; more</small></span>${icon("chevron-right", "icon-sm")}</a>
                </div>
              </div>
            </div>
          </nav>
          <div class="header-actions">
            <button class="search-trigger header-search-trigger" type="button" data-action="open-search" aria-label="Search products">${icon("search")}<span class="header-search-label">Search products</span></button>
            <a class="icon-btn wishlist-header cart-button-wrap" href="/wishlist/" data-wishlist-header aria-label="Wishlist, ${state.wishlist.length} saved">
              ${icon("heart")}<span class="cart-count" data-wishlist-count ${state.wishlist.length ? "" : "hidden"}>${state.wishlist.length}</span>
            </a>
            <button class="icon-btn cart-button-wrap" type="button" data-action="open-cart" data-cart-button aria-label="Open bag, ${cartTotals().count} items">
              ${icon("bag")}<span class="cart-count" data-cart-count ${cartTotals().count ? "" : "hidden"}>${cartTotals().count}</span>
            </button>
            <button class="icon-btn mobile-menu-btn" type="button" data-action="open-mobile" aria-label="Open menu">${icon("menu")}</button>
          </div>
        </div>
      </header>`;
  }

  function footerHTML() {
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <img src="/images/brand/logo-white.png" alt="GoodsCity" width="94" height="107" loading="lazy" />
              <p>Thoughtfully designed home appliances that make daily life seamless and refreshing for every age. Bring great things home.</p>
              <div class="footer-socials" aria-label="GoodsCity social channels">${socialLinks()}</div>
            </div>
            <div class="footer-col">
              <h3>Explore</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/shop/">Shop all pieces</a></li>
                ${COLLECTIONS.slice(0, 4).map((collection) => `<li><a href="${collectionUrl(collection.slug)}">${escapeHTML(collection.name)}</a></li>`).join("")}
                <li><a href="/about-us/">About Us</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h3>Support &amp; Care</h3>
              <ul>
                <li><a href="/forms/">Support hub</a></li>
                <li><a href="/contact-us/">Contact Us</a></li>
                <li><a href="/complaint-form/">Complaint Form</a></li>
                <li><a href="/warranty-registration/">Warranty Registration</a></li>
                <li><a href="/extended-warranty/">Extended Warranty</a></li>
                <li><a href="/cart/">Your bag</a></li>
                <li><a href="/wishlist/">Wishlist</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h3>We’re here to help</h3>
              <div class="footer-contact-line">${icon("map-pin")}<p style="margin:0">${escapeHTML(CONTACT.address)}</p></div>
              <div class="footer-contact-line">${icon("phone")}<p style="margin:0"><a href="${CONTACT.phoneHref}">${CONTACT.phoneDisplay}</a></p></div>
              <div class="footer-contact-line">${icon("mail")}<p style="margin:0"><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p></div>
              <div class="hero-actions" style="margin:20px 0 0">
                <a class="btn btn-ghost-light btn-sm" href="${CONTACT.whatsapp}" target="_blank" rel="noopener noreferrer">${icon("whatsapp", "icon-sm")} WhatsApp</a>
                <a class="btn btn-ghost-light btn-sm" href="/policies/">Policies</a>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} DB Brands Pvt. Ltd. All rights reserved.</span>
            <span><a href="/privacy-policy/">Privacy Policy</a> · <a href="/terms-and-conditions/">Terms &amp; Conditions</a> · <a href="/policies/">Replacement &amp; Shipping</a> · UI prototype</span>
          </div>
        </div>
      </footer>`;
  }

  function floatingHTML() {
    return `
      <button class="floating-whatsapp" type="button" data-action="toggle-chat" aria-expanded="false" aria-controls="chat-root" aria-label="Open GoodsCity WhatsApp help">
        <span class="floating-whatsapp-icon">${icon("whatsapp")}</span><strong>Need help?</strong>
      </button>`;
  }

  function renderCartDrawer() {
    const el = document.getElementById("cart-drawer");
    if (!el) return;
    const details = cartDetails();
    const totals = cartTotals();
    if (!details.length) {
      el.innerHTML = `
        <div class="drawer-header"><h2 id="cart-drawer-title">Your bag</h2><button class="icon-btn" type="button" data-action="close-drawers" data-autofocus aria-label="Close bag">${icon("x")}</button></div>
        <div class="drawer-body">
          <div class="empty-panel">
            <span class="empty-icon">${icon("bag")}</span>
            <h3>Your bag is waiting.</h3>
            <p>Bring home something thoughtful for the everyday. Your bag is saved locally in this browser.</p>
            <a class="btn btn-primary" href="/shop/">Explore the collection</a>
          </div>
        </div>`;
      return;
    }
    el.innerHTML = `
      <div class="drawer-header"><h2 id="cart-drawer-title">Your bag <span style="font-family:var(--sans);font-size:.78rem;color:var(--muted);font-weight:600">(${totals.count})</span></h2><button class="icon-btn" type="button" data-action="close-drawers" data-autofocus aria-label="Close bag">${icon("x")}</button></div>
      <div class="drawer-body">
        ${details.map(({ product, qty }) => `
          <article class="cart-line">
            <a class="cart-line-media" href="${productUrl(product)}" aria-label="View ${escapeAttr(product.name)}"><img src="${escapeAttr(product.cardImage)}" alt="${escapeAttr(product.name)}" width="300" height="300" loading="lazy" /></a>
            <div>
              <a href="${productUrl(product)}"><h3 class="cart-line-title">${escapeHTML(product.shortName)}</h3></a>
              <div class="cart-line-meta">${escapeHTML(product.sku)} · ${formatINR(product.price)}</div>
              <div class="cart-line-bottom">
                <div class="qty-control" aria-label="Quantity for ${escapeAttr(product.shortName)}">
                  <button type="button" data-action="cart-decrease" data-id="${escapeAttr(product.id)}" data-source="drawer" aria-label="Decrease quantity for ${escapeAttr(product.shortName)}">${icon("minus", "icon-sm")}</button>
                  <span aria-live="polite">${qty}</span>
                  <button type="button" data-action="cart-increase" data-id="${escapeAttr(product.id)}" data-source="drawer" aria-label="Increase quantity for ${escapeAttr(product.shortName)}" ${qty >= MAX_QTY ? "disabled" : ""}>${icon("plus", "icon-sm")}</button>
                </div>
                <span class="cart-line-price">${formatINR(product.price * qty)}</span>
              </div>
              <button class="remove-link" type="button" data-action="cart-remove" data-id="${escapeAttr(product.id)}" data-source="drawer">Remove</button>
            </div>
          </article>`).join("")}
      </div>
      <div class="drawer-footer">
        <div class="cart-total-row"><span>Subtotal</span><strong>${formatINR(totals.subtotal)}</strong></div>
        <p class="cart-note">You save ${formatINR(Math.max(0, totals.original - totals.subtotal))} on the original price. Taxes and delivery are not calculated in this prototype.</p>
        <button class="btn btn-primary btn-full" type="button" data-action="open-checkout">${icon("lock")} Checkout placeholder</button>
        <a class="btn btn-outline btn-full" href="/cart/">View full bag</a>
      </div>`;
  }

  function renderMobileDrawer() {
    const el = document.getElementById("mobile-drawer");
    if (!el) return;
    el.innerHTML = `
      <div class="drawer-header"><h2>Menu</h2><button class="icon-btn" type="button" data-action="close-drawers" data-autofocus aria-label="Close menu">${icon("x")}</button></div>
      <div class="drawer-body" style="padding:0"><div class="mobile-nav">
        <div class="mobile-nav-section">
          <span>Explore</span>
          <a class="mobile-nav-link" href="/">Home ${icon("arrow-up-right", "icon-sm")}</a>
          <a class="mobile-nav-link" href="/shop/">Shop all pieces ${icon("arrow-up-right", "icon-sm")}</a>
          <button class="mobile-nav-link" type="button" data-action="open-search">Search ${icon("search", "icon-sm")}</button>
          <a class="mobile-nav-link" href="/about-us/">About Us ${icon("arrow-up-right", "icon-sm")}</a>
          <a class="mobile-nav-link" href="/forms/">Support &amp; Care ${icon("arrow-up-right", "icon-sm")}</a>
        </div>
        <div class="mobile-nav-section">
          <span>Shop by ritual</span>
          ${COLLECTIONS.map((collection) => `<a class="mobile-collection-link" href="${collectionUrl(collection.slug)}"><span>${escapeHTML(collection.name)}</span><small>${collectionCount(collection.slug)} pieces ${icon("chevron-right", "icon-sm")}</small></a>`).join("")}
        </div>
        <div class="mobile-nav-bottom">
          <a class="btn btn-outline" href="/wishlist/">${icon("heart", "icon-sm")} Saved${state.wishlist.length ? ` <span class="cart-count">${state.wishlist.length}</span>` : ""}</a>
          <button class="btn btn-primary" type="button" data-action="open-cart">${icon("bag", "icon-sm")} Bag${cartTotals().count ? ` <span class="cart-count" style="position:static">${cartTotals().count}</span>` : ""}</button>
        </div>
      </div></div>`;
  }

  function renderFilterDrawer() {
    const el = document.getElementById("filter-drawer");
    if (!el) return;
    if (!state.shop) {
      el.innerHTML = "";
      return;
    }
    const count = filteredCatalog().length;
    el.innerHTML = `
      <div class="drawer-header"><h2 id="filter-drawer-title">Filter the collection</h2><button class="icon-btn" type="button" data-action="close-drawers" data-autofocus aria-label="Close filters">${icon("x")}</button></div>
      <div class="drawer-body"><div id="drawer-filter-groups">${renderFilterGroups("drawer")}</div></div>
      <div class="drawer-footer">
        <div class="cart-total-row"><span>Showing</span><strong id="filter-show-count">${count} ${count === 1 ? "piece" : "pieces"}</strong></div>
        <button class="btn btn-primary btn-full" type="button" data-action="close-drawers">Show results</button>
        <button class="btn btn-outline btn-full" type="button" data-action="reset-filters">${icon("rotate-ccw", "icon-sm")} Reset filters</button>
      </div>`;
  }

  function renderSearchOverlay() {
    const el = document.getElementById("search-overlay");
    if (!el) return;
    el.innerHTML = `
      <div class="search-panel" role="dialog" aria-modal="true" aria-labelledby="search-overlay-title">
        <form class="search-input-row" id="overlay-search-form" role="search">
          <label class="sr-only" for="overlay-search-input" id="search-overlay-title">Search GoodsCity products</label>
          ${icon("search")}
          <input id="overlay-search-input" name="q" type="search" value="${escapeAttr(state.searchQuery)}" placeholder="Search products, codes or collections…" autocomplete="off" data-autofocus aria-controls="search-overlay-results" aria-expanded="true" />
          <button class="icon-btn small" type="button" data-action="close-search" aria-label="Close search">${icon("x")}</button>
        </form>
        <div id="search-overlay-results">${renderSearchOverlayResults(state.searchQuery)}</div>
      </div>`;
  }

  function renderModal() {
    const root = document.getElementById("modal-root");
    if (!root) return;
    if (state.lightboxIndex !== null && state.pdp) {
      const product = PRODUCT_BY_SLUG.get(state.pdp.slug);
      if (!product) {
        state.lightboxIndex = null;
        root.innerHTML = "";
        return;
      }
      const index = state.lightboxIndex;
      root.innerHTML = `
        <div class="lightbox" role="dialog" aria-modal="true" aria-label="${escapeAttr(product.name)} image viewer">
          <div class="lightbox-top"><strong>${escapeHTML(product.shortName)}</strong><button class="icon-btn" type="button" data-action="close-lightbox" data-autofocus aria-label="Close image viewer">${icon("x")}</button></div>
          <div class="lightbox-image-wrap"><img src="${escapeAttr(product.images[index])}" alt="${escapeAttr(product.name)} — view ${index + 1} of ${product.images.length}" width="1050" height="760" /></div>
          <div class="lightbox-bottom">
            ${product.images.length > 1 ? `<button class="btn btn-ghost-light btn-sm" type="button" data-action="lightbox-prev">${icon("arrow-left", "icon-sm")} Previous</button>` : ""}
            <span class="pill" style="align-self:center;color:var(--white);background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.2)">${index + 1} / ${product.images.length}</span>
            ${product.images.length > 1 ? `<button class="btn btn-ghost-light btn-sm" type="button" data-action="lightbox-next">Next ${icon("arrow-right", "icon-sm")}</button>` : ""}
          </div>
        </div>`;
      return;
    }
    if (!state.modal) {
      root.innerHTML = "";
      return;
    }
    if (state.modal.type === "quick-view") {
      const product = PRODUCT_BY_ID.get(state.modal.id);
      if (!product) {
        state.modal = null;
        root.innerHTML = "";
        return;
      }
      const saved = state.wishlist.includes(product.id);
      const isOut = product.stock !== "in";
      const collection = COLLECTION_BY_SLUG.get(product.collection);
      root.innerHTML = `
        <div class="modal-shell" data-modal-shell>
          <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="quick-view-title">
            <button class="icon-btn modal-close" type="button" data-action="close-modal" data-autofocus aria-label="Close quick view">${icon("x")}</button>
            <div class="quick-view-grid">
              <div class="quick-view-media"><img src="${escapeAttr(product.images[0])}" alt="${escapeAttr(product.name)}" width="640" height="520" /></div>
              <div class="quick-view-content">
                <span class="eyebrow">${escapeHTML(collection?.name || "GoodsCity")} · ${escapeHTML(product.sku)}</span>
                <h2 id="quick-view-title">${escapeHTML(product.shortName)}</h2>
                <div class="price-row"><span class="price-now">${formatINR(product.price)}</span>${product.compareAt > product.price ? `<span class="price-was">${formatINR(product.compareAt)}</span><span class="price-save">Save ${formatINR(savings(product))}</span>` : ""}</div>
                <p>${escapeHTML(product.shortDescription)}</p>
                <ul class="feature-list">${product.features.slice(0, 4).map((feature) => `<li>${icon("check")}<span>${escapeHTML(feature)}</span></li>`).join("")}</ul>
                <span class="stock-pill${isOut ? " out" : ""}">${isOut ? "Currently out of stock" : "In stock"}</span>
                <div class="quick-view-actions">
                  <button class="btn btn-primary" type="button" data-action="add-to-cart" data-id="${escapeAttr(product.id)}" ${isOut ? "disabled" : ""}>${icon("bag")} ${isOut ? "Out of stock" : "Add to Cart"}</button>
                  <a class="btn btn-outline" href="${productUrl(product)}">Full details</a>
                  <button class="btn btn-outline wishlist-btn-inline${saved ? " is-active" : ""}" type="button" data-action="toggle-wishlist" data-id="${escapeAttr(product.id)}" aria-pressed="${saved}" aria-label="${saved ? "Remove from" : "Save to"} wishlist">${icon("heart")} <span class="wishlist-text">${saved ? "Saved" : "Wishlist"}</span></button>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      return;
    }
    if (state.modal.type === "checkout") {
      root.innerHTML = `
        <div class="modal-shell" data-modal-shell>
          <div class="modal-card checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <button class="icon-btn modal-close" type="button" data-action="close-modal" data-autofocus aria-label="Close checkout placeholder">${icon("x")}</button>
            <span class="empty-icon">${icon("lock")}</span>
            <h2 id="checkout-title">Checkout is a UI placeholder</h2>
            <p>This prototype stops before checkout. No customer details, delivery options, payment information or orders are collected. A future commerce backend can take over from here.</p>
            <div class="hero-actions" style="justify-content:center;margin-bottom:0">
              <button class="btn btn-primary" type="button" data-action="close-modal">Back to bag</button>
              <a class="btn btn-outline" href="/contact-us/">Talk to GoodsCity</a>
            </div>
          </div>
        </div>`;
    }
  }

  function renderChatRoot() {
    const root = document.getElementById("chat-root");
    if (!root) return;
    if (!state.chatOpen) {
      root.innerHTML = "";
      return;
    }
    const whatsappText = encodeURIComponent("Hi GoodsCity, I'd like some help with a product.");
    root.innerHTML = `
      <aside class="chat-panel" role="dialog" aria-label="GoodsCity help">
        <div class="chat-head"><div><strong>GoodsCity Support</strong><span>Product guidance &amp; care</span></div><button class="icon-btn small" type="button" data-action="toggle-chat" data-autofocus aria-label="Close help panel">${icon("x")}</button></div>
        <div class="chat-body">
          <div class="chat-bubble">Looking for the right product or help with one you already own? Reach our team on WhatsApp, call us, or choose a support form.</div>
          <div class="chat-quick-links">
            <a href="${CONTACT.whatsapp}?text=${whatsappText}" target="_blank" rel="noopener noreferrer"><span>Continue on WhatsApp</span>${icon("arrow-up-right", "icon-sm")}</a>
            <a href="${CONTACT.phoneHref}"><span>Call ${CONTACT.phoneDisplay}</span>${icon("phone", "icon-sm")}</a>
            <a href="/forms/"><span>Open Support &amp; Care</span>${icon("arrow-right", "icon-sm")}</a>
            <a href="/contact-us/"><span>Send a message</span>${icon("arrow-right", "icon-sm")}</a>
          </div>
          <p class="chat-disclaimer">This panel is part of the UI prototype. WhatsApp and phone links open their usual apps; no chat messages are stored here.</p>
        </div>
      </aside>`;
  }

  function focusFirst(root, selector = "[data-autofocus]") {
    if (!root) return;
    window.requestAnimationFrame(() => {
      const target = root.querySelector(selector) || root.querySelector("button, a[href], input, select, textarea, [tabindex]");
      if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    });
  }

  function applyOverlayState() {
    const overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.toggle("is-open", Boolean(state.drawer));
    ["cart", "mobile", "filters"].forEach((name) => {
      const el = document.getElementById({ cart: "cart-drawer", mobile: "mobile-drawer", filters: "filter-drawer" }[name]);
      if (!el) return;
      const open = state.drawer === name;
      el.classList.toggle("is-open", open);
      el.setAttribute("aria-hidden", String(!open));
    });
    const search = document.getElementById("search-overlay");
    if (search) {
      search.classList.toggle("is-open", state.searchOpen);
      search.setAttribute("aria-hidden", String(!state.searchOpen));
    }
    const modalOpen = Boolean(state.modal) || state.lightboxIndex !== null;
    document.body.classList.toggle("no-scroll", Boolean(state.drawer || state.searchOpen || modalOpen || state.chatOpen));
    const chatButton = document.querySelector('[data-action="toggle-chat"]');
    if (chatButton) chatButton.setAttribute("aria-expanded", String(state.chatOpen));
  }

  function rememberFocus() {
    state.lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }

  function restoreFocus() {
    if (state.lastFocus && document.contains(state.lastFocus)) {
      state.lastFocus.focus({ preventScroll: true });
    }
    state.lastFocus = null;
  }

  function openDrawer(name) {
    rememberFocus();
    if (state.drawer === "mobile" && name !== "mobile") state.lastFocus = document.querySelector(".mobile-menu-btn");
    state.drawer = name;
    state.searchOpen = false;
    state.modal = null;
    state.lightboxIndex = null;
    state.chatOpen = false;
    if (name === "cart") renderCartDrawer();
    if (name === "mobile") renderMobileDrawer();
    if (name === "filters") renderFilterDrawer();
    renderModal();
    renderChatRoot();
    applyOverlayState();
    focusFirst(document.getElementById(`${name === "mobile" ? "mobile" : name}-drawer`));
  }

  function closeDrawers(shouldRestore = true) {
    if (!state.drawer) return;
    state.drawer = null;
    applyOverlayState();
    if (shouldRestore) restoreFocus();
  }

  function openSearch() {
    rememberFocus();
    if (state.drawer) {
      if (state.drawer === "mobile") state.lastFocus = document.querySelector(".mobile-menu-btn");
      state.drawer = null;
    }
    state.searchOpen = true;
    state.searchQuery = "";
    state.modal = null;
    state.lightboxIndex = null;
    state.chatOpen = false;
    renderSearchOverlay();
    renderModal();
    renderChatRoot();
    applyOverlayState();
    focusFirst(document.getElementById("search-overlay"));
  }

  function closeSearch(shouldRestore = true) {
    if (!state.searchOpen) return;
    state.searchOpen = false;
    applyOverlayState();
    if (shouldRestore) restoreFocus();
  }

  function setActiveSearchQuery(query) {
    state.searchQuery = query;
    const results = document.getElementById("search-overlay-results");
    if (results) results.innerHTML = renderSearchOverlayResults(query);
  }

  function closeModal(shouldRestore = true) {
    if (!state.modal && state.lightboxIndex === null) return;
    state.modal = null;
    state.lightboxIndex = null;
    renderModal();
    applyOverlayState();
    if (shouldRestore) restoreFocus();
  }

  function openLightbox() {
    if (!state.pdp) return;
    rememberFocus();
    state.lightboxIndex = state.pdp.imageIndex;
    state.modal = null;
    state.chatOpen = false;
    renderModal();
    applyOverlayState();
    focusFirst(document.getElementById("modal-root"));
  }

  function stepLightbox(delta) {
    if (!state.pdp || state.lightboxIndex === null) return;
    const product = PRODUCT_BY_SLUG.get(state.pdp.slug);
    if (!product) return;
    const total = product.images.length;
    state.lightboxIndex = (state.lightboxIndex + delta + total) % total;
    state.pdp.imageIndex = state.lightboxIndex;
    updatePdpGallery(state.pdp.imageIndex);
    focusFirst(document.getElementById("modal-root"));
  }

  function toggleChat() {
    if (!state.chatOpen) {
      rememberFocus();
      state.chatOpen = true;
      if (state.drawer) state.drawer = null;
      state.searchOpen = false;
      state.modal = null;
      state.lightboxIndex = null;
      renderModal();
      renderChatRoot();
      applyOverlayState();
      focusFirst(document.getElementById("chat-root"));
    } else {
      state.chatOpen = false;
      renderChatRoot();
      applyOverlayState();
      restoreFocus();
    }
  }

  function syncWishlistUI() {
    const count = state.wishlist.length;
    document.querySelectorAll("[data-wishlist-count]").forEach((el) => {
      el.textContent = String(count);
      el.hidden = count === 0;
    });
    document.querySelectorAll("[data-wishlist-header]").forEach((el) => el.setAttribute("aria-label", `Wishlist, ${count} saved`));
    document.querySelectorAll('[data-action="toggle-wishlist"]').forEach((button) => {
      const product = PRODUCT_BY_ID.get(button.dataset.id);
      if (!product) return;
      const active = state.wishlist.includes(product.id);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", `${active ? "Remove" : "Save"} ${product.shortName} ${active ? "from" : "to"} wishlist`);
      const label = button.querySelector(".wishlist-text");
      if (label) label.textContent = active ? "Saved" : "Wishlist";
    });
    const wishlistRoot = document.getElementById("wishlist-content");
    if (wishlistRoot) wishlistRoot.innerHTML = renderWishlistContent();
    if (state.drawer === "mobile") renderMobileDrawer();
  }

  function toggleWishlist(id) {
    const product = PRODUCT_BY_ID.get(id);
    if (!product) return;
    const index = state.wishlist.indexOf(id);
    const added = index === -1;
    if (added) state.wishlist.unshift(id);
    else state.wishlist.splice(index, 1);
    saveWishlist();
    syncWishlistUI();
    showToast(added ? `Saved ${product.shortName} to your wishlist` : `Removed ${product.shortName} from your wishlist`, "heart");
  }

  function updateCartUI(focusInfo = null) {
    const totals = cartTotals();
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = String(totals.count);
      el.hidden = totals.count === 0;
    });
    document.querySelectorAll("[data-cart-button]").forEach((el) => el.setAttribute("aria-label", `Open bag, ${totals.count} ${totals.count === 1 ? "item" : "items"}`));
    renderCartDrawer();
    const pageRoot = document.getElementById("cart-page-content");
    if (pageRoot) {
      pageRoot.innerHTML = renderCartPageContent();
      const lead = document.querySelector(".page-hero .lead");
      if (lead) lead.textContent = totals.count ? `${totals.count} ${totals.count === 1 ? "piece" : "pieces"}, ready when you are. Review your edit before the checkout placeholder.` : "A few good things for the everyday, all in one place.";
    }
    if (state.drawer === "mobile") renderMobileDrawer();
    applyOverlayState();
    if (focusInfo) {
      window.requestAnimationFrame(() => {
        const scope = focusInfo.source === "page" ? document.getElementById("cart-page-content") : document.getElementById("cart-drawer");
        const target = scope?.querySelector(`[data-action="${focusInfo.action}"][data-id="${focusInfo.id}"]`);
        (target || scope?.querySelector("[data-autofocus]"))?.focus({ preventScroll: true });
      });
    }
  }

  function addToCart(id, qty = 1) {
    const product = PRODUCT_BY_ID.get(id);
    if (!product) return;
    if (product.stock !== "in") {
      showToast(`${product.shortName} is currently out of stock`, "info");
      return;
    }
    const requested = Math.max(1, Math.min(MAX_QTY, Number(qty) || 1));
    const existing = state.cart.find((item) => item.id === id);
    if (existing) existing.qty = Math.min(MAX_QTY, existing.qty + requested);
    else state.cart.push({ id, qty: requested });
    saveCart();
    updateCartUI();
    openDrawer("cart");
    showToast(`Added to bag — ${product.shortName}`, "check");
  }

  function changeCartQty(id, delta, source = "drawer") {
    const item = state.cart.find((entry) => entry.id === id);
    const product = PRODUCT_BY_ID.get(id);
    if (!item || !product) return;
    if (delta > 0 && item.qty >= MAX_QTY) {
      showToast(`Maximum ${MAX_QTY} units per piece in this prototype`, "info");
      return;
    }
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((entry) => entry.id !== id);
    saveCart();
    updateCartUI({ action: delta > 0 ? "cart-increase" : "cart-decrease", id, source });
  }

  function removeCartItem(id, source = "drawer") {
    const product = PRODUCT_BY_ID.get(id);
    state.cart = state.cart.filter((entry) => entry.id !== id);
    saveCart();
    updateCartUI({ action: "cart-remove", id, source });
    if (product) showToast(`${product.shortName} removed from bag`, "trash");
  }

  function renderAllOverlays() {
    renderCartDrawer();
    renderMobileDrawer();
    renderFilterDrawer();
    renderSearchOverlay();
    renderChatRoot();
    renderModal();
    applyOverlayState();
  }

  function setFieldError(input, message) {
    const field = input.closest(".field");
    if (!field) return !message;
    const error = field.querySelector(".field-error");
    field.classList.toggle("is-invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
    if (error) error.textContent = message || "";
    return !message;
  }

  function isAllowedFile(file) {
    if (!file) return false;
    return ALLOWED_FILE_TYPES.includes(file.type) || /\.(pdf|jpe?g|png|webp)$/i.test(file.name);
  }

  function validateField(input) {
    const kind = input.dataset.kind || "text";
    const required = input.dataset.required === "true";
    let message = "";
    if (kind === "file") {
      const file = input.files && input.files[0];
      if (required && !file) message = "Choose a file to preview this document.";
      else if (file && !isAllowedFile(file)) message = "Choose a PDF, JPG, PNG or WebP file.";
      else if (file && file.size > MAX_FILE_BYTES) message = "Choose a file smaller than 5 MB.";
    } else {
      const value = String(input.value || "").trim();
      if (required && !value) message = "This field is required.";
      else if (value && kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Enter a valid email address.";
      else if (value && kind === "phone" && !/^\d{10}$/.test(value)) message = "Enter a 10-digit phone number.";
      else if (value && kind === "name" && value.length < 2) message = "Enter at least two characters.";
      else if (value && kind === "message" && value.length < 10) message = "Please add a little more detail (at least 10 characters).";
      else if (value && kind === "date") {
        const date = new Date(`${value}T23:59:59`);
        if (Number.isNaN(date.getTime())) message = "Enter a valid date.";
        else if (date > new Date()) message = "The purchase date cannot be in the future.";
      }
    }
    return setFieldError(input, message);
  }

  function validateForm(form) {
    form.dataset.attempted = "true";
    const controls = [...form.querySelectorAll("[data-validate]")];
    const invalid = [];
    controls.forEach((control) => {
      if (!validateField(control)) invalid.push(control);
    });
    const summary = form.querySelector("#form-summary-error");
    if (invalid.length) {
      if (summary) {
        summary.hidden = false;
        summary.textContent = `Please check the highlighted ${invalid.length === 1 ? "field" : `${invalid.length} fields`}. Nothing has been sent, stored or uploaded.`;
      }
      invalid[0].scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
      window.setTimeout(() => invalid[0].focus({ preventScroll: true }), reducedMotion() ? 0 : 220);
      return false;
    }
    if (summary) {
      summary.hidden = true;
      summary.textContent = "";
    }
    return true;
  }

  function cleanFieldLabel(input) {
    const label = input.closest(".field")?.querySelector(".field-label");
    return (label?.textContent || input.name)
      .replace(/\*/g, "")
      .replace(/\(optional\)/i, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function collectFormPreviewRows(form) {
    const rows = [];
    form.querySelectorAll("input[name], select[name], textarea[name]").forEach((control) => {
      if (control.type === "file") {
        const file = control.files && control.files[0];
        if (file) rows.push({ label: cleanFieldLabel(control), value: file.name, file: true });
        return;
      }
      if (control.type === "reset" || control.type === "submit") return;
      const value = String(control.value || "").trim();
      if (value) rows.push({ label: cleanFieldLabel(control), value });
    });
    return rows;
  }

  function renderFormPreview(type, rows) {
    const previewConfig = {
      contact: {
        title: "Message preview — not sent",
        icon: "mail",
        copy: "All fields look complete, but nothing was sent or stored. This prototype does not send email. To reach GoodsCity now, use the direct contact details.",
        actionLabel: "Email GoodsCity",
        actionHref: `mailto:${CONTACT.email}`
      },
      complaint: {
        title: "Complaint preview — not submitted",
        icon: "message",
        copy: "All fields look complete, but nothing was sent, stored or uploaded and no support ticket was created. Continue with WhatsApp, phone or email for real help.",
        actionLabel: "Continue on WhatsApp",
        actionHref: CONTACT.whatsapp,
        external: true
      },
      warranty: {
        title: "Registration preview — not registered",
        icon: "shield",
        copy: "All fields look complete, but your details were not sent or stored and your product is not registered. This is a UI prototype only.",
        actionLabel: "Contact Support",
        actionHref: "/contact-us/"
      },
      extended: {
        title: "Extended warranty preview — not submitted",
        icon: "calendar",
        copy: "All fields look complete, but nothing was sent, stored or uploaded, eligibility was not assessed and no extended-warranty application was submitted.",
        actionLabel: "Contact Support",
        actionHref: "/contact-us/"
      }
    }[type] || {
      title: "Preview — not submitted",
      icon: "info",
      copy: "Nothing was sent or stored.",
      actionLabel: "Contact Support",
      actionHref: "/contact-us/"
    };
    const actionExternal = previewConfig.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `
      <div class="form-preview" role="status">
        <span class="empty-icon">${icon(previewConfig.icon)}</span>
        <h2 tabindex="-1">${escapeHTML(previewConfig.title)}</h2>
        <p>${escapeHTML(previewConfig.copy)}</p>
        <table class="form-preview-summary">
          <caption class="sr-only">Locally previewed form details — not sent</caption>
          <tbody>${rows.map((row) => `<tr><th scope="row">${escapeHTML(row.label)}</th><td>${escapeHTML(row.value).replace(/\n/g, "<br />")}${row.file ? ' <span class="pill pill-soft">filename only</span>' : ""}</td></tr>`).join("")}</tbody>
        </table>
        <div class="form-preview-actions">
          <button class="btn btn-outline" type="button" data-action="form-edit">${icon("rotate-ccw", "icon-sm")} Edit details</button>
          <a class="btn btn-primary" href="${escapeAttr(previewConfig.actionHref)}"${actionExternal}>${escapeHTML(previewConfig.actionLabel)} ${icon("arrow-up-right", "icon-sm")}</a>
        </div>
      </div>`;
  }

  function handleFormSubmit(form) {
    if (!validateForm(form)) return;
    const card = form.closest("[data-form-card]");
    if (!card) return;
    const rows = collectFormPreviewRows(form);
    const values = {};
    const files = {};
    form.querySelectorAll("input[name], select[name], textarea[name]").forEach((control) => {
      if (control.type === "file") {
        const file = control.files && control.files[0];
        if (file) files[control.name] = file.name;
      } else if (control.type === "checkbox" || control.type === "radio") {
        values[control.name] = control.checked;
      } else {
        values[control.name] = control.value;
      }
    });
    state.formSnapshot = { path: normalizePath(window.location.pathname), html: card.innerHTML, values, files };
    card.innerHTML = renderFormPreview(form.dataset.form, rows);
    const heading = card.querySelector("h2");
    card.scrollIntoView({ block: "center", behavior: reducedMotion() ? "auto" : "smooth" });
    window.setTimeout(() => heading?.focus({ preventScroll: true }), reducedMotion() ? 0 : 180);
  }

  function restoreFormSnapshot() {
    if (!state.formSnapshot || state.formSnapshot.path !== normalizePath(window.location.pathname)) return;
    const card = document.querySelector("[data-form-card]");
    if (!card) return;
    const snapshot = state.formSnapshot;
    card.innerHTML = snapshot.html;
    const form = card.querySelector("form[data-form]");
    if (form) {
      form.querySelectorAll("input[name], select[name], textarea[name]").forEach((control) => {
        if (control.type === "file") {
          if (snapshot.files && snapshot.files[control.name]) {
            const label = control.closest(".upload-field")?.querySelector(".upload-file-name");
            if (label) label.textContent = `${snapshot.files[control.name]} was selected earlier — choose it again to preview (not uploaded)`;
          }
          return;
        }
        if (!snapshot.values || !Object.prototype.hasOwnProperty.call(snapshot.values, control.name)) return;
        if (control.type === "checkbox" || control.type === "radio") control.checked = Boolean(snapshot.values[control.name]);
        else control.value = snapshot.values[control.name];
      });
    }
    state.formSnapshot = null;
    card.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
    window.setTimeout(() => card.querySelector("input, select, textarea")?.focus({ preventScroll: true }), reducedMotion() ? 0 : 160);
  }

  function updateFileName(input) {
    const field = input.closest(".upload-field");
    if (!field) return;
    const label = field.querySelector(".upload-file-name");
    const file = input.files && input.files[0];
    if (label) label.textContent = file ? `Selected locally: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB) — not uploaded` : "No file selected";
  }

  function resetFormUI(form) {
    form.dataset.attempted = "false";
    form.querySelectorAll(".field").forEach((field) => field.classList.remove("is-invalid"));
    form.querySelectorAll("[data-validate]").forEach((input) => {
      input.setAttribute("aria-invalid", "false");
      if (input.type === "file") updateFileName(input);
    });
    form.querySelectorAll(".field-error").forEach((error) => { error.textContent = ""; });
    const summary = form.querySelector("#form-summary-error");
    if (summary) summary.hidden = true;
  }

  function syncFilterControls() {
    const shop = state.shop;
    if (!shop) return;
    document.querySelectorAll('[data-action="toggle-filter-collection"]').forEach((button) => {
      const active = shop.collections.has(button.dataset.value);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll('[data-action="toggle-filter-department"]').forEach((button) => {
      const active = shop.departments.has(button.dataset.value);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll('[data-action="toggle-filter-tag"]').forEach((button) => {
      const active = shop.tags.has(button.dataset.value);
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-filter-stock]").forEach((input) => { input.checked = shop.stockOnly; });
    document.querySelectorAll("[data-filter-price]").forEach((input) => { input.value = String(shop.maxPrice); });
    document.querySelectorAll("#side-price-value, #drawer-price-value").forEach((label) => { label.textContent = formatINR(shop.maxPrice); });
  }

  function scheduleCatalogUpdate(delay = 180) {
    if (!state.shop) return;
    window.clearTimeout(state.catalogTimer);
    const shop = state.shop;
    shop.loading = true;
    const root = document.getElementById("catalog-results");
    const meta = document.getElementById("catalog-meta-area");
    if (root) root.innerHTML = renderSkeletons(Math.min(8, Math.max(4, Math.min(shop.visible, filteredCatalog().length || 4))));
    if (meta) meta.innerHTML = renderCatalogMeta(filteredCatalog().length, true);
    const pills = document.getElementById("collection-pills-wrap");
    if (pills) pills.innerHTML = renderCollectionPills();
    const wait = reducedMotion() ? 0 : delay;
    state.catalogTimer = window.setTimeout(() => {
      if (!state.shop || state.shop !== shop) return;
      shop.loading = false;
      renderCatalogResults();
    }, wait);
  }

  function resetCatalogFilters() {
    const shop = state.shop;
    if (!shop) return;
    shop.query = "";
    shop.collections.clear();
    shop.departments.clear();
    shop.tags.clear();
    shop.stockOnly = false;
    shop.maxPrice = CATALOG_MAX;
    shop.visible = 8;
    const input = document.getElementById("catalog-search-input");
    if (input) input.value = "";
    syncFilterControls();
    scheduleCatalogUpdate(140);
  }

  function removeCatalogFilter(kind, value) {
    const shop = state.shop;
    if (!shop) return;
    if (kind === "query") {
      shop.query = "";
      const input = document.getElementById("catalog-search-input");
      if (input) input.value = "";
    } else if (kind === "collection") shop.collections.delete(value);
    else if (kind === "department") shop.departments.delete(value);
    else if (kind === "tag") shop.tags.delete(value);
    else if (kind === "stock") shop.stockOnly = false;
    else if (kind === "price") shop.maxPrice = CATALOG_MAX;
    shop.visible = 8;
    syncFilterControls();
    scheduleCatalogUpdate(140);
  }

  function toggleCatalogFacet(action, value) {
    const shop = state.shop;
    if (!shop) return;
    const key = action === "toggle-filter-collection" ? "collections" : action === "toggle-filter-department" ? "departments" : "tags";
    if (shop[key].has(value)) shop[key].delete(value);
    else shop[key].add(value);
    shop.visible = 8;
    syncFilterControls();
    scheduleCatalogUpdate(160);
  }

  function setCatalogMaxPrice(value) {
    const shop = state.shop;
    if (!shop) return;
    const next = Math.max(CATALOG_MIN, Math.min(CATALOG_MAX, Number(value) || CATALOG_MAX));
    shop.maxPrice = shop.maxPrice === next && next === 2000 ? CATALOG_MAX : next;
    shop.visible = 8;
    syncFilterControls();
    scheduleCatalogUpdate(130);
  }

  function updateSearchPageResults(query, updateUrl = true) {
    state.searchPageQuery = query;
    if (updateUrl) {
      const url = new URL(window.location.href);
      const trimmed = String(query || "").trim();
      if (trimmed) url.searchParams.set("q", trimmed);
      else url.searchParams.delete("q");
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    }
    const root = document.getElementById("search-page-results");
    if (root) root.innerHTML = renderSearchPageResults(query);
  }

  function clearSearchPage() {
    window.clearTimeout(state.searchPageTimer);
    const input = document.getElementById("search-page-input");
    if (input) {
      input.value = "";
      input.focus({ preventScroll: true });
    }
    updateSearchPageResults("", true);
  }

  function submitOverlaySearch() {
    const input = document.getElementById("overlay-search-input");
    const query = String(input?.value || state.searchQuery || "").trim();
    if (!query) {
      input?.focus();
      return;
    }
    closeSearch(false);
    navigate(`/search/?q=${encodeURIComponent(query)}`);
  }

  function resolveRoute() {
    const path = normalizePath(window.location.pathname);
    if (path === "/") return { title: "GoodsCity — The Good Living Home", html: renderHomePage() };
    if (path === "/shop") return { title: "Shop All — GoodsCity", html: renderShopPage() };
    if (path.startsWith("/product-category/")) {
      const slug = path.split("/")[2];
      const collection = COLLECTION_BY_SLUG.get(slug);
      if (collection) return { title: `${collection.name} — GoodsCity`, html: renderShopPage(slug) };
      return { title: "Page Not Found — GoodsCity", html: renderNotFoundPage() };
    }
    if (path.startsWith("/product/")) {
      const slug = path.split("/")[2];
      const product = PRODUCT_BY_SLUG.get(slug);
      if (product) return { title: `${productDocumentTitle(product)} — GoodsCity`, html: renderProductDetailPage(product) };
      return { title: "Page Not Found — GoodsCity", html: renderNotFoundPage() };
    }
    if (path === "/about-us") return { title: "About Us — GoodsCity", html: renderAboutPage() };
    if (path === "/forms" || path === "/support") return { title: "Support & Care — GoodsCity", html: renderSupportHubPage() };
    if (path === "/contact-us") return { title: "Contact Us — GoodsCity", html: renderContactPage() };
    if (path === "/complaint-form") return { title: "Complaint Form — GoodsCity", html: renderComplaintPage() };
    if (path === "/warranty-registration") return { title: "Warranty Registration — GoodsCity", html: renderWarrantyPage() };
    if (path === "/extended-warranty") return { title: "Extended Warranty — GoodsCity", html: renderExtendedWarrantyPage() };
    if (path === "/policies") return { title: "Policies — GoodsCity", html: renderPolicyHubPage() };
    if (path === "/privacy-policy") return { title: "Privacy Policy — GoodsCity", html: renderPolicyDocumentPage("privacy") };
    if (path === "/terms-and-conditions") return { title: "Terms & Conditions — GoodsCity", html: renderPolicyDocumentPage("terms") };
    if (path === "/cart") return { title: "Your Bag — GoodsCity", html: renderCartPage() };
    if (path === "/wishlist") return { title: "Wishlist — GoodsCity", html: renderWishlistPage() };
    if (path === "/search") return { title: "Search — GoodsCity", html: renderSearchPage() };
    return { title: "Page Not Found — GoodsCity", html: renderNotFoundPage() };
  }

  function appShell(mainHTML) {
    return `
      <div class="app-shell">
        ${announcementHTML()}
        ${headerHTML()}
        <main id="main" class="main-content" tabindex="-1">${mainHTML}</main>
        ${footerHTML()}
        ${floatingHTML()}
        <div class="overlay" id="overlay" data-action="close-drawers" aria-hidden="true"></div>
        <aside class="drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title" aria-hidden="true"></aside>
        <aside class="drawer drawer-left" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu" aria-hidden="true"></aside>
        <aside class="drawer" id="filter-drawer" role="dialog" aria-modal="true" aria-labelledby="filter-drawer-title" aria-hidden="true"></aside>
        <div class="search-overlay" id="search-overlay" aria-hidden="true"></div>
        <div id="modal-root"></div>
        <div id="chat-root"></div>
        <div class="toast-region" id="toast-region" role="status" aria-live="polite" aria-atomic="true"></div>
      </div>`;
  }

  function updateHeaderScroll() {
    document.getElementById("site-header")?.classList.toggle("scrolled", window.scrollY > 12);
  }

  function scrollToHash(hash) {
    if (!hash || hash === "#") return;
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch (_) {
      /* Keep the raw id. */
    }
    const target = document.getElementById(id);
    if (target) {
      window.setTimeout(() => target.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" }), 80);
    }
  }

  function renderApp(options = {}) {
    const app = document.getElementById("app");
    if (!app) return;
    const route = resolveRoute();
    document.title = route.title;
    app.innerHTML = appShell(route.html);
    renderAllOverlays();
    updateHeaderScroll();
    const path = normalizePath(window.location.pathname);
    if (path === "/shop" || path.startsWith("/product-category/")) {
      scheduleCatalogUpdate(reducedMotion() ? 0 : 240);
    }
    if (window.location.hash) scrollToHash(window.location.hash);
    if (!options.skipFocus) {
      window.requestAnimationFrame(() => document.getElementById("main")?.focus({ preventScroll: true }));
    }
  }

  function resetTransientState() {
    window.clearTimeout(state.catalogTimer);
    window.clearTimeout(state.searchPageTimer);
    state.drawer = null;
    state.searchOpen = false;
    state.searchQuery = "";
    state.modal = null;
    state.lightboxIndex = null;
    state.chatOpen = false;
    state.formSnapshot = null;
    state.lastFocus = null;
    document.body.classList.remove("no-scroll");
  }

  function navigate(target, options = {}) {
    const url = new URL(target, window.location.origin);
    if (url.origin !== window.location.origin) {
      window.location.href = url.href;
      return;
    }
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next === current) return;
    if (options.replace) window.history.replaceState({}, "", next);
    else window.history.pushState({}, "", next);
    resetTransientState();
    renderApp();
    if (url.hash) scrollToHash(url.hash);
    else window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }

  function updateHeaderWishlistLabels() {
    syncWishlistUI();
  }

  function handleDocumentClick(event) {
    if (event.defaultPrevented) return;
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.matches("[data-modal-shell]")) {
      closeModal();
      return;
    }
    if (target.id === "search-overlay") {
      closeSearch();
      return;
    }

    const anchor = target.closest("a[href]");
    if (anchor) {
      const rawHref = anchor.getAttribute("href") || "";
      const opensNewContext = (anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download");
      if (!opensNewContext && !anchor.hasAttribute("data-action")) {
        const url = new URL(anchor.href, window.location.href);
        if (url.origin === window.location.origin && (rawHref.startsWith("/") || rawHref.startsWith("#"))) {
          const samePage = url.pathname === window.location.pathname && url.search === window.location.search;
          if (samePage && url.hash) return;
          if (samePage && !url.hash && rawHref !== "/") {
            event.preventDefault();
            navigate(`${url.pathname}${url.search}`);
            return;
          }
          event.preventDefault();
          navigate(`${url.pathname}${url.search}${url.hash}`);
          return;
        }
      }
    }

    const actionEl = target.closest("[data-action]");
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    if (action === "open-cart") {
      openDrawer("cart");
    } else if (action === "close-drawers") {
      closeDrawers();
    } else if (action === "open-mobile") {
      openDrawer("mobile");
    } else if (action === "open-filters") {
      ensureShopState();
      openDrawer("filters");
    } else if (action === "open-search") {
      openSearch();
    } else if (action === "close-search") {
      closeSearch();
    } else if (action === "toggle-chat") {
      toggleChat();
    } else if (action === "toggle-wishlist") {
      toggleWishlist(actionEl.dataset.id);
    } else if (action === "add-to-cart") {
      const qty = actionEl.dataset.qtySource === "pdp" && state.pdp ? state.pdp.qty : Number(actionEl.dataset.qty) || 1;
      addToCart(actionEl.dataset.id, qty);
    } else if (action === "quick-view") {
      if (!PRODUCT_BY_ID.has(actionEl.dataset.id)) return;
      rememberFocus();
      state.modal = { type: "quick-view", id: actionEl.dataset.id };
      state.lightboxIndex = null;
      state.chatOpen = false;
      if (state.drawer === "mobile") state.lastFocus = document.querySelector(".mobile-menu-btn");
      renderModal();
      applyOverlayState();
      focusFirst(document.getElementById("modal-root"));
    } else if (action === "close-modal") {
      closeModal();
    } else if (action === "open-checkout") {
      rememberFocus();
      state.modal = { type: "checkout" };
      state.lightboxIndex = null;
      renderModal();
      applyOverlayState();
      focusFirst(document.getElementById("modal-root"));
    } else if (action === "open-lightbox") {
      openLightbox();
    } else if (action === "close-lightbox") {
      closeModal();
    } else if (action === "lightbox-prev") {
      stepLightbox(-1);
    } else if (action === "lightbox-next") {
      stepLightbox(1);
    } else if (action === "gallery-prev") {
      updatePdpGallery((state.pdp?.imageIndex || 0) - 1);
    } else if (action === "gallery-next") {
      updatePdpGallery((state.pdp?.imageIndex || 0) + 1);
    } else if (action === "gallery-select") {
      updatePdpGallery(Number(actionEl.dataset.index));
    } else if (action === "pdp-qty-minus") {
      updatePdpQty(-1);
    } else if (action === "pdp-qty-plus") {
      updatePdpQty(1);
    } else if (action === "pdp-tab") {
      setPdpTab(actionEl.dataset.tab);
    } else if (action === "spotlight-tab") {
      state.homeSpotlight = Number(actionEl.dataset.index) || 0;
      const root = document.getElementById("home-spotlight");
      if (root) {
        root.innerHTML = renderHomeSpotlight();
        window.requestAnimationFrame(() => root.querySelector(".spotlight-tab.is-active")?.focus({ preventScroll: true }));
      }
    } else if (action === "search-suggestion") {
      const value = actionEl.dataset.value || "";
      const input = document.getElementById("overlay-search-input");
      if (input) {
        input.value = value;
        input.focus({ preventScroll: true });
      }
      setActiveSearchQuery(value);
    } else if (action === "submit-overlay-search") {
      submitOverlaySearch();
    } else if (action === "clear-search-page") {
      clearSearchPage();
    } else if (action === "toggle-filter-collection" || action === "toggle-filter-department" || action === "toggle-filter-tag") {
      toggleCatalogFacet(action, actionEl.dataset.value);
    } else if (action === "set-max-price") {
      setCatalogMaxPrice(actionEl.dataset.value);
    } else if (action === "remove-filter") {
      removeCatalogFilter(actionEl.dataset.kind, actionEl.dataset.value);
    } else if (action === "reset-filters") {
      resetCatalogFilters();
    } else if (action === "load-more") {
      if (!state.shop) return;
      const root = document.getElementById("catalog-results");
      const previousCount = root ? root.querySelectorAll(".product-card").length : 0;
      state.shop.visible += 8;
      renderCatalogResults();
      window.requestAnimationFrame(() => {
        const cards = document.querySelectorAll("#catalog-results .product-card");
        const nextCard = cards[previousCount];
        (nextCard?.querySelector(".product-title a") || document.querySelector('[data-action="load-more"]'))?.focus({ preventScroll: true });
      });
    } else if (action === "view-toggle") {
      if (!state.shop) return;
      state.shop.view = actionEl.dataset.view === "list" ? "list" : "grid";
      renderCatalogResults();
    } else if (action === "cart-increase") {
      changeCartQty(actionEl.dataset.id, 1, actionEl.dataset.source || "drawer");
    } else if (action === "cart-decrease") {
      changeCartQty(actionEl.dataset.id, -1, actionEl.dataset.source || "drawer");
    } else if (action === "cart-remove") {
      removeCartItem(actionEl.dataset.id, actionEl.dataset.source || "drawer");
    } else if (action === "form-edit") {
      restoreFormSnapshot();
    } else if (action === "scroll-top") {
      window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    }
  }

  function handleDocumentSubmit(event) {
    const form = event.target instanceof HTMLFormElement ? event.target : null;
    if (!form) return;
    if (form.id === "hero-search-form") {
      event.preventDefault();
      const query = String(document.getElementById("hero-search-input")?.value || "").trim();
      navigate(query ? `/search/?q=${encodeURIComponent(query)}` : "/shop/");
      return;
    }
    if (form.id === "overlay-search-form") {
      event.preventDefault();
      submitOverlaySearch();
      return;
    }
    if (form.id === "search-page-form") {
      event.preventDefault();
      window.clearTimeout(state.searchPageTimer);
      const input = document.getElementById("search-page-input");
      updateSearchPageResults(input?.value || "", true);
      return;
    }
    if (form.matches("form[data-form]")) {
      event.preventDefault();
      handleFormSubmit(form);
    }
  }

  function handleDocumentInput(event) {
    const input = event.target;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement || input instanceof HTMLSelectElement)) return;
    if (input.id === "catalog-search-input") {
      if (!state.shop) return;
      state.shop.query = input.value;
      state.shop.visible = 8;
      scheduleCatalogUpdate(190);
      return;
    }
    if (input.matches("[data-filter-price]")) {
      if (!state.shop) return;
      state.shop.maxPrice = Number(input.value);
      state.shop.visible = 8;
      syncFilterControls();
      scheduleCatalogUpdate(140);
      return;
    }
    if (input.id === "overlay-search-input") {
      setActiveSearchQuery(input.value);
      return;
    }
    if (input.id === "search-page-input") {
      window.clearTimeout(state.searchPageTimer);
      const value = input.value;
      state.searchPageTimer = window.setTimeout(() => updateSearchPageResults(value, true), reducedMotion() ? 0 : 160);
      return;
    }
    if (input.dataset.validate) {
      if (input.dataset.kind === "phone") input.value = input.value.replace(/\D/g, "").slice(0, 10);
      const form = input.form;
      const field = input.closest(".field");
      if (form?.dataset.attempted === "true" || field?.classList.contains("is-invalid")) validateField(input);
    }
  }

  function handleDocumentChange(event) {
    const input = event.target;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLSelectElement)) return;
    if (input.id === "catalog-sort" && state.shop) {
      state.shop.sort = input.value;
      state.shop.visible = 8;
      scheduleCatalogUpdate(170);
      return;
    }
    if (input.matches("[data-filter-stock]") && state.shop) {
      state.shop.stockOnly = input.checked;
      state.shop.visible = 8;
      syncFilterControls();
      scheduleCatalogUpdate(140);
      return;
    }
    if (input.type === "file" && input.dataset.validate) {
      updateFileName(input);
      const form = input.form;
      const field = input.closest(".field");
      if (form?.dataset.attempted === "true" || field?.classList.contains("is-invalid")) validateField(input);
    }
  }

  function handleDrop(event) {
    const zone = event.target instanceof Element ? event.target.closest(".upload-dropzone") : null;
    if (!zone) return;
    event.preventDefault();
    zone.classList.remove("is-dragover");
    const input = zone.querySelector('input[type="file"]');
    if (!input || !event.dataTransfer?.files?.length) return;
    try {
      input.files = event.dataTransfer.files;
    } catch (_) {
      return;
    }
    updateFileName(input);
    if (input.form?.dataset.attempted === "true" || input.closest(".field")?.classList.contains("is-invalid")) validateField(input);
  }

  function topOverlayRoot() {
    if (state.lightboxIndex !== null) return document.querySelector(".lightbox");
    if (state.modal) return document.querySelector(".modal-card");
    if (state.searchOpen) return document.querySelector(".search-panel");
    if (state.drawer) return document.getElementById({ cart: "cart-drawer", mobile: "mobile-drawer", filters: "filter-drawer" }[state.drawer]);
    if (state.chatOpen) return document.querySelector(".chat-panel");
    return null;
  }

  function trapFocus(event) {
    if (event.key !== "Tab") return;
    const root = topOverlayRoot();
    if (!root) return;
    const focusable = [...root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleDocumentKeydown(event) {
    if (event.key === "Escape") {
      if (state.lightboxIndex !== null) {
        event.preventDefault();
        closeModal();
      } else if (state.modal) {
        event.preventDefault();
        closeModal();
      } else if (state.searchOpen) {
        event.preventDefault();
        closeSearch();
      } else if (state.drawer) {
        event.preventDefault();
        closeDrawers();
      } else if (state.chatOpen) {
        event.preventDefault();
        toggleChat();
      }
      return;
    }

    if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey)) {
      const target = event.target;
      const isTyping = target instanceof HTMLElement && (target.matches("input, textarea, select") || target.isContentEditable);
      if (!isTyping && !state.modal && !state.drawer && state.lightboxIndex === null) {
        event.preventDefault();
        openSearch();
        return;
      }
    }

    if (state.lightboxIndex !== null && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      stepLightbox(event.key === "ArrowLeft" ? -1 : 1);
      return;
    }

    const tabButton = event.target instanceof Element ? event.target.closest(".product-tab-btn") : null;
    if (tabButton && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const buttons = [...document.querySelectorAll(".product-tab-btn")];
      const current = buttons.indexOf(tabButton);
      const direction = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
      const next = buttons[(current + direction + buttons.length) % buttons.length];
      setPdpTab(next.dataset.tab);
      next.focus({ preventScroll: true });
      return;
    }

    trapFocus(event);
  }

  function handlePopState() {
    resetTransientState();
    renderApp();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }

  function init() {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    document.addEventListener("click", handleDocumentClick);
    document.addEventListener("submit", handleDocumentSubmit);
    document.addEventListener("input", handleDocumentInput);
    document.addEventListener("change", handleDocumentChange);
    document.addEventListener("keydown", handleDocumentKeydown);
    document.addEventListener("reset", (event) => {
      const form = event.target instanceof HTMLFormElement ? event.target.closest("form[data-form]") : null;
      if (form) window.setTimeout(() => resetFormUI(form), 0);
    });
    document.addEventListener("dragover", (event) => {
      const zone = event.target instanceof Element ? event.target.closest(".upload-dropzone") : null;
      if (!zone) return;
      event.preventDefault();
      zone.classList.add("is-dragover");
    });
    document.addEventListener("dragleave", (event) => {
      const zone = event.target instanceof Element ? event.target.closest(".upload-dropzone") : null;
      if (zone) zone.classList.remove("is-dragover");
    });
    document.addEventListener("drop", handleDrop);
    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    window.addEventListener("popstate", handlePopState);

    let galleryTouchX = null;
    document.addEventListener("touchstart", (event) => {
      const main = event.target instanceof Element ? event.target.closest("#gallery-main") : null;
      if (main && event.touches.length === 1) galleryTouchX = event.touches[0].clientX;
    }, { passive: true });
    document.addEventListener("touchend", (event) => {
      if (galleryTouchX === null) return;
      const touch = event.changedTouches[0];
      const delta = touch ? touch.clientX - galleryTouchX : 0;
      galleryTouchX = null;
      if (Math.abs(delta) > 42) updatePdpGallery((state.pdp?.imageIndex || 0) + (delta < 0 ? 1 : -1));
    }, { passive: true });

    renderApp({ skipFocus: true });
  }

  init();
})();
