/* Navid Group | Silver Floating Portal v1.0
   Adds a small accessible link to Navid Group on every page.
   Does not change navigation, document layout or page styles.
*/
(function () {
  'use strict';
  const LINK = 'https://alirezakhani91.github.io/Navid-Group/';
  const ID = 'ng-silver-portal';
  function mount() {
    if (!document.body || document.getElementById(ID)) return;
    if (!document.getElementById('ng-silver-portal-style')) {
      const style = document.createElement('style');
      style.id = 'ng-silver-portal-style';
      style.textContent = `
#ng-silver-portal {all:initial; box-sizing:border-box; position:fixed !important; inset:auto 22px 25px auto !important; z-index:890 !important; display:flex !important; align-items:center !important; justify-content:center !important; width:92px !important; height:92px !important; margin:0 !important; padding:0 !important; cursor:pointer !important; text-decoration:none !important; isolation:isolate; -webkit-tap-highlight-color:transparent;}
#ng-silver-portal *,#ng-silver-portal *::before,#ng-silver-portal *::after {box-sizing:border-box;}
#ng-silver-portal .ngp-visual {position:relative; display:block; width:100%; height:100%; filter:drop-shadow(0 6px 17px rgba(0,0,0,.30)); transition:filter .4s ease,transform .65s cubic-bezier(.18,.8,.2,1); transform:translateZ(0);}
#ng-silver-portal .ngp-visual::before {content:'';position:absolute;inset:7.4%;border:1px solid rgba(224,231,239,.32);border-radius:50%;opacity:0;z-index:-1;transform:scale(.9);transition:transform .6s ease,opacity .6s ease;box-shadow:0 0 18px rgba(190,209,221,.20);}
#ng-silver-portal .ngp-photo {display:block !important; width:100% !important; height:100% !important; object-fit:contain !important; max-width:none !important; border:0 !important; border-radius:0 !important; pointer-events:none !important; filter:none !important; opacity:1 !important; transform:none !important;}
#ng-silver-portal .ngp-hint {position:absolute;right:calc(100% - 1px);top:50%;transform:translate(9px,-50%) scale(.965);transform-origin:right center;display:flex;flex-direction:column;gap:4px;min-width:170px;padding:15px 19px 14px;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.75,.25,1),visibility .35s; background:linear-gradient(135deg,rgba(18,20,24,.96),rgba(38,42,49,.97));border:1px solid rgba(226,231,238,.23);border-radius:3px;box-shadow:0 12px 30px rgba(0,0,0,.26);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);font-family:Arial,Helvetica,sans-serif !important;text-align:left !important;white-space:nowrap;}
#ng-silver-portal .ngp-kicker {font-size:9px !important;line-height:1.3 !important;letter-spacing:.18em !important;font-weight:600 !important;color:#a8b1be !important;text-transform:uppercase !important;}
#ng-silver-portal .ngp-name {font-size:16px !important;line-height:1.2 !important;letter-spacing:.01em !important;font-weight:500 !important;color:#f6f7fa !important;}
#ng-silver-portal .ngp-hint::after {content:'↗';position:absolute;top:19px;right:15px;font:16px/1 Arial,sans-serif;color:#cdd4dc;}
#ng-silver-portal:hover .ngp-visual,#ng-silver-portal:focus-visible .ngp-visual {transform:scale(1.09) rotate(-4deg);filter:drop-shadow(0 5px 22px rgba(195,206,221,.32));}
#ng-silver-portal:hover .ngp-visual::before,#ng-silver-portal:focus-visible .ngp-visual::before {opacity:1;transform:scale(1.17);}
#ng-silver-portal:hover .ngp-hint,#ng-silver-portal:focus-visible .ngp-hint {opacity:1;visibility:visible;transform:translate(-2px,-50%) scale(1);}
#ng-silver-portal:focus-visible {outline:2px solid #d8dde6 !important;outline-offset:3px;border-radius:50%;}
@media(max-width:760px){#ng-silver-portal {width:70px !important;height:70px !important;right:9px !important;bottom:max(10px,env(safe-area-inset-bottom,0px)) !important;}#ng-silver-portal .ngp-hint {display:none !important;}}
@media(max-width:400px){#ng-silver-portal{width:63px !important;height:63px !important;right:5px !important;}}
@media(prefers-reduced-motion:reduce){#ng-silver-portal *,#ng-silver-portal *::before,#ng-silver-portal *::after {transition:none !important;animation:none !important;}}
      `;
      document.head.appendChild(style);
    }
    const a = document.createElement('a');
    a.id = ID;
    a.href = LINK;
    a.setAttribute('aria-label', 'Visit Navid Group — explore both businesses');
    a.title = 'Visit Navid Group';
    a.innerHTML = `<span class="ngp-visual" aria-hidden="true"><img class="ngp-photo" src="navid-group-silver-badge.png" alt="" width="440" height="440" draggable="false"></span><span class="ngp-hint" aria-hidden="true"><span class="ngp-kicker">Explore our group</span><span class="ngp-name">Navid Group</span></span>`;
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
  window.addEventListener('pageshow', mount);
})();

(() => {
  document.documentElement.classList.add('has-js');
  const header = document.querySelector('.site-header');
  const body = document.body;
  const desktopNav = document.querySelector('.desktop-nav');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  const isDesktop = () => window.matchMedia('(min-width: 851px)').matches;

  // Mobile menu
  if (toggle && menu) {
    const closeMobile = () => {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      body.classList.remove('mobile-nav-open');
    };
    const openMobile = () => {
      menu.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      body.classList.add('mobile-nav-open');
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      open ? closeMobile() : openMobile();
      toggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMobile();
    });
    window.addEventListener('resize', () => {
      if (isDesktop()) closeMobile();
    });
  }

  // Reveal motion
  const obs = window.IntersectionObserver
    ? new IntersectionObserver((items) => items.forEach(item => {
        if (item.isIntersecting) {
          item.target.classList.add('in-view');
          obs.unobserve(item.target);
        }
      }), { threshold: 0.08 })
    : null;
  document.querySelectorAll('.opening,.difference,.services-editorial,.industry-section,.editorial-note,.process,.page-hero h1,.directory-row,.lead-spread,.ruled-section,.article-photo').forEach(el => {
    if (obs) {
      el.classList.add('reveal');
      obs.observe(el);
    }
  });

  // Active top-level nav item
  const topMap = {
    services: ['services.html', 'bookkeeping.html', 'tax-support.html', 'business-personal-taxes.html', 'payroll.html', 'financial-reporting.html', 'forecasting.html', 'specialized.html'],
    industries: ['industries.html', 'restaurants.html', 'construction.html', 'retail.html', 'property.html', 'logistics.html', 'professional.html', 'nonprofits.html'],
    approach: ['approach.html'],
    about: ['about.html', 'why-pcbt.html', 'contact.html', 'privacy.html'],
    insights: ['insights.html', 'bookkeeping-habits.html', 'cash-flow-clarity.html', 'tax-time-checklist.html']
  };
  const current = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  let currentTop = 'services';
  if (current === 'index.html') currentTop = '';
  Object.entries(topMap).forEach(([key, pages]) => {
    if (pages.includes(current)) currentTop = key;
  });
  if (desktopNav) {
    desktopNav.querySelectorAll('a').forEach(link => {
      const key = link.getAttribute('href').replace('.html', '').replace(/[^a-z-]/g, '');
      if (key === currentTop) link.classList.add('active');
    });
  }

  // Desktop preview menu
  const menuData = {
    services: {
      label: 'What we do',
      intro: 'Bookkeeping, payroll records, tax preparation support and reporting tailored to the way your business operates.',
      cta: { href: 'services.html', label: 'Explore all services' },
      items: [
        { href: 'bookkeeping.html', title: 'Bookkeeping & Reconciliation', desc: 'Transaction review, reconciliations and organized monthly records.', image: 'bookkeeping-hero.webp' },
        { href: 'tax-support.html', title: 'Tax Preparation & Support', desc: 'GST/HST support records and orderly tax-time preparation.', image: 'tax-support-hero.webp' },
        { href: 'business-personal-taxes.html', title: 'Business & Personal Taxes', desc: 'Personal returns, self-employment and corporate tax support.', image: 'business-personal-taxes-hero.webp' },
        { href: 'payroll.html', title: 'Payroll Management', desc: 'Pay-period inputs, deduction records and organized payroll information.', image: 'payroll-hero.webp' },
        { href: 'financial-reporting.html', title: 'Financial Reporting', desc: 'Performance summaries and meaningful period comparisons.', image: 'financial-reporting-hero.webp' },
        { href: 'forecasting.html', title: 'Budgeting & Forecasting', desc: 'Budgets, assumptions and practical cash flow forecasts.', image: 'forecasting-hero.webp' },
        { href: 'specialized.html', title: 'Specialized Accounting', desc: 'Adaptable records and reporting for specialized operations.', image: 'specialized-hero.webp' }
      ]
    },
    industries: {
      label: 'Who we serve',
      intro: 'From POS settlements to job costs and rental income, financial records need to reflect real operating conditions.',
      cta: { href: 'industries.html', label: 'See all industries' },
      items: [
        { href: 'restaurants.html', title: 'Restaurants & Cafés', desc: 'Daily sales, deposits, supplier costs and hospitality expenses.', image: 'restaurants-hero.webp' },
        { href: 'construction.html', title: 'Construction & Trades', desc: 'Job expenses, subcontractors, billing and cash timing.', image: 'construction-hero.webp' },
        { href: 'retail.html', title: 'Retail & Hardware', desc: 'Sales settlement, inventory purchases and store costs.', image: 'retail-hero.webp' },
        { href: 'property.html', title: 'Property & Rentals', desc: 'Rent collections, repairs and property-level recordkeeping.', image: 'property-hero.webp' },
        { href: 'logistics.html', title: 'Moving & Logistics', desc: 'Customer billing, fuel, equipment and operating expenses.', image: 'logistics-hero.webp' },
        { href: 'professional.html', title: 'Professional Services', desc: 'Client billing, contractor costs and spend visibility.', image: 'professional-hero.webp' },
        { href: 'nonprofits.html', title: 'Nonprofits', desc: 'Program spending, donation records and stakeholder reporting.', image: 'nonprofits-hero.webp' }
      ]
    },
    approach: {
      label: 'Our approach',
      intro: 'We assess the records you have, define a practical scope and agree on a routine for reviews and reporting.',
      cta: { href: 'approach.html', label: 'Learn how we work' },
      items: [
        { href: 'approach.html', title: 'How we work', desc: 'Clear responsibilities, reconciliations and reporting routines.', image: 'approach-hero.webp' },
        { href: 'why-pcbt.html', title: 'Why PCB&T', desc: 'The connection between careful records and clear business decisions.', image: 'why-pcbt-hero.webp' },
        { href: 'about.html', title: 'About PCB&T', desc: 'Saint John roots and a thoughtful approach to the details.', image: 'about-hero.webp' },
        { href: 'contact.html', title: 'Start a conversation', desc: 'Discuss your records, priorities and the scope of support you need.', image: 'contact-hero.webp' }
      ]
    },
    about: {
      label: 'About',
      intro: 'Learn about our locally focused approach to record quality, clear communication and practical financial support.',
      cta: { href: 'about.html', label: 'More about PCB&T' },
      items: [
        { href: 'about.html', title: 'About PCB&T', desc: 'Local bookkeeping and practical financial administration support.', image: 'about-hero.webp' },
        { href: 'why-pcbt.html', title: 'Why PCB&T', desc: 'Technical care, informed context and communication.', image: 'why-pcbt-hero.webp' },
        { href: 'privacy.html', title: 'Privacy', desc: 'Current website and enquiry information.', image: 'privacy-hero.webp' },
        { href: 'contact.html', title: 'Contact', desc: 'Ready to start a conversation?', image: 'contact-hero.webp' }
      ]
    },
    insights: {
      label: 'Insights',
      intro: 'Guides on bookkeeping controls, cash flow and Canadian tax-time record preparation.',
      cta: { href: 'insights.html', label: 'Visit insights' },
      items: [
        { href: 'bookkeeping-habits.html', title: 'Bookkeeping habits', desc: 'Five habits for steadier bookkeeping and month-end close.', image: 'bookkeeping-habits-hero.webp' },
        { href: 'cash-flow-clarity.html', title: 'Cash flow clarity', desc: 'Understand how profit and cash movement differ.', image: 'cash-flow-clarity-hero.webp' },
        { href: 'tax-time-checklist.html', title: 'Tax-time checklist', desc: 'What to collect and reconcile ahead of Canadian tax time.', image: 'tax-time-checklist-hero.webp' },
        { href: 'insights.html', title: 'All insights', desc: 'Practical articles for owners and operators.', image: 'insights-hero.webp' }
      ]
    }
  };

  if (header && desktopNav) {
    const panel = document.createElement('div');
    panel.className = 'nav-preview-menu';
    panel.setAttribute('aria-hidden', 'true');
    panel.innerHTML = `
      <div class="nav-preview-grid">
        <div class="nav-preview-intro">
          <span class="nav-preview-kicker"></span>
          <h3 class="nav-preview-title"></h3>
          <p class="nav-preview-copy"></p>
          <a class="nav-preview-cta" href="#">Explore <span aria-hidden="true">↗</span></a>
        </div>
        <div class="nav-preview-links"></div>
        <a class="nav-preview-card" href="#">
          <div class="nav-preview-image-wrap"><img alt="" class="nav-preview-image" src=""/></div>
          <div class="nav-preview-card-copy">
            <strong class="nav-preview-card-title"></strong>
            <p class="nav-preview-card-desc"></p>
            <span class="nav-preview-card-action">Open page <span aria-hidden="true">↗</span></span>
          </div>
        </a>
      </div>`;
    header.appendChild(panel);

    const introKicker = panel.querySelector('.nav-preview-kicker');
    const introTitle = panel.querySelector('.nav-preview-title');
    const introCopy = panel.querySelector('.nav-preview-copy');
    const introCta = panel.querySelector('.nav-preview-cta');
    const linksWrap = panel.querySelector('.nav-preview-links');
    const previewCard = panel.querySelector('.nav-preview-card');
    const previewImg = panel.querySelector('.nav-preview-image');
    const previewTitle = panel.querySelector('.nav-preview-card-title');
    const previewDesc = panel.querySelector('.nav-preview-card-desc');

    let openKey = null;
    let closeTimer = null;

    const setPreview = (item) => {
      previewImg.src = item.image;
      previewImg.alt = item.title;
      previewCard.href = item.href;
      previewTitle.textContent = item.title;
      previewDesc.textContent = item.desc;
      linksWrap.querySelectorAll('a').forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === item.href));
    };

    const buildMenu = (key) => {
      const data = menuData[key];
      if (!data) return;
      introKicker.textContent = 'Explore';
      introTitle.textContent = data.label;
      introCopy.textContent = data.intro;
      introCta.href = data.cta.href;
      introCta.innerHTML = `${data.cta.label} <span aria-hidden="true">↗</span>`;
      linksWrap.innerHTML = data.items.map((item) => `
        <a class="nav-preview-link" href="${item.href}" data-image="${item.image}" data-title="${item.title}" data-desc="${item.desc}">
          <strong>${item.title}</strong>
          <span>${item.desc}</span>
        </a>`).join('');
      const links = Array.from(linksWrap.querySelectorAll('.nav-preview-link'));
      links.forEach((link, idx) => {
        const item = data.items[idx];
        link.addEventListener('mouseenter', () => setPreview(item));
        link.addEventListener('focus', () => setPreview(item));
      });
      setPreview(data.items[0]);
    };

    const openMenu = (key, trigger) => {
      if (!isDesktop() || !menuData[key]) return;
      clearTimeout(closeTimer);
      if (openKey !== key) buildMenu(key);
      openKey = key;
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      header.classList.add('menu-open');
      desktopNav.querySelectorAll('a').forEach(a => a.classList.remove('is-open'));
      trigger.classList.add('is-open');
    };

    const closeMenu = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        openKey = null;
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        header.classList.remove('menu-open');
        desktopNav.querySelectorAll('a').forEach(a => a.classList.remove('is-open'));
      }, 100);
    };

    const linkKey = (href) => {
      const page = href.replace('.html', '');
      if (page === 'services') return 'services';
      if (page === 'industries') return 'industries';
      if (page === 'approach') return 'approach';
      if (page === 'about') return 'about';
      if (page === 'insights') return 'insights';
      return null;
    };

    desktopNav.querySelectorAll('a').forEach(link => {
      const key = linkKey(link.getAttribute('href'));
      if (!key) return;
      link.setAttribute('data-menu-key', key);
      link.addEventListener('mouseenter', () => openMenu(key, link));
      link.addEventListener('focus', () => openMenu(key, link));
    });
    desktopNav.addEventListener('mouseleave', closeMenu);
    panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    panel.addEventListener('mouseleave', closeMenu);
    // Scrolling dismisses the desktop preview so the header can slide away cleanly.
    window.addEventListener('scroll', () => {
      if (openKey === null || !isDesktop()) return;
      clearTimeout(closeTimer);
      openKey = null;
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      header.classList.remove('menu-open');
      desktopNav.querySelectorAll('a').forEach(a => a.classList.remove('is-open'));
    }, { passive: true });
    header.addEventListener('mouseleave', () => {
      if (isDesktop()) closeMenu();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', e => {
      if (!header.contains(e.target)) closeMenu();
    });
    window.addEventListener('resize', () => {
      if (!isDesktop()) {
        panel.classList.remove('is-open');
        panel.setAttribute('aria-hidden', 'true');
        header.classList.remove('menu-open');
      }
    });
  }

  // Header show/hide on scroll
  if (header) {
    let lastY = window.scrollY;
    const updateHeaderState = () => {
      const y = window.scrollY;
      const scrollingDown = y > lastY;
      if (header.classList.contains('on-hero')) {
        header.classList.toggle('is-scrolled', y > 88);
      } else {
        header.classList.add('is-scrolled');
      }
      if (!body.classList.contains('mobile-nav-open') && !header.classList.contains('menu-open')) {
        if (y > 140 && scrollingDown) {
          header.classList.add('header-hidden');
        } else {
          header.classList.remove('header-hidden');
        }
      }
      lastY = y;
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  // Contact form: preselect service for visitors arriving from a specific service page.
  const chosenService = new URLSearchParams(window.location.search).get('service');
  const serviceSelect = document.querySelector('#contact-form select[name="service"]');
  if (chosenService && serviceSelect && Array.from(serviceSelect.options).some(option => option.value === chosenService)) {
    serviceSelect.value = chosenService;
  }

  // Contact form mailto
  const f = document.getElementById('contact-form');
  if (f) {
    f.addEventListener('submit', event => {
      event.preventDefault();
      if (!f.reportValidity()) return;
      const name = f.querySelector('[name="name"]').value.trim();
      const email = f.querySelector('[name="email"]').value.trim();
      const service = f.querySelector('[name="service"]').value;
      const message = f.querySelector('[name="message"]').value.trim();
      const subject = 'PCB&T website enquiry — ' + service;
      const bodyText = `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`;
      const status = document.getElementById('form-status');
      if (status) status.textContent = 'Your email application will open with a prepared message. Please send it there to complete your enquiry.';
      window.location.href = 'mailto:Bookkeeping@NCPCGROUP.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);
    });
  }
})();
