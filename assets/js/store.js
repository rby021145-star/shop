(function () {
  const STORAGE_KEYS = {
    PRODUCTS: 'rabea_products_v1',
    CART: 'rabea_cart_v1',
    WISHLIST: 'rabea_wishlist_v1',
    ORDERS: 'rabea_orders_v1',
    THEME: 'rabea_theme_v1',
  };

  const IMAGE_LIBRARY = [
    { label: 'قميص مريمي', value: 'assets/images/product_sage_shirt.jpg' },
    { label: 'قميص رملي', value: 'assets/images/product_sand_shirt.jpg' },
    { label: 'تفاصيل كتان لؤلؤي', value: 'assets/images/product_sage_shirt_detail.jpg' },
    { label: 'جاكيت بيج', value: 'assets/images/product_beige_jacket.jpg' },
    { label: 'بنطال لؤلؤي', value: 'assets/images/product_pearl_trousers.jpg' },
    { label: 'إطلالة الربيع الكاملة', value: 'assets/images/hero_lookbook.jpg' },
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: 'shirt-classic',
      name: 'قميص الربيع الكلاسيكي',
      category: 'كتان طبيعي',
      categorySlug: 'linen',
      price: 1450,
      stock: 14,
      visible: true,
      badge: 'الأكثر طلباً',
      img: 'assets/images/product_sage_shirt.jpg',
      description:
        'قميص منسوج من الكتان الطبيعي الخالص ليمنحك تهوية مثالية وملمساً ناعماً طوال اليوم. يتميز بقصّة مريحة منسدلة، ياقة كلاسيكية متزنة، وأزرار صدفية طبيعية تضفي لمسة هادئة تناسب إطلالاتك اليومية والرسمية.',
      specs: {
        fabric: '100% كتان أوروبي طبيعي مغسول',
        fit: 'مريحة ومنسدلة (Relaxed Fit)',
        care: 'غسيل بارد لطيف • كيّ بالبخار',
      },
      colors: [
        { name: 'أخضر مريمي', swatchHex: '#4A6B5D', img: 'assets/images/product_sage_shirt.jpg' },
        { name: 'رملي دافئ', swatchHex: '#D7CBB8', img: 'assets/images/product_sand_shirt.jpg' },
        { name: 'أبيض لؤلؤي', swatchHex: '#F7F5F0', img: 'assets/images/product_sage_shirt_detail.jpg' },
      ],
      gallery: [
        { src: 'assets/images/product_sage_shirt.jpg', alt: 'قميص الربيع الكلاسيكي — أخضر مريمي' },
        { src: 'assets/images/product_sage_shirt_detail.jpg', alt: 'تفاصيل نسيج الكتان والأزرار الصدفية' },
        { src: 'assets/images/product_sand_shirt.jpg', alt: 'قميص الربيع الكلاسيكي — رملي دافئ' },
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'jacket-breeze',
      name: 'جاكيت نسمة الربيع',
      category: 'معاطف خفيفة',
      categorySlug: 'outerwear',
      price: 2100,
      stock: 4,
      visible: true,
      badge: 'كمية محدودة',
      img: 'assets/images/product_beige_jacket.jpg',
      description:
        'جاكيت خفيف بقصّة عملية متقنة من مزيج القطن والكتان المسامي، مزود بجيوب أمامية مريحة وأزرار طبيعية، مثالي للطبقات الربيعية الانتقالية في الصباح والمساء.',
      specs: {
        fabric: '65% قطن عضوي • 35% كتان طبيعي',
        fit: 'قصة مستقيمة مريحة (Structured Relaxed)',
        care: 'تنظيف جاف لطيف أو غسيل يدوي بارد',
      },
      colors: [
        { name: 'بيج دافئ', swatchHex: '#D8CFC2', img: 'assets/images/product_beige_jacket.jpg' },
        { name: 'رملي ناعم', swatchHex: '#C7B8A1', img: 'assets/images/product_sand_shirt.jpg' },
      ],
      gallery: [
        { src: 'assets/images/product_beige_jacket.jpg', alt: 'جاكيت نسمة الربيع — بيج دافئ' },
        { src: 'assets/images/hero_lookbook.jpg', alt: 'تنسيق الجاكيت مع إطلالة الربيع' },
        { src: 'assets/images/product_sage_shirt_detail.jpg', alt: 'تفاصيل النسيج والأزرار' },
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 'trousers-wide',
      name: 'بنطال انسيابي عالي الخصر',
      category: 'كتان طبيعي',
      categorySlug: 'linen',
      price: 1650,
      stock: 11,
      visible: true,
      badge: 'متوفر',
      img: 'assets/images/product_pearl_trousers.jpg',
      description:
        'بنطال واسع الساقين بخصر عالٍ وثنيات أمامية تمنح حركة انسيابية راقية وخفة فائقة في الأيام الدافئة، مع حزام مبطن وجيوب جانبية مخفية.',
      specs: {
        fabric: '100% كتان مغسول عالي الكثافة',
        fit: 'ساق واسعة عالية الخصر (Wide-Leg High Rise)',
        care: 'غسيل بارد • تجفيف في الظل',
      },
      colors: [
        { name: 'أبيض لؤلؤي', swatchHex: '#F5F3EE', img: 'assets/images/product_pearl_trousers.jpg' },
        { name: 'رملي دافئ', swatchHex: '#D7CBB8', img: 'assets/images/product_sand_shirt.jpg' },
      ],
      gallery: [
        { src: 'assets/images/product_pearl_trousers.jpg', alt: 'بنطال انسيابي عالي الخصر — أبيض لؤلؤي' },
        { src: 'assets/images/hero_lookbook.jpg', alt: 'تنسيق البنطال ضمن إطلالة الربيع' },
        { src: 'assets/images/product_sage_shirt_detail.jpg', alt: 'تفاصيل نسيج الكتان الطبيعي' },
      ],
      sizes: ['S', 'M', 'L', 'XL'],
    },
  ];

  const DEFAULT_ORDERS = [
    {
      id: 'RB-2026-4819',
      createdAt: '2026-12-13T17:24:00+02:00',
      estimatedWindow: '16 – 18 ديسمبر',
      status: 'preparing',
      customerName: 'سلمى محمود',
      phone: '01012345678',
      email: 'salma@example.com',
      city: 'القاهرة',
      address: '14 شارع البرازيل، الزمالك',
      shippingMethod: 'standard',
      shippingCost: 0,
      paymentMethod: 'card',
      paymentLabel: 'بطاقة بنكية •••• 1842',
      promoCode: '',
      discount: 0,
      subtotal: 3100,
      total: 3100,
      items: [
        {
          id: 'shirt-classic',
          name: 'قميص الربيع الكلاسيكي',
          color: 'أخضر مريمي',
          size: 'M',
          qty: 1,
          price: 1450,
          img: 'assets/images/product_sage_shirt.jpg',
        },
        {
          id: 'trousers-wide',
          name: 'بنطال انسيابي عالي الخصر',
          color: 'أبيض لؤلؤي',
          size: 'M',
          qty: 1,
          price: 1650,
          img: 'assets/images/product_pearl_trousers.jpg',
        },
      ],
    },
  ];

  const ORDER_STATUS_META = {
    confirmed: { label: 'تم تأكيد الطلب', step: 1, badgeClass: 'bg-light-surface-container text-light-primary dark:bg-dark-surface-container dark:text-dark-primary' },
    preparing: { label: 'قيد التجهيز والتغليف', step: 2, badgeClass: 'bg-light-secondary-container text-light-on-secondary-container dark:bg-dark-secondary-container dark:text-dark-on-secondary-container' },
    shipped: { label: 'في الطريق للتوصيل', step: 3, badgeClass: 'bg-light-primary/15 text-light-primary dark:bg-dark-primary/20 dark:text-dark-primary' },
    delivered: { label: 'تم التسليم', step: 4, badgeClass: 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary' },
  };

  function safeParse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function categoryToSlug(category) {
    return category === 'معاطف خفيفة' ? 'outerwear' : 'linen';
  }

  function getProducts() {
    const stored = safeParse(localStorage.getItem(STORAGE_KEYS.PRODUCTS), null);
    if (!Array.isArray(stored) || stored.length === 0) {
      const seed = clone(DEFAULT_PRODUCTS);
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(seed));
      return seed;
    }
    return stored;
  }

  function saveProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    window.dispatchEvent(new CustomEvent('rabea:products-updated'));
  }

  function getProductById(id) {
    return getProducts().find((p) => p.id === id) || null;
  }

  function resetAllData() {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(clone(DEFAULT_PRODUCTS)));
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(clone(DEFAULT_ORDERS)));
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify([]));
    window.dispatchEvent(new CustomEvent('rabea:products-updated'));
    window.dispatchEvent(new CustomEvent('rabea:cart-updated'));
    window.dispatchEvent(new CustomEvent('rabea:wishlist-updated'));
  }

  function getCart() {
    const cart = safeParse(localStorage.getItem(STORAGE_KEYS.CART), []);
    return Array.isArray(cart) ? cart : [];
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('rabea:cart-updated'));
  }

  function addToCart({ id, color, size, qty = 1, img }) {
    const product = getProductById(id);
    if (!product || product.stock <= 0) {
      return { ok: false, reason: 'out_of_stock' };
    }
    const chosenColor = color || (product.colors && product.colors[0] ? product.colors[0].name : 'افتراضي');
    const chosenSize = size || (product.sizes && product.sizes[1]) || 'M';
    const chosenImg =
      img ||
      (product.colors && product.colors.find((c) => c.name === chosenColor)?.img) ||
      product.img;

    const cart = getCart();
    const key = `${product.id}__${chosenColor}__${chosenSize}`;
    const existing = cart.find((item) => item.key === key);
    const currentProductQty = cart
      .filter((item) => item.id === product.id)
      .reduce((sum, item) => sum + item.qty, 0);

    const addable = Math.min(qty, Math.max(0, product.stock - currentProductQty));
    if (addable <= 0) {
      return { ok: false, reason: 'max_stock', stock: product.stock };
    }

    if (existing) {
      existing.qty += addable;
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        color: chosenColor,
        size: chosenSize,
        img: chosenImg,
        qty: addable,
      });
    }

    saveCart(cart);
    return { ok: true, added: addable, partial: addable < qty };
  }

  function updateCartQty(key, delta) {
    const cart = getCart();
    const idx = cart.findIndex((item) => item.key === key);
    if (idx === -1) return { ok: false };

    const item = cart[idx];
    const product = getProductById(item.id);
    const maxStock = product ? product.stock : 99;

    if (delta > 0) {
      const totalForProduct = cart
        .filter((c) => c.id === item.id)
        .reduce((sum, c) => sum + c.qty, 0);
      if (totalForProduct >= maxStock) {
        return { ok: false, reason: 'max_stock', stock: maxStock };
      }
    }

    item.qty += delta;
    if (item.qty <= 0) {
      cart.splice(idx, 1);
    }
    saveCart(cart);
    return { ok: true };
  }

  function removeFromCart(key) {
    const cart = getCart().filter((item) => item.key !== key);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartSummary() {
    const cart = getCart();
    const products = getProducts();
    let count = 0;
    let subtotal = 0;
    const enriched = cart.map((item) => {
      const liveProduct = products.find((p) => p.id === item.id);
      const unitPrice = liveProduct ? liveProduct.price : item.price;
      count += item.qty;
      subtotal += unitPrice * item.qty;
      return { ...item, price: unitPrice };
    });
    return { items: enriched, count, subtotal };
  }

  function getWishlist() {
    const list = safeParse(localStorage.getItem(STORAGE_KEYS.WISHLIST), []);
    return Array.isArray(list) ? list : [];
  }

  function isWishlisted(id) {
    return getWishlist().includes(id);
  }

  function toggleWishlist(id) {
    const list = getWishlist();
    const idx = list.indexOf(id);
    let added = false;
    if (idx === -1) {
      list.push(id);
      added = true;
    } else {
      list.splice(idx, 1);
    }
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent('rabea:wishlist-updated'));
    return added;
  }

  function getOrders() {
    const stored = safeParse(localStorage.getItem(STORAGE_KEYS.ORDERS), null);
    if (!Array.isArray(stored) || stored.length === 0) {
      const seed = clone(DEFAULT_ORDERS);
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(seed));
      return seed;
    }
    return stored;
  }

  function getOrderById(id) {
    const orders = getOrders();
    if (!id) return orders[0] || null;
    return orders.find((o) => o.id === id) || orders[0] || null;
  }

  function createOrder(payload) {
    const orders = getOrders();
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const id = `RB-2026-${randomDigits}`;
    const now = new Date();
    const deliveryStart = new Date(now);
    deliveryStart.setDate(now.getDate() + (payload.shippingMethod === 'express' ? 1 : 2));
    const deliveryEnd = new Date(now);
    deliveryEnd.setDate(now.getDate() + (payload.shippingMethod === 'express' ? 1 : 4));

    const fmtDay = (d) => d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
    const estimatedWindow =
      payload.shippingMethod === 'express'
        ? `غداً (${fmtDay(deliveryStart)})`
        : `${deliveryStart.getDate()} – ${fmtDay(deliveryEnd)}`;

    const order = {
      id,
      createdAt: now.toISOString(),
      estimatedWindow,
      status: 'confirmed',
      ...payload,
    };

    // Deduct stock from products
    const products = getProducts();
    payload.items.forEach((item) => {
      const prod = products.find((p) => p.id === item.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.qty);
      }
    });
    saveProducts(products);

    orders.unshift(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    clearCart();
    return order;
  }

  function updateOrderStatus(orderId, newStatus) {
    const orders = getOrders();
    const order = orders.find((o) => o.id === orderId);
    if (order && ORDER_STATUS_META[newStatus]) {
      order.status = newStatus;
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      return true;
    }
    return false;
  }

  function getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
  }

  function setTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    localStorage.setItem(STORAGE_KEYS.THEME, normalized);
    document.documentElement.classList.toggle('dark', normalized === 'dark');
    window.dispatchEvent(new CustomEvent('rabea:theme-updated', { detail: normalized }));
    return normalized;
  }

  function toggleTheme() {
    return setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  function formatPrice(value) {
    return Number(value || 0).toLocaleString('en-US') + ' ج.م';
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatArabicDateTime(isoString) {
    try {
      const d = new Date(isoString);
      const datePart = d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' });
      const timePart = d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
      return `${datePart} • ${timePart}`;
    } catch {
      return 'اليوم';
    }
  }

  function showToast(message, variant = 'success', action = null) {
    let container = document.getElementById('rabea-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'rabea-toast-container';
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2.5rem)] pointer-events-none no-print';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const isError = variant === 'error';
    const icon = isError ? 'error' : variant === 'info' ? 'info' : 'check_circle';
    toast.className = `pointer-events-auto flex items-center justify-between gap-3 rounded-md border px-4 py-3 shadow-lg transition-all duration-state-change ease-state-change ${
      isError
        ? 'bg-light-error text-light-on-error border-light-error dark:bg-dark-error dark:text-dark-on-error'
        : 'bg-light-on-surface text-light-surface-container-lowest border-light-outline-variant dark:bg-dark-surface-container-high dark:text-dark-on-surface dark:border-dark-outline-variant'
    }`;

    toast.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">${icon}</span>
        <span class="font-body text-body-md truncate">${escapeHtml(message)}</span>
      </div>
      ${
        action
          ? `<button type="button" class="toast-action shrink-0 font-label text-label-sm underline underline-offset-4 hover:opacity-80">${escapeHtml(action.label)}</button>`
          : ''
      }
    `;

    if (action && typeof action.onClick === 'function') {
      toast.querySelector('.toast-action')?.addEventListener('click', () => {
        action.onClick();
        toast.remove();
      });
    }

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  function initThemeAndShell() {
    setTheme(getTheme());

    const themeBtn = document.getElementById('theme-toggle-btn');
    const updateThemeIcon = () => {
      if (!themeBtn) return;
      const isDark = getTheme() === 'dark';
      const iconEl = themeBtn.querySelector('.material-symbols-outlined');
      if (iconEl) iconEl.textContent = isDark ? 'light_mode' : 'dark_mode';
      themeBtn.setAttribute('aria-label', isDark ? 'التبديل للوضع الفاتح' : 'التبديل للوضع الداكن');
      themeBtn.setAttribute('title', isDark ? 'الوضع الفاتح' : 'الوضع الداكن');
    };
    updateThemeIcon();

    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        toggleTheme();
        updateThemeIcon();
      });
    }

    // Mobile drawer menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
    const closeMobileNavBtn = document.getElementById('close-mobile-nav-btn');
    if (mobileMenuBtn && mobileNavDrawer) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileNavDrawer.hidden = false;
      });
      closeMobileNavBtn?.addEventListener('click', () => {
        mobileNavDrawer.hidden = true;
      });
      mobileNavDrawer.addEventListener('click', (e) => {
        if (e.target === mobileNavDrawer || e.target.closest('a')) {
          mobileNavDrawer.hidden = true;
        }
      });
    }

    // Escape key closes open dialogs/drawers
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      ['cart-backdrop', 'size-guide-modal', 'product-modal', 'delete-modal', 'mobile-nav-drawer'].forEach((id) => {
        const el = document.getElementById(id);
        if (el && !el.hidden) el.hidden = true;
      });
    });
  }

  function initCartDrawer() {
    const cartCountEl = document.getElementById('cart-count');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartEmptyEl = document.getElementById('cart-empty');
    const cartListEl = document.getElementById('cart-list');
    const cartFooterEl = document.getElementById('cart-footer');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const freeShippingBar = document.getElementById('cart-shipping-note');

    function render() {
      const { items, count, subtotal } = getCartSummary();
      if (cartCountEl) cartCountEl.textContent = String(count);

      if (!cartListEl) return;
      cartListEl.innerHTML = '';

      items.forEach((item) => {
        const row = document.createElement('div');
        row.className =
          'flex items-center gap-3 p-3 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container';
        row.innerHTML = `
          <a href="product.html?id=${encodeURIComponent(item.id)}" class="shrink-0">
            <img src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="w-16 h-16 rounded-sm object-cover border border-light-outline-variant dark:border-dark-outline-variant" />
          </a>
          <div class="flex-1 min-w-0">
            <a href="product.html?id=${encodeURIComponent(item.id)}" class="block font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate hover:text-light-primary dark:hover:text-dark-primary">${escapeHtml(item.name)}</a>
            <p class="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${escapeHtml(item.color)} • مقاس ${escapeHtml(item.size)}</p>
            <p class="font-body text-body-md text-light-secondary dark:text-dark-secondary tabular-nums">${formatPrice(item.price)}</p>
          </div>
          <div class="flex flex-col items-end gap-2">
            <button type="button" data-cart-remove="${escapeHtml(item.key)}" aria-label="حذف ${escapeHtml(item.name)}" class="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error transition-colors">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">delete</span>
            </button>
            <div class="flex items-center gap-1.5">
              <button type="button" data-cart-dec="${escapeHtml(item.key)}" aria-label="إنقاص الكمية" class="w-7 h-7 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-surface-container">-</button>
              <span class="font-label text-label-lg tabular-nums w-5 text-center">${item.qty}</span>
              <button type="button" data-cart-inc="${escapeHtml(item.key)}" aria-label="زيادة الكمية" class="w-7 h-7 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-surface-container">+</button>
            </div>
          </div>
        `;
        cartListEl.appendChild(row);
      });

      if (cartTotalEl) cartTotalEl.textContent = formatPrice(subtotal);
      if (freeShippingBar) {
        const freeThreshold = 2000;
        const remaining = freeThreshold - subtotal;
        freeShippingBar.textContent =
          remaining <= 0
            ? 'تهانينا! طلبك مؤهل للتوصيل السريع المجاني داخل القاهرة.'
            : `أضف ${formatPrice(remaining)} للحصول على توصيل سريع مجاني (الشحن القياسي مجاني دائماً).`;
      }

      const isEmpty = count === 0;
      if (cartEmptyEl) cartEmptyEl.hidden = !isEmpty;
      if (cartListEl) cartListEl.hidden = isEmpty;
      if (cartFooterEl) cartFooterEl.hidden = isEmpty;
    }

    cartListEl?.addEventListener('click', (e) => {
      const incBtn = e.target.closest('[data-cart-inc]');
      if (incBtn) {
        const res = updateCartQty(incBtn.dataset.cartInc, 1);
        if (!res.ok && res.reason === 'max_stock') {
          showToast(`الحد الأقصى المتاح بالمخزون هو ${res.stock} قطع`, 'error');
        }
        return;
      }
      const decBtn = e.target.closest('[data-cart-dec]');
      if (decBtn) {
        updateCartQty(decBtn.dataset.cartDec, -1);
        return;
      }
      const remBtn = e.target.closest('[data-cart-remove]');
      if (remBtn) {
        removeFromCart(remBtn.dataset.cartRemove);
        showToast('تمت إزالة القطعة من السلة', 'info');
      }
    });

    openCartBtn?.addEventListener('click', () => {
      if (cartBackdrop) cartBackdrop.hidden = false;
    });
    closeCartBtn?.addEventListener('click', () => {
      if (cartBackdrop) cartBackdrop.hidden = true;
    });
    cartBackdrop?.addEventListener('click', (e) => {
      if (e.target === cartBackdrop) cartBackdrop.hidden = true;
    });
    checkoutBtn?.addEventListener('click', () => {
      if (getCartSummary().count === 0) {
        showToast('سلة التسوق فارغة حالياً', 'error');
        return;
      }
      window.location.href = 'checkout.html';
    });

    window.addEventListener('rabea:cart-updated', render);
    window.addEventListener('rabea:products-updated', render);
    render();

    return {
      open: () => {
        if (cartBackdrop) cartBackdrop.hidden = false;
      },
      close: () => {
        if (cartBackdrop) cartBackdrop.hidden = true;
      },
      render,
    };
  }

  function initSizeGuideModal() {
    const modal = document.getElementById('size-guide-modal');
    const openBtns = document.querySelectorAll('#open-size-guide-btn, [data-open-size-guide]');
    const closeBtn = document.getElementById('close-size-guide-btn');
    const unitButtons = document.querySelectorAll('[data-size-unit]');
    const tableBody = document.getElementById('size-guide-tbody');

    const rowsCm = [
      { size: 'S', chest: '92 - 96', waist: '72 - 76', length: '68' },
      { size: 'M', chest: '98 - 102', waist: '78 - 82', length: '70' },
      { size: 'L', chest: '104 - 108', waist: '84 - 88', length: '72' },
      { size: 'XL', chest: '110 - 116', waist: '90 - 96', length: '74' },
    ];
    const rowsIn = [
      { size: 'S', chest: '36.2 - 37.8', waist: '28.3 - 29.9', length: '26.8' },
      { size: 'M', chest: '38.6 - 40.2', waist: '30.7 - 32.3', length: '27.6' },
      { size: 'L', chest: '40.9 - 42.5', waist: '33.1 - 34.6', length: '28.3' },
      { size: 'XL', chest: '43.3 - 45.7', waist: '35.4 - 37.8', length: '29.1' },
    ];

    function renderRows(unit) {
      if (!tableBody) return;
      const rows = unit === 'in' ? rowsIn : rowsCm;
      tableBody.innerHTML = rows
        .map(
          (r) =>
            `<tr><td class="p-3 font-bold">${r.size}</td><td class="p-3">${r.chest}</td><td class="p-3">${r.waist}</td><td class="p-3">${r.length}</td></tr>`
        )
        .join('');
    }

    unitButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const unit = btn.dataset.sizeUnit;
        unitButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-pressed', String(active));
          b.className = active
            ? 'rounded-full px-3 py-1 font-label text-label-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
            : 'rounded-full px-3 py-1 font-label text-label-sm bg-light-surface-container text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant';
        });
        renderRows(unit);
      });
    });

    openBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (modal) modal.hidden = false;
      });
    });
    closeBtn?.addEventListener('click', () => {
      if (modal) modal.hidden = true;
    });
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
  }

  window.RabeaStore = {
    IMAGE_LIBRARY,
    ORDER_STATUS_META,
    categoryToSlug,
    getProducts,
    saveProducts,
    getProductById,
    resetAllData,
    getCart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    getCartSummary,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getOrders,
    getOrderById,
    createOrder,
    updateOrderStatus,
    getTheme,
    setTheme,
    toggleTheme,
  };

  window.RabeaUI = {
    formatPrice,
    escapeHtml,
    formatArabicDateTime,
    showToast,
    initThemeAndShell,
    initCartDrawer,
    initSizeGuideModal,
  };
})();
