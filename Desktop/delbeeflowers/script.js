/* ==========================================================================
   Delbee Flowers — script.js
   Vanilla JavaScript: rendering, gallery modal slider, animations
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   Data — branches & flower categories (16 Unsplash placeholder images)
   -------------------------------------------------------------------------- */

const BRANCHES = [
  { title: "Яармаг",           detail: "Номин Седар" },
  { title: "ХУД 19-р хороо",   detail: "АПУ баруун талд Номин агуулах" },
  { title: "БЗД 26-р хороо",   detail: "Энканто Оргил дэлгүүр дотор" },
  { title: "БЗД 43-р хороо",   detail: "Их Монгол төв" },
  { title: "БЗД 14-р хороо",   detail: "Централ Молл 1 давхар" },
  { title: "Багануур",         detail: "Номин супермаркет" },
];

// Helper to build a sized Unsplash URL from a photo id
const unsplash = (id, w = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORIES = [
  {
    key: "birthday",
    emoji: "💐",
    name: "Төрсөн өдөр",
    images: [
      unsplash("photo-1487530811176-3780de880c2d"),
      unsplash("photo-1468327768560-75b778cbb551"),
      unsplash("photo-1457089328109-e5d9bd499191"),
      unsplash("photo-1476209446441-5ad72f223207"),
    ],
  },
  {
    key: "love",
    emoji: "❤️",
    name: "Хайрын баглаа",
    images: [
      unsplash("photo-1526047932273-341f2a7631f9"),
      unsplash("photo-1520763185298-1b434c919102"),
      unsplash("photo-1496062031456-07b8f162a322"),
      unsplash("photo-1495231916356-a86217efff12"),
    ],
  },
  {
    key: "wedding",
    emoji: "🌷",
    name: "Хурим",
    images: [
      unsplash("photo-1465495976277-4387d4b0b4c6"),
      unsplash("photo-1519225421980-715cb0215aed"),
      unsplash("photo-1511285560929-80b456fea0bc"),
      unsplash("photo-1522673607200-164d1b6ce486"),
    ],
  },
  {
    key: "gift",
    emoji: "🎁",
    name: "Онцгой бэлэг",
    images: [
      unsplash("photo-1549465220-1a8b9238cd48"),
      unsplash("photo-1513201099705-a9746e1e201f"),
      unsplash("photo-1494972308805-463bc619d34e"),
      unsplash("photo-1502977249166-824b3a8a4d6d"),
    ],
  },
];

// Fallback image if a placeholder fails to load
const FALLBACK_IMAGE = unsplash("photo-1526047932273-341f2a7631f9");

/* --------------------------------------------------------------------------
   Promotions — EDIT HERE ✏️
   The banner below the navigation bar is generated entirely from this
   array. The site shows the promotion whose date range includes today;
   no HTML changes are ever needed.

   Fields:
     enabled          true/false — turn a promotion on or off
     title            main heading (emoji welcome)
     subtitle         supporting line
     discount         badge text, e.g. "20%" (shown as "20% OFF"); "" hides it
     event            small label above the title
     startDate        "YYYY-MM-DD" — first day of the promotion
     endDate          "YYYY-MM-DD" — last day (inclusive, ends 23:59:59)
     buttonText       call-to-action label
     buttonLink       where the button goes (e.g. "#gallery" smooth-scrolls)
     backgroundImage  banner photo URL
     themeColor       accent color for gradient, badge and countdown
   -------------------------------------------------------------------------- */

const PROMOTIONS = [
  {
    enabled: true,
    title: "🌞 Зуны онцгой хямдрал",
    subtitle: "Сонгосон цэцгийн баглаанууд 15% хүртэл хямдралтай.",
    discount: "15%",
    event: "Зуны урамшуулал",
    startDate: "2026-06-25",
    endDate: "2026-07-08",
    buttonText: "Одоо үзэх",
    buttonLink: "#gallery",
    backgroundImage: unsplash("photo-1487530811176-3780de880c2d", 1600),
    themeColor: "#e8a8b8",
  },
  {
    enabled: true,
    title: "🎉 Наадмын баярын хямдрал",
    subtitle: "Бүх цэцгийн баглаа 20% хүртэл хямдралтай.",
    discount: "20%",
    event: "Наадмын баяр",
    startDate: "2026-07-10",
    endDate: "2026-07-15",
    buttonText: "Одоо үзэх",
    buttonLink: "#gallery",
    backgroundImage: unsplash("photo-1476209446441-5ad72f223207", 1600),
    themeColor: "#d9a441",
  },
  {
    enabled: true,
    title: "🎄 Шинэ жилийн урамшуулал",
    subtitle: "Баярын баглаа, бэлэгний багц 25% хүртэл хямдралтай.",
    discount: "25%",
    event: "Шинэ жил",
    startDate: "2026-12-20",
    endDate: "2026-12-31",
    buttonText: "Одоо үзэх",
    buttonLink: "#gallery",
    backgroundImage: unsplash("photo-1495231916356-a86217efff12", 1600),
    themeColor: "#7aa3d4",
  },
  {
    enabled: true,
    title: "💝 Хайрлагчдын өдрийн бэлэг",
    subtitle: "Хайртай хүндээ зориулсан баглаанууд 20% хямдралтай.",
    discount: "20%",
    event: "Валентины баяр",
    startDate: "2027-02-07",
    endDate: "2027-02-14",
    buttonText: "Одоо үзэх",
    buttonLink: "#gallery",
    backgroundImage: unsplash("photo-1494972308805-463bc619d34e", 1600),
    themeColor: "#d4708c",
  },
  {
    enabled: true,
    title: "🌷 Мартын 8-ны мэндчилгээ",
    subtitle: "Эмэгтэйчүүдийн баярын баглаанууд 30% хүртэл хямдралтай.",
    discount: "30%",
    event: "Олон улсын эмэгтэйчүүдийн өдөр",
    startDate: "2027-03-01",
    endDate: "2027-03-08",
    buttonText: "Одоо үзэх",
    buttonLink: "#gallery",
    backgroundImage: unsplash("photo-1520763185298-1b434c919102", 1600),
    themeColor: "#e8a8b8",
  },
  {
    enabled: true,
    title: "💐 Эх үрсийн баярын хямдрал",
    subtitle: "Ээждээ зориулах баглаанууд 15% хямдралтай.",
    discount: "15%",
    event: "Эх үрсийн баяр",
    startDate: "2027-05-25",
    endDate: "2027-06-01",
    buttonText: "Одоо үзэх",
    buttonLink: "#gallery",
    backgroundImage: unsplash("photo-1526047932273-341f2a7631f9", 1600),
    themeColor: "#d4708c",
  },
];

// Text shown once a promotion's countdown reaches zero
const PROMO_ENDED = {
  title: "🎉 Хямдрал дууссан.",
  subtitle: "Манай шинэ урамшууллыг хүлээн аваарай.",
};

// How many days an ended promotion keeps showing its "ended" banner
const PROMO_GRACE_DAYS = 2;
const PROMO_STORAGE_KEY = "delbee-promo-dismissed";

/* --------------------------------------------------------------------------
   Promotional banner — generated from the PROMOTIONS array above
   -------------------------------------------------------------------------- */

let promoTimer = null; // countdown interval handle

// Unique id per promotion, used to remember dismissal in localStorage
function promoId(promo) {
  return `${promo.event}-${promo.endDate}`;
}

// Parse "YYYY-MM-DD" in local time (avoids UTC timezone surprises)
function parsePromoDate(str, endOfDay = false) {
  const [y, m, d] = str.split("-").map(Number);
  return endOfDay
    ? new Date(y, m - 1, d, 23, 59, 59)
    : new Date(y, m - 1, d);
}

/**
 * Pick which promotion to display today:
 *  1. a promotion whose date range includes today  -> live banner
 *  2. otherwise, one that ended in the last PROMO_GRACE_DAYS -> "ended" banner
 */
function pickPromotion() {
  const now = new Date();

  const active = PROMOTIONS.find(
    (p) =>
      p.enabled &&
      now >= parsePromoDate(p.startDate) &&
      now <= parsePromoDate(p.endDate, true)
  );
  if (active) return { promo: active, expired: false };

  const graceMs = PROMO_GRACE_DAYS * 24 * 60 * 60 * 1000;
  const recentlyEnded = PROMOTIONS.filter(
    (p) =>
      p.enabled &&
      now > parsePromoDate(p.endDate, true) &&
      now - parsePromoDate(p.endDate, true) < graceMs
  ).sort((a, b) => parsePromoDate(b.endDate) - parsePromoDate(a.endDate))[0];

  return recentlyEnded ? { promo: recentlyEnded, expired: true } : null;
}

// Build and insert the banner DOM for one promotion
function buildPromoBanner(promo, expired) {
  const slot = document.getElementById("promoSlot");
  const dates = `${promo.startDate.replaceAll("-", ".")} - ${promo.endDate.replaceAll("-", ".")}`;

  slot.innerHTML = `
    <section class="promo" role="region" aria-label="Урамшуулал"
             style="--promo-theme:${promo.themeColor}; background-image:url('${promo.backgroundImage}')">
      <div class="promo__overlay" aria-hidden="true"></div>
      <div class="promo__petals" aria-hidden="true"><span>🌸</span><span>🌷</span><span>💮</span><span>🌸</span></div>

      ${promo.discount && !expired
        ? `<span class="promo__badge">${promo.discount} OFF</span>`
        : ""}
      <button class="promo__close" id="promoClose" aria-label="Урамшуулал хаах">✕</button>

      <div class="promo__content">
        <p class="promo__event">${promo.event}</p>
        <h2 class="promo__title" id="promoTitle">${expired ? PROMO_ENDED.title : promo.title}</h2>
        <p class="promo__subtitle" id="promoSubtitle">${expired ? PROMO_ENDED.subtitle : promo.subtitle}</p>

        ${!expired
          ? `<div class="promo__countdown" id="promoCountdown">
               <div class="promo__cell"><b id="pcDays">0</b><small>Өдөр</small></div>
               <div class="promo__cell"><b id="pcHours">0</b><small>Цаг</small></div>
               <div class="promo__cell"><b id="pcMins">0</b><small>Минут</small></div>
               <div class="promo__cell"><b id="pcSecs">0</b><small>Секунд</small></div>
             </div>`
          : ""}

        <a class="btn btn--primary" href="${promo.buttonLink}">${promo.buttonText}</a>
        <p class="promo__dates">🗓 ${dates}</p>
      </div>
    </section>`;

  slot.classList.add("promo-slot--active");

  // Manual close — remembered until a *different* promotion starts
  document.getElementById("promoClose").addEventListener("click", () => {
    localStorage.setItem(PROMO_STORAGE_KEY, promoId(promo));
    const banner = slot.querySelector(".promo");
    banner.classList.add("promo--closing");
    setTimeout(() => {
      slot.innerHTML = "";
      slot.classList.remove("promo-slot--active");
      if (promoTimer) clearInterval(promoTimer);
    }, 450);
  });
}

// Switch a live banner to its "promotion ended" state
function expirePromoBanner() {
  if (promoTimer) clearInterval(promoTimer);
  const countdown = document.getElementById("promoCountdown");
  const badge = document.querySelector(".promo__badge");
  if (countdown) countdown.remove();      // hide the countdown
  if (badge) badge.remove();              // discount no longer applies
  document.getElementById("promoTitle").textContent = PROMO_ENDED.title;
  document.getElementById("promoSubtitle").textContent = PROMO_ENDED.subtitle;
}

// Live countdown to the promotion's last second
function startPromoCountdown(promo) {
  const end = parsePromoDate(promo.endDate, true);

  const tick = () => {
    const left = end - new Date();
    if (left <= 0) {
      expirePromoBanner();
      return;
    }
    document.getElementById("pcDays").textContent  = Math.floor(left / 86400000);
    document.getElementById("pcHours").textContent = Math.floor(left / 3600000) % 24;
    document.getElementById("pcMins").textContent  = Math.floor(left / 60000) % 60;
    document.getElementById("pcSecs").textContent  = Math.floor(left / 1000) % 60;
  };

  tick(); // paint immediately, then every second
  promoTimer = setInterval(tick, 1000);
}

function renderPromotion() {
  const pick = pickPromotion();
  if (!pick) return; // no promotion today — the slot stays empty

  // Respect a manual dismissal of this same promotion
  if (localStorage.getItem(PROMO_STORAGE_KEY) === promoId(pick.promo)) return;

  buildPromoBanner(pick.promo, pick.expired);
  if (!pick.expired) startPromoCountdown(pick.promo);
}

/* --------------------------------------------------------------------------
   Loading screen — hide once the page has loaded
   -------------------------------------------------------------------------- */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  // Keep the bloom visible for a beat so it doesn't flash away
  setTimeout(() => loader.classList.add("loader--hidden"), 500);
});

/* --------------------------------------------------------------------------
   Render: branch cards
   -------------------------------------------------------------------------- */

function renderBranches() {
  const grid = document.getElementById("branchesGrid");
  grid.innerHTML = BRANCHES.map(
    (b) => `
    <article class="branch-card reveal">
      <span class="branch-card__pin" aria-hidden="true">📍</span>
      <h3>${b.title}</h3>
      <p>${b.detail}</p>
    </article>`
  ).join("");
}

/* --------------------------------------------------------------------------
   Render: category cards
   -------------------------------------------------------------------------- */

function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  grid.innerHTML = CATEGORIES.map(
    (cat) => `
    <button class="category-card reveal" data-category="${cat.key}"
            aria-label="${cat.name} — галерей нээх">
      <img src="${cat.images[0]}" alt="${cat.name} баглааны зураг" loading="lazy"
           onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" />
      <span class="category-card__veil" aria-hidden="true"></span>
      <span class="category-card__label">
        <span class="emoji" aria-hidden="true">${cat.emoji}</span>
        <h3>${cat.name}</h3>
        <small>Галерей үзэх →</small>
      </span>
    </button>`
  ).join("");

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (card) openModal(card.dataset.category, 0);
  });
}

/* --------------------------------------------------------------------------
   Render: filter buttons + thumbnail gallery
   -------------------------------------------------------------------------- */

function renderGallery() {
  const filters = document.getElementById("galleryFilters");
  const grid = document.getElementById("galleryGrid");

  // "All" button + one per category
  const buttons = [{ key: "all", name: "Бүгд" }, ...CATEGORIES];
  filters.innerHTML = buttons
    .map(
      (b, i) => `
      <button class="filter-btn ${i === 0 ? "filter-btn--active" : ""}"
              data-filter="${b.key}" role="tab"
              aria-selected="${i === 0}">${b.name}</button>`
    )
    .join("");

  // 16 thumbnails, tagged with category + index
  grid.innerHTML = CATEGORIES.map((cat) =>
    cat.images
      .map(
        (src, i) => `
        <button class="gallery-item reveal" data-category="${cat.key}" data-index="${i}"
                aria-label="${cat.name} — зураг ${i + 1} томруулж үзэх">
          <img src="${src.replace("w=1000", "w=600")}" alt="${cat.name} баглаа ${i + 1}"
               loading="lazy"
               onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" />
        </button>`
      )
      .join("")
  ).join("");

  // Filtering with a scale/fade animation
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    filters.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.toggle("filter-btn--active", b === btn);
      b.setAttribute("aria-selected", b === btn);
    });

    const filter = btn.dataset.filter;
    grid.querySelectorAll(".gallery-item").forEach((item) => {
      const show = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("gallery-item--hidden", !show);
    });
  });

  // Clicking a thumbnail opens the modal at that exact image
  grid.addEventListener("click", (e) => {
    const item = e.target.closest(".gallery-item");
    if (item) openModal(item.dataset.category, Number(item.dataset.index));
  });
}

/* --------------------------------------------------------------------------
   Fullscreen modal slider
   -------------------------------------------------------------------------- */

const modal = document.getElementById("galleryModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCounter = document.getElementById("modalCounter");

let activeCategory = null; // category object currently shown
let activeIndex = 0;       // index of the visible slide

function openModal(categoryKey, index) {
  activeCategory = CATEGORIES.find((c) => c.key === categoryKey);
  if (!activeCategory) return;

  activeIndex = index;
  modal.hidden = false;
  document.body.classList.add("no-scroll");

  // Let the browser paint the hidden->visible change before fading in
  requestAnimationFrame(() => modal.classList.add("modal--open"));

  modalTitle.textContent = `${activeCategory.emoji} ${activeCategory.name}`;
  showSlide(activeIndex, true);
}

function closeModal() {
  modal.classList.remove("modal--open");
  document.body.classList.remove("no-scroll");
  // Wait for the fade-out transition before fully hiding
  setTimeout(() => {
    modal.hidden = true;
  }, 350);
}

function showSlide(index, instant = false) {
  const images = activeCategory.images;
  // Wrap around at both ends
  activeIndex = (index + images.length) % images.length;

  const swap = () => {
    modalImage.src = images[activeIndex];
    modalImage.alt = `${activeCategory.name} — баглаа ${activeIndex + 1}`;
    modalCounter.textContent = `${activeIndex + 1} / ${images.length}`;
    modalImage.classList.remove("modal__image--fading");
  };

  if (instant) {
    swap();
  } else {
    // Fade out, swap the image, fade back in
    modalImage.classList.add("modal__image--fading");
    setTimeout(swap, 250);
  }
}

// Prev / next buttons
document.getElementById("modalPrev").addEventListener("click", () => showSlide(activeIndex - 1));
document.getElementById("modalNext").addEventListener("click", () => showSlide(activeIndex + 1));

// Close via ✕ button or backdrop click
modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) closeModal();
});

// Keyboard support: arrows to navigate, ESC to close
document.addEventListener("keydown", (e) => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") showSlide(activeIndex - 1);
  if (e.key === "ArrowRight") showSlide(activeIndex + 1);
});

// Swipe support on touch devices
let touchStartX = 0;
modal.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

modal.addEventListener("touchend", (e) => {
  const deltaX = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(deltaX) < 50) return;         // ignore small taps
  showSlide(deltaX > 0 ? activeIndex - 1 : activeIndex + 1);
}, { passive: true });

// If a slide fails to load, fall back to a known-good image
// (skip the initial empty src, which also fires an error event)
modalImage.addEventListener("error", () => {
  if (modalImage.getAttribute("src") && modalImage.src !== FALLBACK_IMAGE) {
    modalImage.src = FALLBACK_IMAGE;
  }
});

/* --------------------------------------------------------------------------
   Sticky nav, mobile menu, active link highlighting
   -------------------------------------------------------------------------- */

const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  const scrolled = window.scrollY > 40;
  nav.classList.toggle("nav--scrolled", scrolled);
  backToTop.classList.toggle("fab--visible", window.scrollY > 500);
}, { passive: true });

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("nav__menu--open");
  navToggle.classList.toggle("nav__toggle--open", open);
  navToggle.setAttribute("aria-expanded", open);
});

// Close the mobile menu after choosing a link
navMenu.addEventListener("click", (e) => {
  if (e.target.classList.contains("nav__link")) {
    navMenu.classList.remove("nav__menu--open");
    navToggle.classList.remove("nav__toggle--open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

// Highlight the nav link of the section currently in view
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll(".nav__link").forEach((link) => {
        link.classList.toggle(
          "nav__link--active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-45% 0px -45% 0px" }
);

document.querySelectorAll("main section[id]").forEach((s) => sectionObserver.observe(s));

// Back-to-top button
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* --------------------------------------------------------------------------
   Scroll-reveal animations (fade in / slide up)
   -------------------------------------------------------------------------- */

function observeReveals() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, ) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el, i) => {
    // Small stagger so grids cascade in elegantly
    el.style.transitionDelay = `${(i % 4) * 90}ms`;
    revealObserver.observe(el);
  });
}

/* --------------------------------------------------------------------------
   Init
   -------------------------------------------------------------------------- */

renderPromotion();
renderBranches();
renderCategories();
renderGallery();
observeReveals();
