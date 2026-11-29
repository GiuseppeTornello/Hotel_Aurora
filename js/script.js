/* ==============================================
   HOTEL AURORA — JavaScript
   ============================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ── HEADER SCROLL ── */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ── NAV MOBILE ── */
  const navToggle = document.getElementById("nav-toggle");
  const siteNav   = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      siteNav.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (!navToggle.contains(e.target) && !siteNav.contains(e.target)) {
        siteNav.classList.remove("open");
      }
    });
  }

  /* ── ANNO FOOTER ── */
  document.querySelectorAll(".footer-year").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  /* ── FADE UP su scroll ── */
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".fade-up").forEach(el => fadeObserver.observe(el));

  /* ── FILTRO CAMERE ── */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cameraCards = document.querySelectorAll(".camera-card");

  if (filterBtns.length && cameraCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        cameraCards.forEach(card => {
          const show = filter === "all" || card.dataset.ospiti === filter;
          card.style.display = show ? "grid" : "none";
        });
      });
    });
  }

  /* ── MODAL CAMERE ── */
  const modalOverlay = document.getElementById("modal-overlay");
  const modalClose   = document.getElementById("modal-close");

  if (modalOverlay) {
    // Apertura modal cliccando su una camera card
    document.querySelectorAll(".camera-card").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.dataset.id;
        openModal(id);
      });
    });

    // Chiusura
    const closeModal = () => {
      modalOverlay.classList.remove("open");
      document.body.style.overflow = "";
    };

    if (modalClose) modalClose.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ── MENU TABS (ristorante) ── */
  const tabs     = document.querySelectorAll(".menu-tab");
  const sections = document.querySelectorAll(".menu-section");

  if (tabs.length) {
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        sections.forEach(s => s.classList.remove("active"));
        tab.classList.add("active");
        const target = document.getElementById("menu-" + tab.dataset.tab);
        if (target) target.classList.add("active");
      });
    });
  }

});

/* ── DATI CAMERE ── */
const camere = {
  "singola": {
    nome: "Camera Singola",
    img: "imm_hotel/camere/camera_singola.png",
    desc: "Accogliente e luminosa, affacciata sul giardino interno. Perfetta per chi viaggia da solo in cerca di comfort e riservatezza. Arredata con gusto in stile ligure contemporaneo.",
    prezzo: "€ 85",
    ospiti: 1,
    specs: [
      { icon: "📐", label: "Dimensioni", value: "18 m²" },
      { icon: "🛏️", label: "Letto", value: "Singolo" },
      { icon: "👤", label: "Ospiti", value: "1 persona" },
      { icon: "🏨", label: "Piano", value: "Accessibile con ascensore" },
      { icon: "🌅", label: "Vista", value: "Giardino" },
      { icon: "❄️", label: "Clima", value: "Aria condizionata" },
    ],
    amenities: ["Wi-Fi", "TV 43\"", "Minibar", "Cassaforte", "Doccia", "Asciugacapelli", "Cortesia Bagno"]
  },
  "doppia": {
    nome: "Camera Doppia",
    img: "imm_hotel/camere/camera_doppia.png",
    desc: "Due letti singoli spaziosi con vista sul mare. Ideale per amici o colleghi. Dotata di tutti i comfort moderni con un tocco di eleganza ligure.",
    prezzo: "€ 140",
    ospiti: 2,
    specs: [
      { icon: "📐", label: "Dimensioni", value: "22 m²" },
      { icon: "🛏️", label: "Letto", value: "2 Letti Singoli" },
      { icon: "👥", label: "Ospiti", value: "2 persone" },
      { icon: "🏨", label: "Piano", value: "Accessibile con ascensore" },
      { icon: "🌊", label: "Vista", value: "Vista mare parziale" },
      { icon: "❄️", label: "Clima", value: "Aria condizionata" },
    ],
    amenities: ["Wi-Fi", "TV 43\"", "Minibar", "Cassaforte", "Vasca o doccia", "Asciugacapelli", "Cortesia Bagno", "Balcone"]
  },
  "matrimoniale": {
    nome: "Camera Matrimoniale",
    img: "imm_hotel/camere/camera_matrimoniale.png",
    desc: "Romantica e spaziosa, con balcone affacciato sul mar Ligure. Il letto king size e le finiture pregiate la rendono la scelta ideale per coppie in cerca di lusso e intimità.",
    prezzo: "€ 165",
    ospiti: 2,
    specs: [
      { icon: "📐", label: "Dimensioni", value: "26 m²" },
      { icon: "🛏️", label: "Letto", value: "King Size" },
      { icon: "👥", label: "Ospiti", value: "2 persone" },
      { icon: "🏨", label: "Piano", value: "Accessibile con ascensore" },
      { icon: "🌊", label: "Vista", value: "Vista mare" },
      { icon: "❄️", label: "Clima", value: "Aria condizionata" },
    ],
    amenities: ["Wi-Fi", "TV 55\"", "Minibar", "Cassaforte", "Vasca idromassaggio", "Asciugacapelli", "Cortesia Bagno Premium", "Balcone vista mare"]
  },
  "suite": {
    nome: "Suite Vista Mare",
    img: "imm_hotel/camere/suite_vista_mare.png",
    desc: "La nostra camera più esclusiva. Un'ampia suite con zona living separata, vasca idromassaggio panoramica e terrazza privata affacciata direttamente sul Golfo. Un'esperienza indimenticabile.",
    prezzo: "€ 280",
    ospiti: 2,
    specs: [
      { icon: "📐", label: "Dimensioni", value: "52 m²" },
      { icon: "🛏️", label: "Letto", value: "King Size Premium" },
      { icon: "👥", label: "Ospiti", value: "2 persone" },
      { icon: "🏨", label: "Piano", value: "Accessibile con ascensore" },
      { icon: "🌊", label: "Vista", value: "Vista mare panoramica" },
      { icon: "❄️", label: "Clima", value: "Clima domotico" },
    ],
    amenities: ["Wi-Fi Fibra", "TV 65\"", "Minibar Premium", "Cassaforte", "Vasca Idromassaggio Panoramica", "Asciugacapelli Dyson", "Cortesia Hermès", "Terrazza Privata", "Zona Living", "Nespresso"]
  },
  "tripla": {
    nome: "Camera Tripla",
    img: "imm_hotel/camere/camera_tripla.png",
    desc: "Spaziosa e versatile, con un letto matrimoniale e un letto singolo aggiuntivo. Ottima per tre adulti o una coppia con bambino. Vista sul giardino mediterraneo.",
    prezzo: "€ 200",
    ospiti: 3,
    specs: [
      { icon: "📐", label: "Dimensioni", value: "30 m²" },
      { icon: "🛏️", label: "Letto", value: "1 Matrimoniale + 1 Singolo" },
      { icon: "👥", label: "Ospiti", value: "3 persone" },
      { icon: "🏨", label: "Piano", value: "Accessibile con ascensore" },
      { icon: "🌿", label: "Vista", value: "Giardino mediterraneo" },
      { icon: "❄️", label: "Clima", value: "Aria condizionata" },
    ],
    amenities: ["Wi-Fi", "TV 50\"", "Minibar", "Cassaforte", "Doccia & Vasca", "Asciugacapelli", "Cortesia Bagno", "Balcone"]
  },
  "familiare": {
    nome: "Camera Familiare",
    img: "imm_hotel/camere/camera_famigliare.png",
    desc: "Pensata per le famiglie, con ampi spazi e flessibilità di configurazione. Due camere comunicanti, ideali per genitori e bambini. Dotata di tutto il necessario per un soggiorno sereno.",
    prezzo: "€ 240",
    ospiti: 4,
    specs: [
      { icon: "📐", label: "Dimensioni", value: "44 m²" },
      { icon: "🛏️", label: "Letto", value: "1 Matrimoniale + 2 Singoli" },
      { icon: "👨‍👩‍👧‍👦", label: "Ospiti", value: "4 persone" },
      { icon: "🏨", label: "Piano", value: "Accessibile con ascensore" },
      { icon: "🌊", label: "Vista", value: "Vista mare laterale" },
      { icon: "❄️", label: "Clima", value: "Aria condizionata" },
    ],
    amenities: ["Wi-Fi", "TV 50\"", "Minibar", "Cassaforte", "2 Bagni", "Asciugacapelli", "Cortesia Bagno", "Balcone", "Camere comunicanti"]
  }
};

function openModal(id) {
  const camera = camere[id];
  if (!camera) return;

  const overlay = document.getElementById("modal-overlay");
  if (!overlay) return;

  // Popola il modal
  document.getElementById("modal-img").src = camera.img;
  document.getElementById("modal-img").alt = camera.nome;
  document.getElementById("modal-title").textContent = camera.nome;
  document.getElementById("modal-desc").textContent = camera.desc;
  document.getElementById("modal-price").textContent = camera.prezzo;

  // Specs
  const specsEl = document.getElementById("modal-specs");
  specsEl.innerHTML = camera.specs.map(s => `
    <div class="spec-item">
      <span class="spec-icon">${s.icon}</span>
      <div>
        <strong>${s.label}</strong>
        <span>${s.value}</span>
      </div>
    </div>
  `).join("");

  // Amenities
  const amenEl = document.getElementById("modal-amenities");
  amenEl.innerHTML = camera.amenities.map(a => `<span class="amenity-tag">${a}</span>`).join("");

  // Link prenotazione
  const bookBtn = document.getElementById("modal-book-btn");
  if (bookBtn) {
    bookBtn.href = `contatti.html?camera=${encodeURIComponent(camera.nome)}`;
  }

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
