/* ============================================================
   TradeMart — Core Application Module
   Global functionality, navigation, and shared utilities
   ============================================================ */

const TM = {
  /* ---- Initialization ---- */
  init() {
    this.initHeader();
    this.initMobileMenu();
    this.initScrollReveal();
    this.initCounters();
    this.initAccordions();
    this.initDropdowns();
    this.initTooltips();
    this.initSmoothScroll();
    this.initSearchBar();
    this.initTabs();
    document.body.classList.add('page-enter');
  },

  /* ---- SVG Icons ---- */
  icons: {
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
    menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>',
    close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    chevronDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
    chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>',
    chevronLeft: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 18-6-6 6-6"/></svg>',
    arrowRight: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>',
    arrowUpRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17L17 7M7 7h10v10"/></svg>',
    heart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartFilled: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    eye: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>',
    star: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    starEmpty: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>',
    verified: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#00C853"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke="#00C853" stroke-width="1.5" fill="none"/><path d="M9 12l2 2 4-4" stroke="#00C853" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    filter: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>',
    grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    list: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    cart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
    bell: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    user: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    settings: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    package: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16.5 9.4-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    inbox: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>',
    barChart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
    messageSquare: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    fileText: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>',
    home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    dollarSign: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    trendingUp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
    trendingDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>',
    plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    edit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    upload: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    mapPin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    calendar: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    globe: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    award: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
    logOut: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    externalLink: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    image: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
    play: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
    moreVertical: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></svg>',
    zap: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
  },

  /* Get icon HTML */
  icon(name, cls = '') {
    return `<span class="icon ${cls}">${this.icons[name] || ''}</span>`;
  },

  /* ---- Header Scroll Effect ---- */
  initHeader() {
    const header = document.querySelector('.main-header');
    if (!header) return;
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = scrollY;
    }, { passive: true });
  },

  /* ---- Mobile Menu ---- */
  initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const menu = document.querySelector('.nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
      toggle.classList.toggle('active');
      document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });

    // Close on link click
    menu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
        toggle.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  },

  /* ---- Scroll Reveal ---- */
  initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(el => observer.observe(el));
  },

  /* ---- Animated Counters ---- */
  initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  },

  animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 2000;
    const start = performance.now();

    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.floor(eased * target);
      el.textContent = prefix + current.toLocaleString('en-IN') + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  },

  /* ---- Accordions ---- */
  initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.accordion-item');
        const body = item.querySelector('.accordion-body');
        const inner = body.querySelector('.accordion-body-inner');
        const isActive = item.classList.contains('active');

        // Close others in same group
        const group = item.closest('.accordion-group');
        if (group) {
          group.querySelectorAll('.accordion-item.active').forEach(activeItem => {
            if (activeItem !== item) {
              activeItem.classList.remove('active');
              activeItem.querySelector('.accordion-body').style.maxHeight = '0';
            }
          });
        }

        item.classList.toggle('active');
        body.style.maxHeight = isActive ? '0' : inner.scrollHeight + 'px';
      });
    });
  },

  /* ---- Dropdowns ---- */
  initDropdowns() {
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown-trigger')) {
        document.querySelectorAll('.dropdown-content.active').forEach(d => d.classList.remove('active'));
      }
    });

    document.querySelectorAll('.dropdown-trigger').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const dropdown = trigger.nextElementSibling;
        if (dropdown) dropdown.classList.toggle('active');
      });
    });
  },

  /* ---- Tooltips ---- */
  initTooltips() {
    // CSS-only tooltips using data-tooltip attribute — no JS needed
  },

  /* ---- Smooth Scroll ---- */
  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  },

  /* ---- Search Bar ---- */
  initSearchBar() {
    const searchInputs = document.querySelectorAll('.search-autocomplete');
    searchInputs.forEach(input => {
      const dropdown = input.closest('.search-wrapper')?.querySelector('.search-suggestions');
      if (!dropdown) return;

      input.addEventListener('focus', () => {
        dropdown.classList.add('active');
      });

      input.addEventListener('blur', () => {
        setTimeout(() => dropdown.classList.remove('active'), 200);
      });

      input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 1) {
          dropdown.classList.remove('active');
          return;
        }
        dropdown.classList.add('active');
        // Filter suggestions - handled per page
      });
    });
  },

  /* ---- Tabs ---- */
  initTabs() {
    document.querySelectorAll('.tabs').forEach(tabGroup => {
      const tabs = tabGroup.querySelectorAll('.tab');
      const panels = tabGroup.closest('.tab-container')?.querySelectorAll('.tab-panel');

      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          if (panels) {
            panels.forEach(p => p.classList.remove('active'));
            if (panels[i]) panels[i].classList.add('active');
          }
        });
      });
    });
  },

  /* ---- Toast Notifications ---- */
  showToast(message, type = 'info', duration = 4000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type] || icons.info}</span>
      <span class="toast-message">${message}</span>
      <span class="toast-close" onclick="this.closest('.toast').remove()">×</span>
    `;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  /* ---- Modal Helpers ---- */
  openModal(id) {
    const overlay = document.getElementById(id + '-overlay');
    const modal = document.getElementById(id);
    if (overlay) overlay.classList.add('active');
    if (modal) modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeModal(id) {
    const overlay = document.getElementById(id + '-overlay');
    const modal = document.getElementById(id);
    if (overlay) overlay.classList.remove('active');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  },

  /* ---- Rating Stars HTML ---- */
  ratingStars(rating, count = 0) {
    let html = '<span class="rating">';
    for (let i = 1; i <= 5; i++) {
      html += i <= Math.floor(rating) ? this.icons.star : this.icons.starEmpty;
    }
    html += `<span class="rating-value">${rating}</span>`;
    if (count) html += `<span class="rating-count">(${count})</span>`;
    html += '</span>';
    return html;
  },

  /* ---- Format Currency (INR) ---- */
  formatPrice(amount) {
    if (amount >= 10000000) return '₹' + (amount / 10000000).toFixed(1) + ' Cr';
    if (amount >= 100000) return '₹' + (amount / 100000).toFixed(1) + 'L';
    return '₹' + amount.toLocaleString('en-IN');
  },

  /* ---- Condition Badge ---- */
  conditionBadge(condition) {
    const map = {
      'new': '<span class="badge badge-success">New</span>',
      'excess': '<span class="badge badge-accent">Excess Stock</span>',
      'dead-stock': '<span class="badge badge-dead-stock">Dead Stock</span>',
    };
    return map[condition] || '';
  },

  /* ---- Product Card HTML Generator ---- */
  productCardHTML(product) {
    return `
      <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
        <div class="product-image">
          <div style="width:100%;height:100%;background:linear-gradient(135deg,${this.getCategoryColor(product.categoryId)}15,${this.getCategoryColor(product.categoryId)}08);display:flex;align-items:center;justify-content:center;font-size:48px">
            ${this.getCategoryIcon(product.categoryId)}
          </div>
          <div class="product-badges">
            ${this.conditionBadge(product.condition)}
            ${product.discount >= 40 ? '<span class="badge badge-danger">Hot Deal</span>' : ''}
          </div>
          <div class="product-actions-overlay">
            <button class="action-btn" data-tooltip="Save" onclick="event.stopPropagation();TM.showToast('Product saved!','success')">${this.icons.heart}</button>
            <button class="action-btn" data-tooltip="Quick View" onclick="event.stopPropagation()">${this.icons.eye}</button>
          </div>
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-supplier">
            ${product.supplier.name}
            ${product.supplier.verified ? this.icons.verified : ''}
          </div>
          <div class="product-pricing">
            <span class="product-price">${this.formatPrice(product.price)}</span>
            <span class="product-mrp">${this.formatPrice(product.mrp)}</span>
            <span class="product-discount">${product.discount}% off</span>
          </div>
          <div class="product-meta">
            <span class="product-moq">${this.icon('package')} MOQ: ${product.moq.toLocaleString()} ${product.unit}</span>
            <span>${product.available.toLocaleString()} available</span>
          </div>
        </div>
      </div>
    `;
  },

  getCategoryColor(id) {
    const cat = TM_DATA.categories.find(c => c.id === id);
    return cat ? cat.color : '#8896A6';
  },

  getCategoryIcon(id) {
    const cat = TM_DATA.categories.find(c => c.id === id);
    return cat ? cat.icon : '📦';
  },

  /* ---- Navigation HTML Generator ---- */
  getHeaderHTML(options = {}) {
    const { dark = false, activePage = '' } = options;
    return `
    <header class="main-header ${dark ? 'header-dark' : ''}" id="main-header">
      <div class="header-inner">
        <a href="index.html" class="logo">
          <div class="logo-icon">T</div>
          <div class="logo-text">Trade<span>Mart</span></div>
        </a>

        <nav class="nav-menu" id="nav-menu">
          <a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a>
          <a href="marketplace.html" class="nav-link ${activePage === 'marketplace' ? 'active' : ''}">Marketplace</a>
          <a href="categories.html" class="nav-link ${activePage === 'categories' ? 'active' : ''}">Categories</a>
          <div class="nav-dropdown">
            <a href="#" class="nav-link">Resources ${this.icons.chevronDown}</a>
            <div class="dropdown-menu">
              <a href="about.html" class="dropdown-item"><span class="dropdown-icon">🏢</span> About TradeMart</a>
              <a href="how-it-works.html" class="dropdown-item"><span class="dropdown-icon">⚡</span> How It Works</a>
              <a href="blog.html" class="dropdown-item"><span class="dropdown-icon">📰</span> Blog & Insights</a>
              <a href="membership.html" class="dropdown-item"><span class="dropdown-icon">💎</span> Membership</a>
              <a href="faq.html" class="dropdown-item"><span class="dropdown-icon">❓</span> FAQs</a>
              <a href="contact.html" class="dropdown-item"><span class="dropdown-icon">📞</span> Contact</a>
            </div>
          </div>
        </nav>

        <div class="nav-actions">
          <a href="auth/login.html" class="btn btn-ghost btn-sm hide-mobile">Log In</a>
          <a href="auth/register-seller.html" class="btn btn-primary btn-sm">Start Selling</a>
          <button class="mobile-toggle" id="mobile-toggle" aria-label="Menu">
            <span></span>
          </button>
        </div>
      </div>
    </header>`;
  },

  getFooterHTML() {
    return `
    <footer class="main-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="logo">
              <div class="logo-icon">T</div>
              <div class="logo-text">Trade<span>Mart</span></div>
            </a>
            <p>India's premier B2B marketplace for excess inventory, dead stock, and bulk products. Connecting manufacturers with verified business buyers.</p>
            <div class="footer-socials">
              <a href="#" class="footer-social-link" aria-label="LinkedIn">in</a>
              <a href="#" class="footer-social-link" aria-label="Twitter">𝕏</a>
              <a href="#" class="footer-social-link" aria-label="Facebook">f</a>
              <a href="#" class="footer-social-link" aria-label="Instagram">📷</a>
            </div>
          </div>
          <div class="footer-column">
            <h4>Platform</h4>
            <nav class="footer-links">
              <a href="marketplace.html" class="footer-link">Marketplace</a>
              <a href="categories.html" class="footer-link">Categories</a>
              <a href="membership.html" class="footer-link">Membership Plans</a>
              <a href="how-it-works.html" class="footer-link">How It Works</a>
              <a href="auth/register-seller.html" class="footer-link">Become a Seller</a>
            </nav>
          </div>
          <div class="footer-column">
            <h4>Company</h4>
            <nav class="footer-links">
              <a href="about.html" class="footer-link">About Us</a>
              <a href="blog.html" class="footer-link">Blog & Insights</a>
              <a href="contact.html" class="footer-link">Contact Us</a>
              <a href="faq.html" class="footer-link">FAQs</a>
              <a href="#" class="footer-link">Careers</a>
            </nav>
          </div>
          <div class="footer-column">
            <h4>Legal</h4>
            <nav class="footer-links">
              <a href="privacy.html" class="footer-link">Privacy Policy</a>
              <a href="terms.html" class="footer-link">Terms of Service</a>
              <a href="#" class="footer-link">Refund Policy</a>
              <a href="#" class="footer-link">Cookie Policy</a>
              <a href="#" class="footer-link">Compliance</a>
            </nav>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 TradeMart. All rights reserved. Made with 🧡 in India.</p>
          <p>CIN: U74999GJ2024PTC123456 | GSTIN: 24AACCT1234F1Z5</p>
        </div>
      </div>
    </footer>`;
  },
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => TM.init());
