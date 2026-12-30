(() => {
  const cfg = window.MAXS_CONFIG || {};
  const data = window.MAXS_DATA || {};

  const ICONS = {
    alignment: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19L8 5M20 19l-4-14M12 4v16M9 12h6"/></svg>`,
    balance: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>`,
    geometry: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h16M6 20L15 4M6 20a9 9 0 0 1 5.6-6.2"/></svg>`,
    brakes: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M18.5 5.5l2 2M19 10.5c1.5 1.5 1.5 4 0 5.5"/></svg>`,
    suspension: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v3M12 19v3M8 5h8M8 19h8M9 8l6 2-6 2 6 2-6 2"/></svg>`,
    wrench: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6Z"/></svg>`,
    tire: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5"/><path d="M12 2.5v4.5M12 17v4.5M2.5 12H7M17 12h4.5"/></svg>`,
    rim: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3l1.2 7M19.8 7.5l-6.6 3.5M19.8 16.5l-6.6-3.5M12 21l-1.2-7M4.2 16.5l6.6-3.5M4.2 7.5l6.6 3.5"/></svg>`
  };

  // --- Config Hydration ---
  function hydrateConfig() {
    const addrEl = document.getElementById("cfg-address");
    const footerLoc = document.getElementById("footer-loc");
    const locText = cfg.exactAddress ? `${cfg.exactAddress} · ${cfg.cityLabel}` : cfg.cityLabel;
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

    // Update Google Maps URL everywhere if customized in config
    if (cfg.googleMapsUrl) {
      document.querySelectorAll('a[href*="share.google"]').forEach(a => {
        a.href = cfg.googleMapsUrl;
      });
    }

    // Show WhatsApp button only when an official number is configured
    const waBtn = document.getElementById("btn-send-whatsapp");
    const copyBtn = document.getElementById("btn-copy-quote");
    if (waBtn && cfg.whatsappNumber) {
      waBtn.hidden = false;
      if (copyBtn) {
        copyBtn.classList.remove("btn-primary");
        copyBtn.classList.add("btn-outline-dark");
      }
    }
  }

  // --- Render Google Maps Reviews ---
  function renderReviews() {
    const container = document.getElementById("reviews-container");
    if (!container) return;

    const mapsUrl = cfg.googleMapsUrl || "https://share.google/biPClMdbduAF9ZNNR";

    // Live embedded widget (Featurable, Trustindex, Elfsight, etc.)
    if (cfg.googleReviewsWidgetHtml && cfg.googleReviewsWidgetHtml.trim()) {
      container.innerHTML = `<div class="reviews-widget-wrap">${cfg.googleReviewsWidgetHtml}</div>`;
      container.querySelectorAll("script").forEach(oldScript => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode.replaceChild(newScript, oldScript);
      });
      return;
    }

    const list = Array.isArray(cfg.googleReviews) ? cfg.googleReviews : [];

    const starSvg = filled => `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="${filled ? "#f59e0b" : "rgba(20,22,27,0.16)"}" aria-hidden="true">
        <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/>
      </svg>`;

    const googleMark = `
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.6h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/>
        <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1A12 12 0 0 0 12 24z"/>
        <path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1z"/>
        <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A11.9 11.9 0 0 0 12 0 12 12 0 0 0 1.2 6.6l4 3.1c.9-2.9 3.6-4.9 6.8-4.9z"/>
      </svg>`;

    if (!list.length) {
      container.innerHTML = `
        <div class="reviews-hub-card">
          <div class="reviews-hub-left">
            <div class="reviews-google-badge">${googleMark}<span>Google Maps · Reseñas verificadas</span></div>
            <h3>Revisa las opiniones reales de nuestros clientes</h3>
            <p>Por respeto a la transparencia, enlazamos directamente a nuestra ficha oficial en Google Maps para que leas cada calificación, comentario y experiencia real sin intermediarios.</p>
            <div class="reviews-stars-row" aria-hidden="true">${[1,2,3,4,5].map(() => starSvg(true)).join("")}<span>Opiniones públicas verificadas en Google</span></div>
          </div>
          <div class="reviews-hub-actions">
            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
              Abrir reseñas en Google Maps
            </a>
            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-lg">
              Dejar mi reseña
            </a>
          </div>
        </div>
      `;
      return;
    }

    const summaryHtml = cfg.googleRating
      ? `<div class="reviews-summary">
           <div class="reviews-google-badge">${googleMark}<span>Google Maps</span></div>
           <strong>${cfg.googleRating}</strong>
           <div class="reviews-stars-row">${[1,2,3,4,5].map(n => starSvg(n <= Math.round(Number(cfg.googleRating)))).join("")}</div>
           ${cfg.googleReviewCount ? `<small>${cfg.googleReviewCount} reseñas</small>` : ""}
         </div>`
      : "";

    const cardsHtml = list
      .map(r => {
        const stars = [1, 2, 3, 4, 5].map(n => starSvg(n <= (r.rating || 5))).join("");
        const initials = (r.author || "C").trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
        return `
          <article class="review-card">
            <div class="review-card-head">
              <span class="review-avatar" aria-hidden="true">${initials}</span>
              <div>
                <strong>${r.author}</strong>
                ${r.date ? `<small>${r.date}</small>` : ""}
              </div>
              <span class="review-source" aria-label="Reseña de Google">${googleMark}</span>
            </div>
            <div class="reviews-stars-row" aria-label="${r.rating || 5} de 5 estrellas">${stars}</div>
            <p>${r.text}</p>
          </article>
        `;
      })
      .join("");

    container.innerHTML = `${summaryHtml}<div class="reviews-grid">${cardsHtml}</div>`;
  }

  // --- Render Brands ---
  function renderBrands() {
    const track = document.getElementById("brands-track");
    if (!track || !data.brands) return;
    track.innerHTML = data.brands
      .map(b => `<span class="brand-chip" title="${b.role}">${b.name}</span>`)
      .join("");
  }

  // --- Render Services ---
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid || !data.services) return;
    grid.innerHTML = data.services
      .map(s => `
        <article class="service-card reveal">
          <div class="service-top">
            <span class="service-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.wrench}</span>
            <span class="service-tag">${s.tag}</span>
          </div>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
          <button type="button" class="service-link" data-open-quote data-quote-service="${s.title}">
            Cotizar servicio →
          </button>
        </article>
      `)
      .join("");
  }

  // --- Render Rim Styles ---
  function renderRimStyles() {
    const list = document.getElementById("rim-style-list");
    if (!list || !data.rimStyles) return;
    list.innerHTML = data.rimStyles
      .map(r => `
        <li>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
          <span>${r.specs}</span>
        </li>
      `)
      .join("");
  }

  // --- Catalog Filtering ---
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
        ? `Mostrando ${items.length} referencias reales observadas en stock.`
        : `Mostrando ${items.length} de ${data.catalog.length} referencias según tu filtro.`;
    }

    if (!items.length) {
      grid.innerHTML = `
        <div class="catalog-empty">
          <h3>No encontramos esa medida exacta en la lista rápida</h3>
          <p>Manejamos más medidas bajo pedido e inventario en bodega. Envíanos tu medida y verificamos stock al instante.</p>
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
            <span class="tire-meta">${item.brand} · ${item.categoryLabel}</span>
            <h3>${item.model}</h3>
            <p class="tire-use">${item.use}</p>
            <div class="tire-card-footer">
              <span class="tire-rim-label">Rin ${item.rim.replace("R", "")}</span>
              <button
                type="button"
                class="btn btn-dark btn-sm"
                data-open-quote
                data-quote-service="Llantas nuevas"
                data-quote-size="${item.brand} ${item.model} ${item.size}"
              >
                Cotizar esta llanta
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

  // --- Interactive Tire Code Guide ---
  function bindTireGuide() {
    const info = {
      width: {
        title: "Ancho de la banda (195 mm)",
        desc: "Es el ancho de la llanta medido en milímetros de costado a costado. Define la superficie de contacto con el asfalto y la estabilidad en curva."
      },
      aspect: {
        title: "Perfil o altura (60%)",
        desc: "Es el porcentaje de altura de la pared lateral respecto al ancho. Un perfil más alto ofrece mayor confort en baches; uno más bajo da respuesta más deportiva."
      },
      rim: {
        title: "Diámetro del Rin (15 pulgadas)",
        desc: "Indica el tamaño exacto del aro donde se monta la llanta. Este número debe coincidir exactamente con tus aros actuales."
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

  // --- Gallery & Lightbox ---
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
            <span>Click para ampliar</span>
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

  // --- Quote Modal ---
  function buildQuoteMessage() {
    const type = document.getElementById("q-type").value;
    const qty = document.getElementById("q-qty").value;
    const vehicle = document.getElementById("q-vehicle").value.trim();
    const size = document.getElementById("q-size").value.trim();
    const notes = document.getElementById("q-notes").value.trim();

    const lines = [
      "Hola MAX'S TIRES, quiero solicitar una cotización:",
      `• Servicio/Producto: ${type}`
    ];
    if (qty && qty !== "No aplica (servicio)") lines.push(`• Cantidad: ${qty}`);
    if (vehicle) lines.push(`• Vehículo: ${vehicle}`);
    if (size) lines.push(`• Medida/Marca: ${size}`);
    if (notes) lines.push(`• Notas: ${notes}`);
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
        feedback.textContent = "✓ Solicitud copiada. Ya puedes pegarla en WhatsApp o llamar al local.";
      } catch {
        const ta = document.createElement("textarea");
        ta.value = msg;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        feedback.textContent = "✓ Solicitud copiada al portapapeles.";
      }
    });

    document.getElementById("btn-send-whatsapp")?.addEventListener("click", () => {
      if (!cfg.whatsappNumber) return;
      const msg = encodeURIComponent(buildQuoteMessage());
      const cleanNum = cfg.whatsappNumber.replace(/\D/g, "");
      window.open(`https://wa.me/${cleanNum}?text=${msg}`, "_blank", "noopener,noreferrer");
    });
  }

  // --- Header Scroll & Mobile Menu ---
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

  // --- Reveal on Scroll ---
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach(t => obs.observe(t));
  }

  // --- Boot ---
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
    renderReviews();
    bindLightbox();
    bindQuoteModal();
    bindHeaderAndMenu();
    initReveals();
  });
})();
