import {
  BRAND, BIRTHDAY_BLOCKS, OPENING_HOURS, ATTRACTIONS, PRICING, CAFETERIA, GALLERY, TEAM, NAV_LINKS, formatCLP,
} from "./config.js";
import { ICONS } from "./icons.js";
import { mountBoomerangVideoBg } from "./boomerang-video-bg.js";
import { reservations, quotes, notifications, seedDemoDataIfEmpty } from "./store.js";

seedDemoDataIfEmpty();

/* ---------------------------------------------------------------------- */
/* NAVBAR                                                                  */
/* ---------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const burger = document.querySelector(".navbar__burger");
  const drawer = document.querySelector(".navbar__drawer");
  const drawerLinks = document.getElementById("navDrawerLinks");
  const desktopLinks = document.getElementById("navDesktopLinks");

  // Build Desktop Nav HTML
  if (desktopLinks) {
    desktopLinks.innerHTML = NAV_LINKS.map((item) => {
      if (item.isDropdown) {
        const subItemsHtml = item.items.map((s) => `
          <a href="${s.href}" class="dropdown__item">
            <span class="dropdown__icon">${s.icon}</span>
            <div class="dropdown__text">
              <strong>${s.label}</strong>
              <span>${s.desc}</span>
            </div>
          </a>
        `).join("");

        return `
          <div class="navbar__dropdown-wrapper">
            <button type="button" class="navbar__link navbar__dropdown-btn" aria-haspopup="true">
              ${item.label} <span class="arrow">▾</span>
            </button>
            <div class="navbar__dropdown-menu">
              ${subItemsHtml}
            </div>
          </div>
        `;
      }
      return `<a href="${item.href}" class="navbar__link">${item.label}</a>`;
    }).join("");
  }

  // Build Mobile Drawer Nav HTML (flattened)
  if (drawerLinks) {
    const flatLinks = [];
    NAV_LINKS.forEach((item) => {
      if (item.isDropdown) {
        item.items.forEach((s) => flatLinks.push({ href: s.href, label: s.label }));
      } else {
        flatLinks.push({ href: item.href, label: item.label });
      }
    });
    drawerLinks.innerHTML = flatLinks.map((l) => `<a href="${l.href}" class="drawer__link">${l.label}</a>`).join("");
  }

  const toggle = () => {
    const open = burger.classList.toggle("is-open");
    drawer.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  burger?.addEventListener("click", toggle);

  // Smooth scroll & drawer auto-close
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#" || !targetId.startsWith("#")) return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        burger?.classList.remove("is-open");
        drawer?.classList.remove("is-open");
        document.body.style.overflow = "";

        const navHeight = navbar?.offsetHeight || 70;
        const targetPos = targetEl.getBoundingClientRect().top + window.scrollY - navHeight + 8;
        window.scrollTo({ top: targetPos, behavior: "smooth" });
      }
    });
  });

  // Scroll handler with ScrollSpy
  const logoImg = document.querySelector(".navbar__logo img");
  
  // Extract all section IDs for ScrollSpy
  const allHrefs = [];
  NAV_LINKS.forEach((item) => {
    if (item.isDropdown) {
      item.items.forEach((s) => allHrefs.push(s.href));
    } else {
      allHrefs.push(item.href);
    }
  });

  const sections = allHrefs.map((href) => document.querySelector(href)).filter(Boolean);

  const onScroll = () => {
    const isScrolled = window.scrollY > 40;
    navbar?.classList.toggle("is-scrolled", isScrolled);
    if (logoImg) {
      const baseDir = logoImg.src.includes('asset') ? logoImg.src.substring(0, logoImg.src.lastIndexOf('/')) : 'assets';
      logoImg.src = isScrolled ? `${baseDir}/logo-dark.png` : `${baseDir}/logo-white.png`;
    }

    // ScrollSpy active section detection
    const scrollPos = window.scrollY + (navbar?.offsetHeight || 70) + 100;
    let currentSectionId = "";
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= scrollPos) {
        currentSectionId = sec.getAttribute("id");
      }
    });

    const activeHref = `#${currentSectionId}`;

    // Highlight direct links & drawer links
    document.querySelectorAll(".navbar__link, .drawer__link, .dropdown__item").forEach((link) => {
      const href = link.getAttribute("href");
      const isActive = href === activeHref;
      link.classList.toggle("is-active", isActive);
    });

    // Highlight "Más" dropdown button if active section is in dropdown
    const dropdownWrapper = document.querySelector(".navbar__dropdown-wrapper");
    if (dropdownWrapper) {
      const dropdownBtn = dropdownWrapper.querySelector(".navbar__dropdown-btn");
      const isSubItemActive = Boolean(dropdownWrapper.querySelector(`.dropdown__item[href="${activeHref}"]`));
      dropdownBtn?.classList.toggle("is-active", isSubItemActive);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------------------------------------------------------------------- */
/* SCROLL REVEAL                                                          */
/* ---------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach((el, i) => {
    el.style.setProperty("--i", el.dataset.i || (i % 6));
    io.observe(el);
  });
}

/* ---------------------------------------------------------------------- */
/* HERO                                                                    */
/* ---------------------------------------------------------------------- */
function initHero() {
  mountBoomerangVideoBg(document.getElementById("heroBg"), {
    sources: [],
    poster: "",
  });
}

/* ---------------------------------------------------------------------- */
/* ATRACCIONES                                                            */
/* ---------------------------------------------------------------------- */
function renderAttractions() {
  const grid = document.getElementById("attractionsGrid");
  if (!grid) return;
  grid.innerHTML = ATTRACTIONS.map((a, i) => `
    <div class="attraction-card reveal" style="--i:${i % 4}; --card-accent:${a.gradient || 'var(--grad-purple)'}">
      <div class="attraction-card__icon" style="background:${a.gradient || 'var(--grad-purple)'}; box-shadow: 0 8px 24px ${a.shadow || 'rgba(107,33,168,0.25)'};">
        ${ICONS[a.icon] || ICONS.sparkle}
      </div>
      <h3>${a.name}</h3>
      <p>${a.description}</p>
    </div>
  `).join("");
}

/* ---------------------------------------------------------------------- */
/* CUMPLEAÑOS                                                             */
/* ---------------------------------------------------------------------- */
function renderBirthdaySchedule() {
  const el = document.getElementById("birthdaySchedule");
  if (!el) return;
  el.innerHTML = BIRTHDAY_BLOCKS.map((b) => `<span class="schedule-pill">${b.label}</span>`).join("");
}

/* ---------------------------------------------------------------------- */
/* PRECIOS                                                                 */
/* ---------------------------------------------------------------------- */
function renderPricing(tab = "admission") {
  const grid = document.getElementById("pricingGrid");
  if (!grid) return;
  const items = PRICING[tab] || [];
  grid.innerHTML = items.map((p) => `
    <div class="pricing-card reveal ${p.featured ? "featured" : ""}">
      <div class="pricing-card__name">${p.name}</div>
      <div class="pricing-card__price">${formatCLP(p.price)}</div>
      <div class="pricing-card__unit">${p.unit}</div>
      ${p.includes ? `<ul class="pricing-card__list">${p.includes.map((i) => `<li>${ICONS.check}${i}</li>`).join("")}</ul>` : ""}
      ${p.note ? `<p class="pricing-card__note">💡 ${p.note}</p>` : ""}
    </div>
  `).join("");
  initScrollReveal();
}

function initPricingTabs() {
  const tabs = document.querySelectorAll(".pricing-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      renderPricing(tab.dataset.tab);
    });
  });
  renderPricing("admission");
}

/* ---------------------------------------------------------------------- */
/* CAFETERÍA Y GALERÍA                                                    */
/* ---------------------------------------------------------------------- */
function renderCafeteria() {
  const grid = document.getElementById("cafeteriaGrid");
  const tabsContainer = document.getElementById("cafeteriaTabs");
  if (!grid) return;

  const drawItems = (category = "all") => {
    const filtered = category === "all" 
      ? CAFETERIA 
      : CAFETERIA.filter(item => item.category === category || item.catGroup === category);

    grid.innerHTML = filtered.map((item, i) => `
      <div class="cafeteria-card reveal" style="--i:${i % 4}">
        <div class="cafeteria-card__img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="cafeteria-card__badge">${item.category}</span>
        </div>
        <div class="cafeteria-card__body">
          <h3 class="cafeteria-card__title">${item.name}</h3>
          <p class="cafeteria-card__desc">${item.description}</p>
          <div class="cafeteria-card__footer">
            <span class="cafeteria-card__price">${formatCLP(item.price)}</span>
            <button type="button" class="btn btn-solid btn-sm" style="padding:6px 14px; font-size:0.8rem;">Disponible</button>
          </div>
        </div>
      </div>
    `).join("");

    initScrollReveal();
  };

  if (tabsContainer) {
    tabsContainer.querySelectorAll(".cafeteria-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        tabsContainer.querySelectorAll(".cafeteria-tab").forEach(t => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        drawItems(tab.dataset.cat);
      });
    });
  }

  drawItems("all");
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;
  grid.innerHTML = GALLERY.map((item, i) => `
    <div class="gallery-card reveal" style="--i:${i % 3}">
      <div class="gallery-card__image" style="background:${item.gradient}">
        <span class="gallery-card__tag">${item.tag}</span>
        <div class="gallery-card__icon">${ICONS.sparkle}</div>
      </div>
      <div class="gallery-card__body">
        <span class="eyebrow">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.subtitle}</p>
      </div>
    </div>
  `).join("");
}

/* ---------------------------------------------------------------------- */
/* EQUIPO (3 INTEGRANTES CON CONTENEDOR DE FOTO)                          */
/* ---------------------------------------------------------------------- */
function renderTeam() {
  const grid = document.getElementById("teamGrid");
  if (!grid) return;

  grid.innerHTML = TEAM.map((t, i) => `
    <div class="team-member reveal" style="--i:${i % 3}">
      <div class="team-member__photo-wrap">
        <div class="team-member__photo" id="teamPhoto_${t.id}">
          <span class="team-member__initials">${t.initial}</span>
        </div>
        <label class="team-member__upload-btn" title="Subir foto para ${t.name}">
          📷 Subir Foto
          <input type="file" accept="image/*" class="team-photo-input" data-team-id="${t.id}" style="display:none;" />
        </label>
      </div>
      <h4>${t.name}</h4>
      <span class="team-member__role">${t.role}</span>
    </div>
  `).join("");

  // Event listener para cambiar foto
  grid.querySelectorAll(".team-photo-input").forEach((input) => {
    input.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const teamId = input.dataset.teamId;
      const photoEl = document.getElementById(`teamPhoto_${teamId}`);
      const reader = new FileReader();
      reader.onload = (ev) => {
        photoEl.style.backgroundImage = `url('${ev.target.result}')`;
        photoEl.style.backgroundSize = "cover";
        photoEl.style.backgroundPosition = "center";
        photoEl.innerHTML = ""; // Limpiar iniciales
      };
      reader.readAsDataURL(file);
    });
  });
}

/* ---------------------------------------------------------------------- */
/* FORMULARIO GENERAL DE COTIZACIÓN                                       */
/* ---------------------------------------------------------------------- */
function initQuoteForm() {
  const form = document.getElementById("quoteForm");
  if (!form) return;
  const status = document.getElementById("quoteFormStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form-status";

    const data = Object.fromEntries(new FormData(form).entries());
    const payload = {
      name: data.name.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      eventType: data.eventType,
      guests: Number(data.guests),
      comments: data.comments?.trim() || "",
    };

    try {
      quotes.create(payload);
      status.textContent = "¡Cotización enviada con éxito! Nuestro equipo te contactará a la brevedad.";
      status.classList.add("is-success");
      form.reset();
    } catch (err) {
      status.textContent = err.message || "Ocurrió un error al enviar la cotización.";
      status.classList.add("is-error");
    }
  });
}

/* ---------------------------------------------------------------------- */
/* CONTACTO / HORARIOS                                                    */
/* ---------------------------------------------------------------------- */
function renderContact() {
  const hours = document.getElementById("hoursTable");
  if (hours) {
    hours.innerHTML = OPENING_HOURS.map((h) => `<div class="hours-row"><span>${h.day}</span><strong>${h.hours}</strong></div>`).join("");
  }
  const mapFrame = document.getElementById("mapEmbed");
  if (mapFrame) {
    mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(BRAND.mapsQuery)}&z=14&output=embed`;
  }
  document.querySelectorAll("[data-brand-email]").forEach((el) => { el.textContent = BRAND.email; el.href = `mailto:${BRAND.email}`; });
  document.querySelectorAll("[data-brand-phone]").forEach((el) => { el.textContent = BRAND.phone; el.href = `tel:${BRAND.phone.replace(/\s/g, "")}`; });
  document.querySelectorAll("[data-brand-address]").forEach((el) => { el.textContent = BRAND.address; });
  document.querySelectorAll("[data-brand-instagram]").forEach((el) => { el.href = BRAND.instagram; });
}

/* ---------------------------------------------------------------------- */
/* FORMULARIO DE RESERVA (CREA REGISTRO CON ESTADO PENDIENTE)            */
/* ---------------------------------------------------------------------- */
function initReservationForm() {
  const form = document.getElementById("reservationForm");
  if (!form) return;

  const dateInput = form.querySelector("#resDate");
  const blockWrap = document.getElementById("blockOptions");
  const status = document.getElementById("formStatus");
  let selectedBlock = null;

  const today = new Date().toISOString().slice(0, 10);
  dateInput.min = today;

  function renderBlocks() {
    const date = dateInput.value;
    blockWrap.innerHTML = BIRTHDAY_BLOCKS.map((b) => {
      const available = date ? reservations.isBlockAvailable(date, b.id) : true;
      const selected = selectedBlock === b.id;
      return `<button type="button" class="block-option ${selected ? "is-selected" : ""} ${!available ? "is-disabled" : ""}"
        data-block="${b.id}" ${!available ? "disabled aria-disabled='true'" : ""}
        aria-pressed="${selected}">${b.label}${!available ? " · Ocupado" : ""}</button>`;
    }).join("");

    blockWrap.querySelectorAll(".block-option:not(.is-disabled)").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedBlock = btn.dataset.block;
        renderBlocks();
      });
    });
  }

  dateInput.addEventListener("change", () => { selectedBlock = null; renderBlocks(); });
  renderBlocks();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "form-status";

    if (!selectedBlock) {
      status.textContent = "Por favor selecciona un bloque horario disponible.";
      status.classList.add("is-error");
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const payload = {
      parentName: data.parentName.trim(),
      phone: data.phone.trim(),
      email: data.email.trim(),
      childName: data.childName.trim(),
      childAge: Number(data.childAge),
      guests: Number(data.guests),
      date: data.date,
      block: selectedBlock,
      observations: data.observations?.trim() || "",
      status: "pending", // Asegurar estado PENDIENTE
    };

    try {
      const reservation = reservations.create(payload);
      notifications.sendReservationEmails(reservation);
      status.textContent = "¡Listo! Tu reserva quedó registrada como PENDIENTE de confirmación. Aparecerá de inmediato en el panel admin.";
      status.classList.add("is-success");
      form.reset();
      selectedBlock = null;
      renderBlocks();
    } catch (err) {
      status.textContent = err.message;
      status.classList.add("is-error");
    }
  });
}

/* ---------------------------------------------------------------------- */
/* AÑO FOOTER + ICONOS ESTÁTICOS                                          */
/* ---------------------------------------------------------------------- */
function initStaticIcons() {
  document.querySelectorAll("[data-icon]").forEach((el) => {
    const name = el.dataset.icon;
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });
  const year = document.getElementById("footerYear");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------------------- */
/* INIT                                                                    */
/* ---------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initHero();
  renderAttractions();
  renderBirthdaySchedule();
  initPricingTabs();
  renderCafeteria();
  renderGallery();
  renderTeam();
  renderContact();
  initReservationForm();
  initQuoteForm();
  initStaticIcons();
  initScrollReveal();
});
