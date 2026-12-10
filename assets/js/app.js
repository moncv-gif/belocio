    const PRODUCTS = [
      // 1. Cómputo y Accesorios
      {
        id: 'cmp-1',
        category: 'computo',
        categoryName: 'Cómputo y Accesorios',
        badge: 'Nuevo',
        badgeClass: 'badge-new',
        name: 'Workstation Pro 16"',
        lote: 10,
        unit: 'unidades',
        price: 28999,
        image: 'assets/img/productos/4245abffe04e3226a8e7e31f043c7534.jpg'
      },
      {
        id: 'cmp-2',
        category: 'computo',
        categoryName: 'Cómputo y Accesorios',
        badge: '',
        badgeClass: '',
        name: 'Monitor 27" 4K + Dock',
        lote: 15,
        unit: 'kits',
        price: 12499,
        image: 'assets/img/productos/e27359d938e29282823d659dd6340f96.jpg'
      },
      {
        id: 'cmp-3',
        category: 'computo',
        categoryName: 'Cómputo y Accesorios',
        badge: '',
        badgeClass: '',
        name: 'Kit Teclado & Mouse',
        lote: 25,
        unit: 'paquetes',
        price: 899,
        image: 'assets/img/productos/45b615e1aff22d3c998ed7b6026c8716.jpg'
      },
      {
        id: 'cmp-4',
        category: 'computo',
        categoryName: 'Cómputo y Accesorios',
        badge: 'Mayoreo',
        badgeClass: 'badge-mayoreo',
        name: 'Servidor Rack 2U Xeon',
        lote: 4,
        unit: 'unidades',
        price: 54999,
        image: 'assets/img/productos/Servidor Rack 2U Xeon.jpg'
      },

      // 2. Telecomunicaciones, Fotografía y Cine
      {
        id: 'tel-1',
        category: 'telecom',
        categoryName: 'Telecomunicaciones, Fotografía y Cine',
        badge: 'Nuevo',
        badgeClass: 'badge-new',
        name: 'Cámara Cine 6K RAW',
        lote: 3,
        unit: 'kits',
        price: 89999,
        image: 'assets/img/productos/C%C3%A1mara%20Cine%206K%20RAW.jpg'
      },
      {
        id: 'tel-2',
        category: 'telecom',
        categoryName: 'Telecomunicaciones, Fotografía y Cine',
        badge: '',
        badgeClass: '',
        name: 'Switch Fibra 24P PoE+',
        lote: 8,
        unit: 'unidades',
        price: 15999,
        image: 'assets/img/productos/Switch%20Fibra%2024P%20PoE%2B.jpg'
      },
      {
        id: 'tel-3',
        category: 'telecom',
        categoryName: 'Telecomunicaciones, Fotografía y Cine',
        badge: '',
        badgeClass: '',
        name: 'Set Lentes Prime T1.5',
        lote: 5,
        unit: 'sets',
        price: 64999,
        image: 'assets/img/productos/Set%20Lentes%20Prime%20T1.5.jpg'
      },
      {
        id: 'tel-4',
        category: 'telecom',
        categoryName: 'Telecomunicaciones, Fotografía y Cine',
        badge: 'Mayoreo',
        badgeClass: 'badge-mayoreo',
        name: 'Enlace Inalámbrico PTP',
        lote: 6,
        unit: 'pares',
        price: 8499,
        image: 'assets/img/productos/Enlace%20Inal%C3%A1mbrico%20PTP.jpg'
      },

      // 3. Mobiliario y Equipo de Oficina
      {
        id: 'ofi-1',
        category: 'oficina',
        categoryName: 'Mobiliario y Equipo de Oficina',
        badge: 'Nuevo',
        badgeClass: 'badge-new',
        name: 'Silla Ergonómica Mesh',
        lote: 20,
        unit: 'unidades',
        price: 5999,
        image: 'assets/img/productos/Silla%20Ergon%C3%B3mica%20Mesh.jpg'
      },
      {
        id: 'ofi-2',
        category: 'oficina',
        categoryName: 'Mobiliario y Equipo de Oficina',
        badge: '',
        badgeClass: '',
        name: 'Escritorio Dual-Motor',
        lote: 12,
        unit: 'unidades',
        price: 10999,
        image: 'assets/img/productos/Escritorio%20Dual-Motor.jpg'
      },
      {
        id: 'ofi-3',
        category: 'oficina',
        categoryName: 'Mobiliario y Equipo de Oficina',
        badge: '',
        badgeClass: '',
        name: 'Archivero Metálico 4G',
        lote: 15,
        unit: 'unidades',
        price: 4499,
        image: 'assets/img/productos/Archivero%20Met%C3%A1lico%204G.jpg'
      },
      {
        id: 'ofi-4',
        category: 'oficina',
        categoryName: 'Mobiliario y Equipo de Oficina',
        badge: 'Mayoreo',
        badgeClass: 'badge-mayoreo',
        name: 'Mesa Juntas Modular',
        lote: 4,
        unit: 'módulos',
        price: 18999,
        image: 'assets/img/productos/Mesa%20Juntas%20Modular.jpg'
      }
    ];

    const CATEGORY_KEYS = ['computo', 'telecom', 'oficina'];
    let activeCategory = 'all';
    let searchQuery = '';
    let quoteList = []; // { id, name, categoryName, lote, unit, qty }

    function productMatches(p, q) {
      if (!q) return true;
      return p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        (p.badge && p.badge.toLowerCase().includes(q));
    }

    function carouselSlideTemplate(p, i) {
      const badge = p.badge ? `<span class="carousel3d__badge ${p.badgeClass}">${p.badge}</span>` : '';
      return `
        <article class="carousel3d__item" data-index="${i}" data-product-id="${p.id}" data-mode="mayoreo" aria-roledescription="slide" aria-label="${p.name}">
          <div class="carousel3d__media">
            <img src="${p.image}" alt="${p.name}" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async" draggable="false" onerror="this.onerror=null;this.src='assets/img/productos/placeholder.svg';" />
          </div>
          <div class="carousel3d__shine" aria-hidden="true"></div>
          ${badge}
          <div class="carousel3d__glass">
            <p class="carousel3d__category">${p.categoryName}</p>
            <h3 class="carousel3d__name">${p.name}</h3>
            <div class="carousel3d__price">${formatMXN(p.price)} <span>MXN c/u</span></div>
            <p class="carousel3d__meta" id="cmeta-${p.id}">Mayoreo: lote mínimo ${p.lote} ${p.unit}</p>
            <div class="carousel3d__mode" aria-label="Tipo de compra">
              <button type="button" class="carousel3d__mode-btn" data-mode="individual" onclick="setProductMode('${p.id}','individual')">Individual</button>
              <button type="button" class="carousel3d__mode-btn is-active" data-mode="mayoreo" onclick="setProductMode('${p.id}','mayoreo')">Mayoreo</button>
            </div>
            <div class="carousel3d__actions">
              <button type="button" class="carousel3d__btn primary" data-action="quote" data-id="${p.id}">
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
                Agregar
              </button>
              <button type="button" class="carousel3d__btn" data-action="view" data-category="${p.category}">Ver</button>
            </div>
          </div>
        </article>`;
    }

    const carouselState = {
      index: 0,
      angle: 0,
      targetAngle: 0,
      radius: 360,
      theta: 0,
      total: 0,
      dragging: false,
      pointerId: null,
      startX: 0,
      startAngle: 0,
      lastX: 0,
      lastTime: 0,
      velocity: 0,
      raf: null,
      lastWheel: 0
    };

    function getCarouselEls() {
      return {
        viewport: document.getElementById('product-carousel'),
        stage: document.getElementById('product-carousel-track'),
        dots: document.getElementById('carousel-dots'),
        progress: document.getElementById('carousel-progress'),
        prev: document.getElementById('carousel-prev'),
        next: document.getElementById('carousel-next')
      };
    }

    function normalizeIndex(i, total) {
      if (!total) return 0;
      return ((i % total) + total) % total;
    }

    function shortestAngleDelta(from, to) {
      let delta = to - from;
      while (delta > 180) delta -= 360;
      while (delta < -180) delta += 360;
      return delta;
    }

    function layoutCarousel() {
      const { viewport, stage } = getCarouselEls();
      if (!viewport || !stage) return;
      const items = Array.from(stage.querySelectorAll('.carousel3d__item'));
      const total = items.length;
      carouselState.total = total;
      if (!total) return;

      const vw = viewport.clientWidth;
      const cardW = items[0].offsetWidth || 260;
      const gap = 18;
      carouselState.theta = 360 / total;
      // Radio mínimo geométrico para evitar solape + aire extra.
      const minR = (cardW / 2) / Math.tan(Math.PI / total) + gap;
      carouselState.radius = Math.max(minR + 28, 320);

      items.forEach((item, i) => {
        const angle = carouselState.theta * i;
        item.style.transform = `translate(-50%, -50%) rotateY(${angle}deg) translateZ(${carouselState.radius}px)`;
        item.dataset.angle = String(angle);
      });

      applyCarouselTransform(false);
      syncCarouselUi();
    }

    function updateCarouselDepth() {
      const { stage } = getCarouselEls();
      if (!stage) return;
      const items = Array.from(stage.querySelectorAll('.carousel3d__item'));
      const total = items.length;
      if (!total) return;
      items.forEach((item, i) => {
        let diff = i - carouselState.index;
        // shortest signed distance around ring
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        const ad = Math.abs(diff);
        const isActive = ad === 0;
        item.classList.toggle('is-active', isActive);
        item.style.opacity = ad === 0 ? '1' : ad === 1 ? '0.72' : ad === 2 ? '0.42' : '0.18';
        item.style.filter = ad === 0 ? 'none' : ad === 1 ? 'blur(0.3px) saturate(0.8) brightness(0.82)' : 'blur(1px) saturate(0.65) brightness(0.62)';
        item.style.zIndex = String(100 - Math.round(ad * 10));
        item.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });
    }

    function applyCarouselTransform(animate) {
      const { stage, viewport } = getCarouselEls();
      if (!stage) return;
      stage.style.transition = (animate && !prefersReducedMotion()) ? 'transform 700ms cubic-bezier(0.22, 0.9, 0.2, 1)' : 'none';
      stage.style.transform = `translateZ(-${carouselState.radius}px) rotateY(${carouselState.angle}deg)`;
      if (viewport) viewport.classList.toggle('is-settling', animate && !prefersReducedMotion());
      updateCarouselDepth();
    }

    function prefersReducedMotion() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function setCarouselIndex(nextIndex, animate) {
      const total = carouselState.total;
      if (!total) return;
      const normalized = normalizeIndex(nextIndex, total);
      // choose nearest rotation direction
      const base = -normalized * carouselState.theta;
      const current = carouselState.angle;
      // find equivalent of base closest to current
      let target = base;
      const k = Math.round((current - base) / 360);
      target = base + k * 360;
      // ensure shortest move
      const delta = shortestAngleDelta(current, target);
      target = current + delta;
      carouselState.index = normalized;
      carouselState.angle = target;
      carouselState.targetAngle = target;
      applyCarouselTransform(animate);
      syncCarouselUi();
    }

    function moveCarousel(direction) {
      setCarouselIndex(carouselState.index + direction, true);
    }

    function syncCarouselUi() {
      const { progress, prev, next, dots } = getCarouselEls();
      const total = carouselState.total;
      if (progress) progress.textContent = total ? `${carouselState.index + 1} / ${total}` : '0 / 0';
      if (prev) prev.disabled = false;
      if (next) next.disabled = false;
      if (dots) {
        dots.querySelectorAll('.carousel-dot').forEach((dot, i) => {
          const active = i === carouselState.index;
          dot.classList.toggle('is-active', active);
          dot.setAttribute('aria-current', active ? 'true' : 'false');
        });
      }
    }

    function buildCarouselDots() {
      const { dots } = getCarouselEls();
      if (!dots) return;
      const total = carouselState.total;
      dots.innerHTML = Array.from({ length: total }, (_, i) =>
        `<button type="button" class="carousel-dot${i === 0 ? ' is-active' : ''}" aria-label="Ir al producto ${i + 1}" aria-current="${i === 0 ? 'true' : 'false'}" data-index="${i}"></button>`
      ).join('');
      dots.querySelectorAll('.carousel-dot').forEach(btn => {
        btn.addEventListener('click', () => setCarouselIndex(Number(btn.dataset.index), true));
      });
    }

    function snapCarousel(animate) {
      const total = carouselState.total;
      if (!total) return;
      const raw = -carouselState.angle / carouselState.theta;
      const snapped = Math.round(raw);
      setCarouselIndex(snapped, animate);
    }

    function stopCarouselInertia() {
      if (carouselState.raf) {
        cancelAnimationFrame(carouselState.raf);
        carouselState.raf = null;
      }
    }

    function startCarouselInertia(velocity) {
      if (prefersReducedMotion()) { snapCarousel(true); return; }
      stopCarouselInertia();
      const maxV = 0.35;
      let v = Math.max(-maxV, Math.min(maxV, velocity)); // degrees per ms
      const friction = 0.94;
      const minV = 0.005;
      let last = performance.now();
      const step = (now) => {
        const dt = Math.min(32, now - last);
        last = now;
        carouselState.angle += v * dt;
        carouselState.targetAngle = carouselState.angle;
        applyCarouselTransform(false);
        // update index live
        const total = carouselState.total;
        if (total) {
          const raw = Math.round(-carouselState.angle / carouselState.theta);
          const idx = normalizeIndex(raw, total);
          if (idx !== carouselState.index) {
            carouselState.index = idx;
            syncCarouselUi();
          }
        }
        v *= Math.pow(friction, dt / 16);
        if (Math.abs(v) > minV) {
          carouselState.raf = requestAnimationFrame(step);
        } else {
          carouselState.raf = null;
          snapCarousel(true);
        }
      };
      carouselState.raf = requestAnimationFrame(step);
    }

    function bindCarouselEvents() {
      const { viewport, stage, prev, next } = getCarouselEls();
      if (!viewport || !stage) return;

      if (prev) prev.addEventListener('click', () => { stopCarouselInertia(); moveCarousel(-1); });
      if (next) next.addEventListener('click', () => { stopCarouselInertia(); moveCarousel(1); });

      // Click handling (delegate): add/view or bring side card to front
      stage.addEventListener('click', (e) => {
        const actionBtn = e.target.closest('[data-action]');
        if (actionBtn) {
          e.preventDefault();
          e.stopPropagation();
          const action = actionBtn.dataset.action;
          if (action === 'quote') {
            addProductToQuote(actionBtn.dataset.id);
          } else if (action === 'view') {
            selectCategoryAndScroll(actionBtn.dataset.category);
          }
          return;
        }
        const item = e.target.closest('.carousel3d__item');
        if (!item || carouselState.dragging) return;
        const idx = Number(item.dataset.index);
        if (!Number.isNaN(idx) && idx !== carouselState.index) {
          stopCarouselInertia();
          setCarouselIndex(idx, true);
        }
      });

      // Drag / swipe
      viewport.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        if (e.target.closest('button')) return;
        stopCarouselInertia();
        carouselState.dragging = true;
        carouselState.pointerId = e.pointerId;
        carouselState.startX = e.clientX;
        carouselState.lastX = e.clientX;
        carouselState.startAngle = carouselState.angle;
        carouselState.lastTime = performance.now();
        carouselState.velocity = 0;
        viewport.classList.add('is-dragging');
        viewport.setPointerCapture(e.pointerId);
      });

      viewport.addEventListener('pointermove', (e) => {
        if (!carouselState.dragging || e.pointerId !== carouselState.pointerId) return;
        const dx = e.clientX - carouselState.startX;
        const now = performance.now();
        const dt = Math.max(1, now - carouselState.lastTime);
        const instantV = (e.clientX - carouselState.lastX) / dt; // px/ms
        // convert px to degrees based on viewport width
        const sensitivity = 180 / Math.max(320, viewport.clientWidth * 0.9);
        carouselState.angle = carouselState.startAngle + dx * sensitivity;
        const v = instantV * sensitivity;
        const maxV = 0.35; // deg/ms cap to avoid runaway inertia
        carouselState.velocity = Math.max(-maxV, Math.min(maxV, v));
        carouselState.lastX = e.clientX;
        carouselState.lastTime = now;
        applyCarouselTransform(false);
        const raw = Math.round(-carouselState.angle / carouselState.theta);
        const idx = normalizeIndex(raw, carouselState.total);
        if (idx !== carouselState.index) {
          carouselState.index = idx;
          syncCarouselUi();
        }
      });

      function endDrag(e) {
        if (!carouselState.dragging || (e && e.pointerId !== carouselState.pointerId)) return;
        carouselState.dragging = false;
        viewport.classList.remove('is-dragging');
        try { if (carouselState.pointerId != null) viewport.releasePointerCapture(carouselState.pointerId); } catch (err) {}
        const v = carouselState.velocity;
        if (Math.abs(v) > 0.02) {
          startCarouselInertia(v);
        } else {
          snapCarousel(true);
        }
      }
      viewport.addEventListener('pointerup', endDrag);
      viewport.addEventListener('pointercancel', endDrag);
      viewport.addEventListener('pointerleave', (e) => { if (e.buttons === 0) endDrag(e); });

      // Wheel (only over carousel)
      viewport.addEventListener('wheel', (e) => {
        // allow normal page scroll for mostly-vertical gestures on touchpads
        if (Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
        e.preventDefault();
        const now = performance.now();
        if (now - carouselState.lastWheel < 60) return;
        carouselState.lastWheel = now;
        stopCarouselInertia();
        const dir = e.deltaY > 0 ? 1 : -1;
        moveCarousel(dir);
      }, { passive: false });

      // Keyboard
      viewport.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); stopCarouselInertia(); moveCarousel(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); stopCarouselInertia(); moveCarousel(-1); }
        if (e.key === 'Home') { e.preventDefault(); stopCarouselInertia(); setCarouselIndex(0, true); }
        if (e.key === 'End') { e.preventDefault(); stopCarouselInertia(); setCarouselIndex(carouselState.total - 1, true); }
      });

      window.addEventListener('resize', () => {
        layoutCarousel();
      });
    }

    function renderProductCarousel() {
      const { stage } = getCarouselEls();
      if (!stage) return;
      stage.innerHTML = PRODUCTS.map((p, i) => carouselSlideTemplate(p, i)).join('');
      carouselState.total = PRODUCTS.length;
      carouselState.index = 0;
      carouselState.angle = 0;
      buildCarouselDots();
      layoutCarousel();
    }

    function initProductCarousel() {
      renderProductCarousel();
      bindCarouselEvents();
    }
    function cardTemplate(p) {
      return `
        <article class="product-card" data-product-id="${p.id}" data-mode="mayoreo">
          <div class="product-thumb">
            <img src="${p.image}" alt='${p.name}' loading="lazy" decoding="async" onerror="this.onerror=null;this.src='assets/img/productos/placeholder.svg';" />
            ${p.badge ? `<span class="product-badge ${p.badgeClass}">${p.badge}</span>` : ''}
          </div>
          <div class="product-body">
            <div>
              <div class="product-tag">${p.categoryName}</div>
              <h3 class="product-name">${p.name}</h3>
              <div class="product-price">${formatMXN(p.price)} <span>MXN c/u</span></div>
              <span class="product-vol">Lote mínimo: ${p.lote} ${p.unit}</span>
            </div>
            <div>
              <div class="mode-toggle" aria-label="Tipo de compra">
                <button type="button" class="mode-btn" data-mode="individual" onclick="setProductMode('${p.id}','individual')">Individual</button>
                <button type="button" class="mode-btn is-active" data-mode="mayoreo" onclick="setProductMode('${p.id}','mayoreo')">Mayoreo</button>
              </div>
              <p class="mode-note" id="mode-note-${p.id}"><strong>Mayoreo:</strong> aplica lote mínimo de ${p.lote} ${p.unit}.</p>
              <div class="qty-row">
                <span>Cantidad:</span>
                <div class="qty-ctrl">
                  <button type="button" class="qty-btn" onclick="stepCardQty('${p.id}', -1)" aria-label='Reducir cantidad de ${p.name}'>−</button>
                  <input type="number" class="qty-input" id="qty-${p.id}" value="${p.lote}" min="${p.lote}" step="${p.lote}" inputmode="numeric" />
                  <button type="button" class="qty-btn" onclick="stepCardQty('${p.id}', 1)" aria-label='Aumentar cantidad de ${p.name}'>+</button>
                </div>
              </div>
              <button type="button" class="btn-quote-sm" onclick="addProductToQuote('${p.id}')">Agregar al carrito</button>
            </div>
          </div>
        </article>
      `;
    }

    function renderProducts() {
      const q = searchQuery.trim().toLowerCase();
      let visibleCount = 0;

      CATEGORY_KEYS.forEach(cat => {
        const grid = document.getElementById('grid-' + cat);
        const block = document.getElementById('cat-' + cat);
        if (!grid || !block) return;

        const list = PRODUCTS.filter(p => p.category === cat && productMatches(p, q));
        grid.innerHTML = list.map(cardTemplate).join('');

        const hiddenByFilter = activeCategory !== 'all' && activeCategory !== cat;
        const hidden = hiddenByFilter || list.length === 0;
        block.classList.toggle('is-hidden', hidden);
        if (!hidden) visibleCount += list.length;
      });

      const noMsg = document.getElementById('no-products-msg');
      noMsg.classList.toggle('is-hidden', visibleCount !== 0);
    }

    function formatMXN(value) {
      return '$' + Number(value).toLocaleString('es-MX');
    }

    function getProductMode(productId) {
      const el = document.querySelector('[data-product-id="' + productId + '"]');
      return el && el.dataset.mode === 'individual' ? 'individual' : 'mayoreo';
    }

    function setProductMode(productId, mode) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;
      const safeMode = mode === 'individual' ? 'individual' : 'mayoreo';
      document.querySelectorAll('[data-product-id="' + productId + '"]').forEach(el => {
        el.dataset.mode = safeMode;
        el.querySelectorAll('.mode-btn, .carousel3d__mode-btn').forEach(btn => {
          const active = btn.dataset.mode === safeMode;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      });
      const qtyInput = document.getElementById('qty-' + productId);
      if (qtyInput) {
        if (safeMode === 'individual') {
          qtyInput.min = '1';
          qtyInput.step = '1';
          qtyInput.value = String(Math.max(1, parseInt(qtyInput.value, 10) || 1));
        } else {
          qtyInput.min = String(product.lote);
          qtyInput.step = String(product.lote);
          qtyInput.value = String(product.lote);
        }
      }
      const note = document.getElementById('mode-note-' + productId);
      if (note) {
        note.innerHTML = safeMode === 'individual'
          ? '<strong>Individual:</strong> puedes comprar desde 1 unidad.'
          : '<strong>Mayoreo:</strong> aplica lote mínimo de ' + product.lote + ' ' + product.unit + '.';
      }
      const cmeta = document.getElementById('cmeta-' + productId);
      if (cmeta) {
        cmeta.textContent = safeMode === 'individual'
          ? 'Compra individual: desde 1 unidad'
          : 'Mayoreo: lote mínimo ' + product.lote + ' ' + product.unit;
      }
    }

    function stepCardQty(productId, direction) {
      const product = PRODUCTS.find(p => p.id === productId);
      const input = document.getElementById('qty-' + productId);
      if (!product || !input) return;
      const mode = getProductMode(productId);
      const step = mode === 'individual' ? 1 : product.lote;
      const min = mode === 'individual' ? 1 : product.lote;
      const current = parseInt(input.value, 10) || min;
      input.value = String(Math.max(min, current + direction * step));
    }

    function setActiveCategory(cat) {
      activeCategory = cat;
      document.querySelectorAll('.pill-btn').forEach(btn => {
        const isActive = btn.dataset.cat === cat;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      renderProducts();
    }

    function selectCategoryAndScroll(cat) {
      setActiveCategory(cat);
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
    }

    function resetCatalogView() {
      searchQuery = '';
      setSearchInputs('');
      setActiveCategory('all');
    }

    function setSearchInputs(value) {
      ['header-search-input', 'catalog-search-input'].forEach(id => {
        const input = document.getElementById(id);
        if (input) input.value = value;
      });
    }

    function openSearchBar() {
      const bar = document.getElementById('header-search-bar');
      const trigger = document.querySelector('[aria-controls="header-search-bar"]');
      bar.classList.toggle('is-hidden');
      const open = !bar.classList.contains('is-hidden');
      if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) document.getElementById('header-search-input').focus();
    }

    function applyLiveSearch(val) {
      searchQuery = val;
      setSearchInputs(val);
      renderProducts();
    }

    function clearLiveSearch() {
      searchQuery = '';
      setSearchInputs('');
      renderProducts();
    }

    // ==================== LISTA / CARRITO ====================
    let selectedPayMethod = 'card';
    const QUOTE_STORAGE_KEY = 'belocio-quote';

    function saveQuoteList() {
      try {
        localStorage.setItem(QUOTE_STORAGE_KEY, JSON.stringify(quoteList));
      } catch (e) {}
    }

    function loadQuoteList() {
      try {
        const raw = localStorage.getItem(QUOTE_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return;
        quoteList = parsed.map(item => {
          const product = PRODUCTS.find(p => p.id === item.id);
          if (!product) return null;
          const mode = item.mode === 'individual' ? 'individual' : 'mayoreo';
          const min = mode === 'individual' ? 1 : product.lote;
          let qty = parseInt(item.qty, 10);
          if (!Number.isFinite(qty) || qty < min) qty = min;
          if (mode === 'mayoreo') qty = Math.max(product.lote, Math.ceil(qty / product.lote) * product.lote);
          return {
            id: product.id,
            name: product.name,
            categoryName: product.categoryName,
            lote: product.lote,
            unit: product.unit,
            price: Number(product.price || 0),
            mode,
            qty
          };
        }).filter(Boolean);
      } catch (e) {
        quoteList = [];
      }
    }

    function getCartTotals() {
      return quoteList.reduce((acc, item) => {
        const lineTotal = Number(item.price || 0) * Number(item.qty || 0);
        acc.items += 1;
        acc.units += Number(item.qty || 0);
        acc.total += lineTotal;
        return acc;
      }, { items: 0, units: 0, total: 0 });
    }

    function addProductToQuote(productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (!product) return;

      const mode = getProductMode(productId);
      const min = mode === 'individual' ? 1 : product.lote;
      const step = min;
      const qtyInput = document.getElementById('qty-' + productId);
      let qty = parseInt(qtyInput ? qtyInput.value : String(min), 10);
      if (!Number.isFinite(qty) || qty < min) qty = min;
      qty = mode === 'individual' ? Math.max(1, qty) : Math.max(product.lote, Math.ceil(qty / product.lote) * product.lote);

      const found = quoteList.find(item => item.id === productId && item.mode === mode);
      if (found) {
        found.qty += qty;
      } else {
        quoteList.push({
          id: product.id,
          name: product.name,
          categoryName: product.categoryName,
          lote: product.lote,
          unit: product.unit,
          price: Number(product.price || 0),
          mode,
          qty
        });
      }

      // normaliza input visible al valor aceptado
      if (qtyInput) qtyInput.value = String(mode === 'individual' ? Math.max(1, parseInt(qtyInput.value, 10) || 1) : Math.max(product.lote, Math.ceil((parseInt(qtyInput.value, 10) || product.lote) / product.lote) * product.lote));

      syncQuoteState();
      const modeLabel = mode === 'individual' ? 'compra individual' : 'mayoreo';
      showToast('Agregado (' + modeLabel + '): ' + qty + ' ' + product.unit + ' de ' + product.name);
    }

    function syncQuoteState() {
      document.getElementById('quote-count-badge').textContent = quoteList.length;

      const container = document.getElementById('quote-drawer-items');
      const summaryBox = document.getElementById('quote-drawer-summary');
      const summaryAmount = document.getElementById('quote-summary-amount');
      const totalAmount = document.getElementById('quote-total-amount');
      const payBtn = document.getElementById('btn-pay-now');
      const totals = getCartTotals();

      if (totalAmount) totalAmount.textContent = formatMXN(totals.total) + ' MXN';
      if (payBtn) payBtn.disabled = quoteList.length === 0;

      if (quoteList.length === 0) {
        summaryBox.classList.add('is-hidden');
        container.innerHTML = `
          <div class="drawer-empty">
            <p class="drawer-empty-title">No hay productos en tu lista</p>
            <p>Agrega productos en modo individual o mayoreo para pagar o enviar una solicitud.</p>
          </div>
        `;
      } else {
        container.innerHTML = quoteList.map((item, idx) => {
          const min = item.mode === 'individual' ? 1 : item.lote;
          const stepLabel = min === 1 ? '1' : String(item.lote);
          const modeText = item.mode === 'individual' ? 'Individual' : 'Mayoreo';
          const modeClass = item.mode === 'individual' ? 'individual' : 'mayoreo';
          const lineTotal = Number(item.price || 0) * Number(item.qty || 0);
          return `
            <div class="drawer-item">
              <div>
                <span class="drawer-item-tag">${item.categoryName}</span>
                <h4>${item.name}</h4>
                <span class="drawer-item-mode ${modeClass}">${modeText}</span>
                <div class="drawer-item-lote">${item.mode === 'individual' ? 'Compra desde 1 unidad' : 'Lote mínimo: ' + item.lote + ' ' + item.unit}</div>
                <div class="drawer-item-price">${formatMXN(item.price)} c/u · <strong>${formatMXN(lineTotal)}</strong></div>
                <div class="drawer-qty">
                  <button type="button" onclick="updateQuoteItemQty(${idx}, -1)" aria-label="Reducir cantidad">−${stepLabel}</button>
                  <span>${item.qty} ${item.unit}</span>
                  <button type="button" onclick="updateQuoteItemQty(${idx}, 1)" aria-label="Aumentar cantidad">+${stepLabel}</button>
                </div>
              </div>
              <button type="button" class="drawer-remove" onclick="removeQuoteItem(${idx})" aria-label="Eliminar producto de la lista">×</button>
            </div>
          `;
        }).join('');

        summaryBox.classList.remove('is-hidden');
        summaryAmount.textContent = totals.items + (totals.items === 1 ? ' producto' : ' productos') + ' · ' + totals.units + ' unidades';
      }

      const textarea = document.getElementById('q-productos');
      const syncedBadge = document.getElementById('synced-badge');
      if (quoteList.length > 0) {
        textarea.value = quoteList
          .map((item, i) => {
            const modeText = item.mode === 'individual' ? 'compra individual' : 'mayoreo (lote mínimo ' + item.lote + ')';
            const lineTotal = Number(item.price || 0) * Number(item.qty || 0);
            return (i + 1) + '. ' + item.name + ' (' + item.categoryName + ') — Cantidad: ' + item.qty + ' ' + item.unit + ' · ' + modeText + ' · ' + formatMXN(lineTotal) + ' MXN';
          })
          .join('\n');
        syncedBadge.classList.remove('is-hidden');
      } else {
        if (textarea) textarea.value = '';
        syncedBadge.classList.add('is-hidden');
      }
      saveQuoteList();
    }

    function updateQuoteItemQty(idx, direction) {
      if (!quoteList[idx]) return;
      const item = quoteList[idx];
      const step = item.mode === 'individual' ? 1 : item.lote;
      const min = item.mode === 'individual' ? 1 : item.lote;
      item.qty = Math.max(min, Number(item.qty || min) + direction * step);
      syncQuoteState();
    }

    function removeQuoteItem(idx) {
      quoteList.splice(idx, 1);
      if (quoteList.length === 0) document.getElementById('q-productos').value = '';
      syncQuoteState();
    }

    function clearQuoteList() {
      quoteList = [];
      document.getElementById('q-productos').value = '';
      syncQuoteState();
    }

    function toggleQuoteDrawer() {
      const drawer = document.getElementById('quote-drawer');
      const overlay = document.getElementById('drawer-overlay');
      const trigger = document.querySelector('[aria-controls="quote-drawer"]');
      const willOpen = !drawer.classList.contains('is-open');

      drawer.classList.toggle('is-open', willOpen);
      drawer.setAttribute('aria-hidden', willOpen ? 'false' : 'true');
      overlay.classList.toggle('is-hidden', !willOpen);
      if (trigger) trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    }

    function proceedToQuoteForm() {
      const drawer = document.getElementById('quote-drawer');
      if (drawer.classList.contains('is-open')) toggleQuoteDrawer();
      document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('q-nombre').focus(), 450);
    }

    // ==================== PAGO ====================
    const BANK_DETAILS = {
      bank: 'BBVA (provisional)',
      beneficiary: 'Comercializadora Belocio S.A. de C.V.',
      account: '0123456789',
      clabe: '012345678901234567',
      note: 'Datos bancarios provisionales, sujetos a actualización.'
    };

    let pendingOrderRef = '';

    function currentOrderRef() {
      if (!pendingOrderRef) pendingOrderRef = 'BEL-' + Date.now().toString().slice(-8);
      return pendingOrderRef;
    }

    function resetOrderRef() {
      pendingOrderRef = '';
    }

    function updateTransferDetails(ref) {
      const map = {
        'bank-name': BANK_DETAILS.bank,
        'bank-beneficiary': BANK_DETAILS.beneficiary,
        'bank-account': BANK_DETAILS.account,
        'bank-clabe': BANK_DETAILS.clabe,
        'bank-reference': ref || currentOrderRef()
      };
      Object.keys(map).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = map[id];
      });
    }

    function setPayMethod(method) {
      selectedPayMethod = method === 'paypal' ? 'paypal' : (method === 'transfer' ? 'transfer' : 'card');
      document.querySelectorAll('.pay-method').forEach(el => {
        const active = el.dataset.method === selectedPayMethod;
        el.classList.toggle('is-selected', active);
        const radio = el.querySelector('input[type="radio"]');
        if (radio) radio.checked = active;
      });
      const cardFields = document.getElementById('pay-card-fields');
      const bankDetails = document.getElementById('transfer-bank-details');
      const submit = document.getElementById('pay-submit-btn');
      if (cardFields) cardFields.classList.toggle('is-hidden', selectedPayMethod !== 'card');
      if (bankDetails) bankDetails.classList.toggle('is-hidden', selectedPayMethod !== 'transfer');
      if (selectedPayMethod === 'transfer') updateTransferDetails(currentOrderRef());
      if (submit) {
        submit.textContent = selectedPayMethod === 'paypal'
          ? 'Continuar con PayPal'
          : (selectedPayMethod === 'transfer' ? 'Confirmar pedido por transferencia' : 'Pagar ahora');
      }
    }

    function openPaymentModal() {
      if (quoteList.length === 0) {
        showToast('Agrega productos antes de pagar.');
        return;
      }
      const totals = getCartTotals();
      const itemsEl = document.getElementById('pay-summary-items');
      const totalEl = document.getElementById('pay-summary-total');
      if (itemsEl) itemsEl.textContent = totals.items + (totals.items === 1 ? ' producto' : ' productos') + ' · ' + totals.units + ' unidades';
      if (totalEl) totalEl.textContent = formatMXN(totals.total) + ' MXN';
      const modal = document.getElementById('payment-modal');
      modal.classList.remove('is-hidden');
      modal.setAttribute('aria-hidden', 'false');
      resetOrderRef();
      setPayMethod(selectedPayMethod);
      updateTransferDetails(currentOrderRef());
      setTimeout(() => document.getElementById('pay-name').focus(), 120);
    }

    function closePaymentModal() {
      const modal = document.getElementById('payment-modal');
      if (!modal) return;
      modal.classList.add('is-hidden');
      modal.setAttribute('aria-hidden', 'true');
    }


    function formatCardNumber(v) {
      return v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, ' ').trim();
    }
    function formatExp(v) {
      const d = v.replace(/\D/g, '').slice(0, 4);
      if (d.length <= 2) return d;
      return d.slice(0,2) + '/' + d.slice(2);
    }    function resetPaymentForm() {
      const form = document.getElementById('payment-form');
      if (form) form.reset();
      ['pay-name', 'pay-email', 'pay-card', 'pay-exp', 'pay-cvv'].forEach(id => {
        const err = document.getElementById('err-' + id);
        if (err) err.classList.remove('is-visible');
      });
      setPayMethod('card');
    }

    function luhnValid(num) {
      const digits = num.replace(/\D/g, '');
      if (digits.length < 12) return false;
      let sum = 0; let dbl = false;
      for (let i = digits.length - 1; i >= 0; i--) {
        let d = parseInt(digits[i], 10);
        if (dbl) { d *= 2; if (d > 9) d -= 9; }
        sum += d; dbl = !dbl;
      }
      return sum % 10 === 0;
    }

    function handlePaymentSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('pay-name').value.trim();
      const email = document.getElementById('pay-email').value.trim();
      const card = document.getElementById('pay-card').value.trim();
      const exp = document.getElementById('pay-exp').value.trim();
      const cvv = document.getElementById('pay-cvv').value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const expOk = /^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(exp);
      const cvvOk = /^[0-9]{3,4}$/.test(cvv);
      const cardDigits = card.replace(/\s+/g, '');
      let valid = true;
      function setErr(id, bad) { const el = document.getElementById('err-' + id); if (el) el.classList.toggle('is-visible', bad); if (bad) valid = false; }
      setErr('pay-name', name.length < 2);
      setErr('pay-email', !emailOk);
      const needCard = selectedPayMethod === 'card';
      setErr('pay-card', needCard && !luhnValid(cardDigits));
      setErr('pay-exp', needCard && !expOk);
      setErr('pay-cvv', needCard && !cvvOk);
      if (!valid) {
        const first = document.querySelector('#payment-modal .err-msg.is-visible');
        if (first) { const input = first.previousElementSibling; if (input && input.focus) input.focus(); }
        return;
      }
      startPaymentProcessing({ name, email, method: selectedPayMethod });
    }

    function startPaymentProcessing(meta) {
      closePaymentModal();
      const overlay = document.getElementById('payment-processing');
      const title = document.getElementById('processing-title');
      const desc = document.getElementById('processing-desc');
      const totals = getCartTotals();
      const isPaypal = meta.method === 'paypal';
      const isTransfer = meta.method === 'transfer';
      const ref = meta.orderRef || currentOrderRef();
      meta.orderRef = ref;
      if (title) title.textContent = isPaypal ? 'Conectando con PayPal...' : (isTransfer ? 'Registrando pedido...' : 'Procesando pago...');
      if (desc) desc.textContent = isTransfer
        ? 'Registrando tu pedido por ' + formatMXN(totals.total) + ' MXN. Referencia: ' + ref + '.'
        : 'Procesando tu pedido por ' + formatMXN(totals.total) + ' MXN.';
      overlay.classList.remove('is-hidden');
      overlay.setAttribute('aria-hidden', 'false');

      const steps = isPaypal
        ? ['Conectando con PayPal...', 'Validando cuenta...', 'Confirmando pago...']
        : (isTransfer
          ? ['Validando datos...', 'Registrando pedido...', 'Generando referencia...']
          : ['Validando datos...', 'Autorizando pago...', 'Confirmando pedido...']);
      let i = 0;
      const timer = setInterval(() => {
        i++;
        if (i < steps.length && title) title.textContent = steps[i];
        if (i >= steps.length) {
          clearInterval(timer);
          overlay.classList.add('is-hidden');
          overlay.setAttribute('aria-hidden', 'true');
          completePayment(meta, totals);
        }
      }, 900);
    }

    function completePayment(meta, totals) {
      const order = meta.orderRef || currentOrderRef();
      const methodLabel = meta.method === 'paypal' ? 'PayPal' : (meta.method === 'transfer' ? 'Transferencia / SPEI' : 'Tarjeta');
      const extra = meta.method === 'transfer'
        ? ' Datos bancarios (provisionales): Banco ' + BANK_DETAILS.bank + ' · Beneficiario ' + BANK_DETAILS.beneficiary + ' · Cuenta ' + BANK_DETAILS.account + ' · CLABE ' + BANK_DETAILS.clabe + ' · Referencia ' + order + '. ' + BANK_DETAILS.note
        : '';
      const desc = 'Pedido ' + order + ' por ' + formatMXN(totals.total) + ' MXN (' + totals.items + ' producto' + (totals.items === 1 ? '' : 's') + ', ' + totals.units + ' unidades). Método: ' + methodLabel + '.' + extra;
      openConfirmModal(meta.method === 'transfer' ? 'Pedido registrado' : 'Pago completado', desc);
      clearQuoteList();
      resetPaymentForm();
      resetOrderRef();
      showToast((meta.method === 'transfer' ? 'Pedido registrado' : 'Pago completado') + ' (' + methodLabel + ')');
    }
    // ==================== VALIDACIÓN DEL FORMULARIO ====================
    function handleBusinessQuoteSubmit(e) {
      e.preventDefault();
      const nombre = document.getElementById('q-nombre').value.trim();
      const empresa = document.getElementById('q-empresa').value.trim();
      const rfc = document.getElementById('q-rfc').value.trim().toUpperCase();
      const productos = document.getElementById('q-productos').value.trim();

      const rfcPattern = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/;
      let valid = true;

      function setError(id, hasError) {
        const el = document.getElementById(id);
        el.classList.toggle('is-visible', hasError);
        if (hasError) valid = false;
      }

      setError('err-q-nombre', nombre.length < 2);
      setError('err-q-empresa', empresa.length < 2);
      setError('err-q-rfc', !rfcPattern.test(rfc));
      setError('err-q-productos', productos.length < 4);

      if (!valid) {
        showToast('Revisa los campos obligatorios y el formato de RFC.');
        return;
      }

      openConfirmModal(
        'Cotización Empresarial Enviada',
        'Gracias ' + nombre + '. Hemos recibido la solicitud de ' + empresa + ' (RFC: ' + rfc + ') en Comercializadora Belocio. Nuestro equipo mayorista le responderá a la brevedad.'
      );

      document.getElementById('business-quote-form').reset();
      document.getElementById('synced-badge').classList.add('is-hidden');
      clearQuoteList();
    }

    // ==================== MODAL, TOAST Y MENÚ ====================
    function openConfirmModal(title, desc) {
      document.getElementById('confirm-modal-title').textContent = title;
      document.getElementById('confirm-modal-desc').textContent = desc;
      document.getElementById('confirm-modal').classList.remove('is-hidden');
      document.getElementById('confirm-modal').setAttribute('aria-hidden', 'false');
    }

    function closeConfirmModal() {
      document.getElementById('confirm-modal').classList.add('is-hidden');
      document.getElementById('confirm-modal').setAttribute('aria-hidden', 'true');
    }

    function toggleMobileMenu() {
      const nav = document.getElementById('mobile-nav');
      const trigger = document.querySelector('[aria-controls="mobile-nav"]');
      nav.classList.toggle('is-hidden');
      const open = !nav.classList.contains('is-hidden');
      if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    let toastTimer;
    function showToast(msg) {
      const banner = document.getElementById('toast-banner');
      document.getElementById('toast-text').textContent = msg;
      banner.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => banner.classList.remove('is-visible'), 2800);
    }

    // ==================== TEMA CLARO / OSCURO ====================
    function currentTheme() {
      return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function syncThemeUI() {
      const btn = document.getElementById('theme-toggle-btn');
      if (!btn) return;
      const dark = currentTheme() === 'dark';
      const label = dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', dark ? '#07110d' : '#f9fbfa');
    }

    function toggleTheme() {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('belocio-theme', next); } catch (e) {}
      syncThemeUI();
      showToast(next === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado');
    }

    function initThemeSync() {
      syncThemeUI();
      if (!window.matchMedia) return;
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = (e) => {
        let saved = null;
        try { saved = localStorage.getItem('belocio-theme'); } catch (err) {}
        if (!saved) {
          document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
          syncThemeUI();
        }
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }

    function initPaymentInputs() {
      const card = document.getElementById('pay-card');
      const exp = document.getElementById('pay-exp');
      if (card) card.addEventListener('input', (e) => { e.target.value = formatCardNumber(e.target.value); });
      if (exp) exp.addEventListener('input', (e) => { e.target.value = formatExp(e.target.value); });
    }

    // ==================== REVEAL AL SCROLL ====================
    function initScrollReveal() {
      if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        return;
      }
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const drawer = document.getElementById('quote-drawer');
      if (drawer.classList.contains('is-open')) toggleQuoteDrawer();
      closeConfirmModal();
    });

    window.addEventListener('DOMContentLoaded', () => {
      document.getElementById('footer-year').textContent = new Date().getFullYear();
      renderProducts();
      initProductCarousel();
      loadQuoteList();
      syncQuoteState();
      initScrollReveal();
      initThemeSync();
      initPaymentInputs();
    });
  