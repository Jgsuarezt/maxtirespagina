(() => {
  const cfg = window.MAXS_CONFIG || {};
  const data = window.MAXS_DATA || {};

  // --- Configuración ---
  function hydrateConfig() {
    const addrEl = document.getElementById("cfg-address");
    const footerLoc = document.getElementById("footer-loc");
    const locText = cfg.exactAddress || cfg.cityLabel;
    if (addrEl && locText) addrEl.textContent = locText;
    if (footerLoc && locText) footerLoc.textContent = locText;

    const schedEl = document.getElementById("cfg-schedule");
    if (schedEl && Array.isArray(cfg.schedule) && cfg.schedule.length) {
      schedEl.innerHTML = cfg.schedule
        .map(s => `<p><strong>${s.days}:</strong> ${s.hours}</p>`)
        .join("");
    }

    const phoneCard = document.getElementById("cfg-phone-card");
    const phoneEl = document.getElementById("cfg-phone");
    if (cfg.phoneDisplay && phoneCard && phoneEl) {
      phoneCard.hidden = false;
      phoneEl.textContent = cfg.phoneDisplay;
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    if (cfg.googleMapsUrl) {
      document.querySelectorAll('a[href*="maps.app.goo.gl"], a[href*="share.google"]').forEach(a => {
        a.href = cfg.googleMapsUrl;
      });
    }

    const waBtn = document.getElementById("btn-send-whatsapp");
    const copyBtn = document.getElementById("btn-copy-quote");
    if (waBtn && cfg.whatsappNumber) {
      waBtn.hidden = false;
      waBtn.classList.remove("btn-primary");
      waBtn.classList.add("btn-whatsapp");
      if (copyBtn) {
        copyBtn.classList.remove("btn-primary");
        copyBtn.classList.add("btn-outline");
      }
    }
  }

  // --- Marcas ---
  function renderBrands() {
    const track = document.getElementById("brands-track");
    if (!track || !data.brands) return;
    track.innerHTML = data.brands
      .map(b => `<span class="brand-chip" title="${b.role}">${b.name}</span>`)
      .join("");
  }

  // --- Servicios ---
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid || !data.services) return;
    grid.innerHTML = data.services
      .map(s => `
        <article class="service-card reveal">
          <div class="service-top">
            <span class="label-caps service-code">${s.code}</span>
            <span class="label-caps service-tag">${s.tag}</span>
          </div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <button type="button" class="service-link" data-open-quote data-quote-service="${s.title}">
            Cotizar →
          </button>
        </article>
      `)
      .join("");
  }

  // --- Estilos de Aros ---
  function renderRimStyles() {
    const list = document.getElementById("rim-style-list");
    if (!list || !data.rimStyles) return;
    list.innerHTML = data.rimStyles
      .map(r => `
        <li>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
          <span class="label-caps">${r.specs}</span>
        </li>
      `)
      .join("");
  }

  // --- Catálogo ---
  const catalogState = {
    category: "all",
    rim: "all",
    search: ""
  };

  function normalizeText(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    const status = document.getElementById("catalog-status");
    if (!grid || !data.catalog) return;

    const q = normalizeText(catalogState.search.trim());
    const items = data.catalog.filter(item => {
      const catOk = catalogState.category === "all" || item.category === catalogState.category;
      const rimOk = catalogState.rim === "all" || item.rim === catalogState.rim;
      const haystack = normalizeText(`${item.brand} ${item.model} ${item.size} ${item.categoryLabel} ${item.use}`);
      const qOk = !q || haystack.includes(q);
      return catOk && rimOk && qOk;
    });

    if (status) {
      status.textContent = items.length === data.catalog.length
        ? `${items.length} REFERENCIAS VISIBLES EN INVENTARIO`
        : `${items.length} DE ${data.catalog.length} REFERENCIAS ENCONTRADAS`;
    }

    if (!items.length) {
      grid.innerHTML = `
        <div class="catalog-empty">
          <h3>Esa medida no aparece en esta lista rápida</h3>
          <p>Escríbenos la medida exacta de tu llanta y verificamos disponibilidad en bodega.</p>
          <button type="button" class="btn btn-primary" data-open-quote data-quote-size="${catalogState.search.replace(/"/g, "&quot;")}">
            Consultar disponibilidad
          </button>
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map(item => `
        <article class="tire-card">
          <div class="tire-card-media">
            <img src="${item.image}" alt="${item.brand} ${item.model} ${item.size} en MAX'S TIRES" loading="eager" />
            <span class="tire-badge">${item.badge}</span>
            <span class="tire-size-pill">${item.size}</span>
          </div>
          <div class="tire-card-body">
            <span class="label-caps tire-meta">${item.brand} / ${item.categoryLabel}</span>
            <h3>${item.model}</h3>
            <p class="tire-use">${item.use}</p>
            <div class="tire-card-footer">
              <span class="label-caps tire-rim-label">RIN ${item.rim.replace("R", "")}</span>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-open-quote
                data-quote-service="Llantas nuevas"
                data-quote-size="${item.brand} ${item.model} ${item.size}"
              >
                Cotizar
              </button>
            </div>
          </div>
        </article>
      `)
      .join("");
  }

  function bindCatalogControls() {
    document.querySelectorAll("[data-filter-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        catalogState.category = btn.dataset.filterCat;
        catalogState.rim = "all";
        const qfCat = document.getElementById("qf-category");
        const qfRim = document.getElementById("qf-rim");
        if (qfCat) qfCat.value = catalogState.category;
        if (qfRim) qfRim.value = "all";
        syncCategoryTabs();
        renderCatalog();
      });
    });

    const form = document.getElementById("quick-finder-form");
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        catalogState.category = document.getElementById("qf-category").value;
        catalogState.rim = document.getElementById("qf-rim").value;
        catalogState.search = document.getElementById("qf-search").value;
        syncCategoryTabs();
        renderCatalog();
        document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
      });
    }

    const searchInput = document.getElementById("qf-search");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        catalogState.search = searchInput.value;
        renderCatalog();
      });
    }
  }

  function syncCategoryTabs() {
    document.querySelectorAll("[data-filter-cat]").forEach(b => {
      const active = b.dataset.filterCat === catalogState.category;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
  }

  // --- Guía de Medida ---
  function bindTireGuide() {
    const info = {
      width: {
        title: "Ancho de la banda (195 mm)",
        desc: "Es el ancho de la llanta en milímetros de costado a costado. Define la superficie de contacto con el pavimento."
      },
      aspect: {
        title: "Perfil o altura (60%)",
        desc: "Es el porcentaje de altura de la pared lateral respecto al ancho. Un perfil alto absorbe mejor los baches y uno bajo responde más firme en curva."
      },
      rim: {
        title: "Diámetro del Rin (15 pulgadas)",
        desc: "Es el diámetro exacto del aro donde calza la llanta. Este número debe coincidir con tus aros actuales."
      }
    };

    document.querySelectorAll("[data-code-part]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.codePart;
        document.querySelectorAll("[data-code-part]").forEach(b => b.classList.toggle("is-active", b === btn));
        document.getElementById("code-info-title").textContent = info[key].title;
        document.getElementById("code-info-desc").textContent = info[key].desc;
      });
    });
  }

  // --- Galería y Lightbox ---
  let currentGalleryItems = [];
  let lightboxIndex = 0;

  function renderGallery(category = "all") {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !data.gallery) return;

    currentGalleryItems = category === "all"
      ? data.gallery
      : data.gallery.filter(g => g.category === category);

    grid.innerHTML = currentGalleryItems
      .map((item, idx) => `
        <figure class="gallery-card" tabindex="0" role="button" aria-label="Ampliar: ${item.title}" data-gallery-idx="${idx}">
          <img src="${item.src}" alt="${item.title}" loading="eager" />
          <figcaption class="gallery-overlay">
            <strong>${item.title}</strong>
            <span class="label-caps">TOCA PARA AMPLIAR</span>
          </figcaption>
        </figure>
      `)
      .join("");

    grid.querySelectorAll(".gallery-card").forEach(card => {
      const open = () => openLightbox(Number(card.dataset.galleryIdx));
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function bindGalleryFilters() {
    document.querySelectorAll("[data-gallery-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-gallery-cat]").forEach(b => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderGallery(btn.dataset.galleryCat);
      });
    });
  }

  function openLightbox(idx) {
    const lb = document.getElementById("lightbox");
    if (!lb || !currentGalleryItems.length) return;
    lightboxIndex = (idx + currentGalleryItems.length) % currentGalleryItems.length;
    const item = currentGalleryItems[lightboxIndex];
    document.getElementById("lightbox-img").src = item.src;
    document.getElementById("lightbox-img").alt = item.title;
    document.getElementById("lightbox-title").textContent = item.title;
    document.getElementById("lightbox-caption").textContent = item.caption;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
  }

  function bindLightbox() {
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => openLightbox(lightboxIndex - 1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => openLightbox(lightboxIndex + 1));
    document.getElementById("lightbox")?.addEventListener("click", e => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", e => {
      const lb = document.getElementById("lightbox");
      if (!lb || lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
    });
  }

  // --- Modal de Cotización ---
  function buildQuoteMessage() {
    const type = document.getElementById("q-type").value;
    const qty = document.getElementById("q-qty").value;
    const vehicle = document.getElementById("q-vehicle").value.trim();
    const size = document.getElementById("q-size").value.trim();
    const notes = document.getElementById("q-notes").value.trim();

    const lines = [
      "Hola MAX'S TIRES, quiero cotizar:",
      `Servicio o producto: ${type}`
    ];
    if (qty && qty !== "No aplica (servicio)") lines.push(`Cantidad: ${qty}`);
    if (vehicle) lines.push(`Vehículo: ${vehicle}`);
    if (size) lines.push(`Medida o marca: ${size}`);
    if (notes) lines.push(`Notas: ${notes}`);
    return lines.join("\n");
  }

  function updateQuotePreview() {
    const preview = document.getElementById("quote-preview-text");
    if (preview) preview.textContent = buildQuoteMessage();
  }

  function openQuoteModal(preset = {}) {
    const modal = document.getElementById("quote-modal");
    if (!modal) return;
    if (preset.service) {
      const typeSel = document.getElementById("q-type");
      const hasOpt = Array.from(typeSel.options).some(o => o.value === preset.service);
      if (hasOpt) {
        typeSel.value = preset.service;
      } else {
        document.getElementById("q-notes").value = preset.service;
      }
    }
    if (preset.size) {
      document.getElementById("q-size").value = preset.size;
    }
    document.getElementById("copy-feedback").textContent = "";
    updateQuotePreview();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("q-vehicle")?.focus();
  }

  function closeQuoteModal() {
    const modal = document.getElementById("quote-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function bindQuoteModal() {
    document.addEventListener("click", e => {
      const trigger = e.target.closest("[data-open-quote]");
      if (!trigger) return;
      openQuoteModal({
        service: trigger.dataset.quoteService || "",
        size: trigger.dataset.quoteSize || ""
      });
    });

    document.getElementById("quote-modal-close")?.addEventListener("click", closeQuoteModal);
    document.getElementById("quote-modal")?.addEventListener("click", e => {
      if (e.target.id === "quote-modal") closeQuoteModal();
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") closeQuoteModal();
    });

    ["q-type", "q-qty", "q-vehicle", "q-size", "q-notes"].forEach(id => {
      document.getElementById(id)?.addEventListener("input", updateQuotePreview);
      document.getElementById(id)?.addEventListener("change", updateQuotePreview);
    });

    document.getElementById("btn-copy-quote")?.addEventListener("click", async () => {
      const msg = buildQuoteMessage();
      const feedback = document.getElementById("copy-feedback");
      try {
        await navigator.clipboard.writeText(msg);
        feedback.textContent = "COTIZACIÓN COPIADA. YA PUEDES PEGARLA EN WHATSAPP.";
      } catch {
        const ta = document.createElement("textarea");
        ta.value = msg;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        feedback.textContent = "COTIZACIÓN COPIADA AL PORTAPAPELES.";
      }
    });

    document.getElementById("btn-send-whatsapp")?.addEventListener("click", () => {
      if (!cfg.whatsappNumber) return;
      const msg = encodeURIComponent(buildQuoteMessage());
      const cleanNum = cfg.whatsappNumber.replace(/\D/g, "");
      window.open(`https://wa.me/${cleanNum}?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }

  // --- Encabezado y Menú Móvil ---
  function bindHeaderAndMenu() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");

    const onScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (toggle && mobileNav) {
      const closeMenu = () => {
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("is-open");
        mobileNav.setAttribute("aria-hidden", "true");
      };

      toggle.addEventListener("click", () => {
        const willOpen = !mobileNav.classList.contains("is-open");
        toggle.classList.toggle("is-open", willOpen);
        toggle.setAttribute("aria-expanded", String(willOpen));
        mobileNav.classList.toggle("is-open", willOpen);
        mobileNav.setAttribute("aria-hidden", String(!willOpen));
      });

      mobileNav.querySelectorAll("a, button").forEach(el => {
        el.addEventListener("click", closeMenu);
      });
    }
  }

  // --- Reveal ---
  function initReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach(t => t.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    targets.forEach(t => obs.observe(t));
  }

  // --- Video Interactivo con Scroll (120 frames WebP en Canvas) ---
  function initScrollCinema() {
    const section = document.getElementById("experiencia-scroll");
    const canvas = document.getElementById("scroll-video-canvas");
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    const pctEl = document.getElementById("scroll-cinema-pct");
    const fillEl = document.getElementById("scroll-progress-fill");
    const tagEl = document.getElementById("scroll-phase-tag");
    const titleEl = document.getElementById("scroll-phase-title");

    const TOTAL_FRAMES = 120;
    const frames = new Array(TOTAL_FRAMES);
    const loaded = new Array(TOTAL_FRAMES).fill(false);

    const phases = [
      { until: 0.25, tag: "01 / INGRESO AL TALLER", title: "Llegas con tus llantas de serie" },
      { until: 0.57, tag: "02 / ENLLANTAJE DE PRECISIÓN", title: "Montaje rápido de aros y llantas" },
      { until: 0.85, tag: "03 / PRUEBA Y EQUILIBRIO", title: "Tracción firme en cada giro" },
      { until: 1.01, tag: "04 / LISTO PARA RODAR", title: "Otro nivel de agarre y presencia" }
    ];

    const frameUrl = idx => `assets/frames/frame_${String(idx + 1).padStart(3, "0")}.webp`;

    let currentFrame = 0;
    let targetFrame = 0;
    let lastDrawn = -1;
    let rafId = null;

    function drawFrame(index) {
      let best = index;
      if (!loaded[best]) {
        // Busca el cuadro ya cargado más cercano para evitar parpadeos
        for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
          if (best - offset >= 0 && loaded[best - offset]) {
            best = best - offset;
            break;
          }
          if (best + offset < TOTAL_FRAMES && loaded[best + offset]) {
            best = best + offset;
            break;
          }
        }
      }
      if (!loaded[best] || best === lastDrawn) return;
      ctx.drawImage(frames[best], 0, 0, canvas.width, canvas.height);
      lastDrawn = best;
    }

    function updateHud(progress) {
      const pct = Math.round(progress * 100);
      if (pctEl) pctEl.textContent = `${String(pct).padStart(2, "0")}%`;
      if (fillEl) fillEl.style.width = `${progress * 100}%`;
      const phase = phases.find(p => progress < p.until) || phases[phases.length - 1];
      if (tagEl && tagEl.textContent !== phase.tag) tagEl.textContent = phase.tag;
      if (titleEl && titleEl.textContent !== phase.title) titleEl.textContent = phase.title;
    }

    function loadSingleFrame(idx, onFirst) {
      if (frames[idx]) return;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        loaded[idx] = true;
        if (onFirst) {
          drawFrame(idx);
        } else if (Math.abs(idx - Math.round(currentFrame)) <= 2) {
          lastDrawn = -1;
          drawFrame(Math.round(currentFrame));
        }
      };
      img.src = frameUrl(idx);
      frames[idx] = img;
    }

    // 1) Carga inmediata del primer cuadro para vista instantánea
    loadSingleFrame(0, true);

    // 2) Precarga inteligente: primero 1 de cada 4 cuadros (cobertura total rápida), luego el resto
    const order = [];
    for (let i = 4; i < TOTAL_FRAMES; i += 4) order.push(i);
    if (!order.includes(TOTAL_FRAMES - 1)) order.push(TOTAL_FRAMES - 1);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      if (!order.includes(i)) order.push(i);
    }

    let loadCursor = 0;
    function pumpPreload() {
      const batch = 6;
      for (let k = 0; k < batch && loadCursor < order.length; k++) {
        loadSingleFrame(order[loadCursor++], false);
      }
      if (loadCursor < order.length) {
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(pumpPreload, { timeout: 250 });
        } else {
          setTimeout(pumpPreload, 40);
        }
      }
    }
    pumpPreload();

    function computeProgress() {
      const rect = section.getBoundingClientRect();
      const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
      const scrollable = Math.max(1, section.offsetHeight - (window.innerHeight - headerH));
      const raw = (headerH - rect.top) / scrollable;
      return Math.min(1, Math.max(0, raw));
    }

    function tick() {
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.08) {
        currentFrame += diff * 0.24;
        drawFrame(Math.round(currentFrame));
        rafId = requestAnimationFrame(tick);
      } else {
        currentFrame = targetFrame;
        drawFrame(Math.round(currentFrame));
        rafId = null;
      }
    }

    function onScroll() {
      const progress = computeProgress();
      targetFrame = progress * (TOTAL_FRAMES - 1);
      updateHud(progress);
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      loadSingleFrame(TOTAL_FRAMES - 1, true);
      updateHud(1);
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    renderBrands();
    renderServices();
    renderRimStyles();
    renderCatalog();
    bindCatalogControls();
    bindTireGuide();
    renderGallery("all");
    bindGalleryFilters();
    bindLightbox();
    bindQuoteModal();
    bindHeaderAndMenu();
    initReveals();
    initScrollCinema();
  });
})();
