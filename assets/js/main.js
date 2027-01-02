(function () {
  'use strict';

  const baseUrl = new URL('./', window.location.href);
  const assetUrl = (value) => {
    if (!value || typeof value !== 'string') return '';
    if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:')) return value;
    return new URL(value.replace(/^\/+/, ''), baseUrl).href;
  };
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el && value !== undefined && value !== null && value !== '') el.textContent = value;
  };
  const safeUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const parsed = new URL(value, window.location.href);
      return ['http:', 'https:', 'mailto:', 'tel:'].includes(parsed.protocol) ? parsed.href : '';
    } catch (_) { return ''; }
  };
  const loadJson = async (path, fallback) => {
    try {
      const response = await fetch(assetUrl(path), { cache: 'no-store' });
      if (!response.ok) throw new Error(`Gagal memuat ${path}: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.warn(error.message);
      return fallback;
    }
  };


  // Reusable scroll-reveal helper. Content stays visible unless the observer is ready.
  let revealObserver = null;
  let revealActive = false;

  function Reveal(element, { delay = 0 } = {}) {
    if (!revealActive || !element || element.classList.contains('is-revealed')) return element;
    element.classList.add('reveal');

    const normalizedDelay = Number.isFinite(Number(delay)) ? Math.max(0, Number(delay)) : 0;
    if (normalizedDelay > 0) element.dataset.revealDelay = String(normalizedDelay);

    if (revealObserver) revealObserver.observe(element);
    return element;
  }

  function revealElement(element, observer) {
    if (element.classList.contains('is-revealed')) {
      observer.unobserve(element);
      return;
    }

    element.classList.add('is-revealed');
    const delay = Math.max(0, Number(element.dataset.revealDelay || 0));

    // WAAPI keeps the reveal animation independent from existing card hover transitions.
    if (typeof element.animate === 'function') {
      const animation = element.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 40px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' }
        ],
        {
          duration: 700,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          delay,
          fill: 'both'
        }
      );
      animation.addEventListener('finish', () => animation.cancel(), { once: true });
    }

    observer.unobserve(element);
  }

  function initRevealAnimations() {
    const motionPreference = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

    // Never hide content for reduced-motion users or browsers without IntersectionObserver.
    if ((motionPreference && motionPreference.matches) || !('IntersectionObserver' in window)) return;

    try {
      revealActive = true;
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
            revealElement(entry.target, observer);
          }
        });
      }, { threshold: 0.15 });

      const mark = (selector, delay = 0) => {
        document.querySelectorAll(selector).forEach(element => Reveal(element, { delay }));
      };
      const stagger = (selector, step = 100, start = 0) => {
        document.querySelectorAll(selector).forEach((element, index) => {
          Reveal(element, { delay: start + index * step });
        });
      };

      // Hero: enter on page load. The site header is intentionally excluded.
      mark('.hero-copy .eyebrow', 0);
      mark('.hero-copy h1', 100);
      mark('.hero-copy .hero-description', 200);
      mark('.hero-copy .hero-actions', 300);
      mark('.hero-copy .hero-tagline', 400);
      mark('.hero-visual', 200);
      stagger('.hero-bottom-inner > span:not(.bottom-divider)', 100, 400);

      // Principal welcome.
      mark('.principal-photo', 0);
      mark('#principalWelcomeTitle', 0);
      mark('.principal-title-rule', 100);
      mark('.principal-subtitle', 100);
      stagger('.principal-message p', 100, 200);
      mark('.principal-signoff', 400);

      // Why choose us.
      mark('.why-title', 0);
      mark('.why-cta', 100);
      stagger('.why-card', 100);

      // Partner marquee heading/note. Individual source cards are revealed by renderPartners().
      mark('.partner-heading', 0);
      mark('.partner-note', 200);

      // Konsentrasi Keahlian section.
      mark('.concentration-heading h2', 0);
      mark('.concentration-heading p', 100);
      mark('.concentration-tabs', 200);
      mark('.concentration-visual', 0);
      mark('.concentration-panels', 100);

      mark('.section-news .section-heading > div', 0);
      mark('.section-news .section-intro', 100);

      mark('.spmb-tag', 0);
      mark('.spmb-content h2', 100);
      mark('.spmb-content p', 200);
      mark('.spmb-actions', 300);
      mark('.spmb-side', 200);

      mark('.contact-copy .section-kicker', 0);
      mark('.contact-copy h2', 100);
      mark('.contact-copy p', 200);
      stagger('.contact-row', 100);

      // Program Keahlian page (separate page in this static site).
      mark('.section-program .section-heading > div', 0);
      mark('.section-program .section-intro', 100);
      stagger('.program-card', 100);

      // Optional alumni block: activates automatically if an alumni section is added later.
      mark('#alumni .section-heading > div, .alumni-section .section-heading > div', 0);
      mark('#alumni .section-intro, .alumni-section .section-intro', 100);
      stagger('#alumni .alumni-card, .alumni-section .alumni-card', 100);

      // Footer columns and bottom bar.
      mark('.footer-brand-column', 0);
      stagger('.footer-grid > .footer-column', 100, 100);
      stagger('.footer-bottom > *', 100, 200);

      // Activate the CSS hiding state only after the observer and targets are ready.
      document.documentElement.classList.add('reveal-enabled');

      if (motionPreference && motionPreference.addEventListener) {
        motionPreference.addEventListener('change', event => {
          if (event.matches) {
            revealActive = false;
            if (revealObserver) revealObserver.disconnect();
            revealObserver = null;
            document.documentElement.classList.remove('reveal-enabled');
            document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-revealed'));
          }
        }, { once: true });
      }
    } catch (error) {
      revealActive = false;
      if (revealObserver) revealObserver.disconnect();
      revealObserver = null;
      document.documentElement.classList.remove('reveal-enabled');
      console.warn('Scroll reveal dinonaktifkan:', error);
    }
  }


  function initConcentrationTabs() {
    const tablist = document.querySelector('.concentration-tabs[role="tablist"]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"][data-concentration-tab]'));
    if (!tabs.length) return;

    const activateTab = (activeTab, moveFocus = false) => {
      const activePanelId = activeTab.getAttribute('aria-controls');

      tabs.forEach(tab => {
        const isActive = tab === activeTab;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.tabIndex = isActive ? 0 : -1;

        const panel = document.getElementById(tab.getAttribute('aria-controls'));
        if (panel) {
          const panelIsActive = tab.getAttribute('aria-controls') === activePanelId;
          panel.classList.toggle('is-active', panelIsActive);
          panel.setAttribute('aria-hidden', String(!panelIsActive));
        }
      });

      if (moveFocus) activeTab.focus();
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => activateTab(tab));
    });

    tablist.addEventListener('keydown', event => {
      const currentIndex = tabs.indexOf(document.activeElement);
      if (currentIndex < 0) return;

      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  }

  function staggerRevealChildren(container, selector, step = 100) {
    if (!container) return;
    container.querySelectorAll(selector).forEach((element, index) => {
      Reveal(element, { delay: index * step });
    });
  }

  function renderSettings(data) {
    if (!data || typeof data !== 'object') return;
    document.title = document.body.dataset.pageTitle || data.page_title || 'SMK Analis Kesehatan Jember | Skills, Dreams and Actions';
    const description = document.querySelector('meta[name="description"]');
    if (description && data.meta_description) description.setAttribute('content', data.meta_description);
    setText('heroEyebrow', data.hero_eyebrow);
    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle && data.hero_title) heroTitle.innerHTML = esc(data.hero_title).replace(/\n/g, '<br>');
    setText('heroDescription', data.hero_description);
    if (data.about_heading) { const aboutHeading = document.getElementById('aboutHeading'); if (aboutHeading) aboutHeading.innerHTML = esc(data.about_heading).replace(/\n/g, '<br>'); }
    setText('aboutIntro', data.about_intro);
    setText('schoolVision', data.vision);
    const spmbTitle = document.getElementById('spmbTitle');
    if (spmbTitle && data.spmb_title) spmbTitle.innerHTML = esc(data.spmb_title).replace(/\n/g, '<br>');
    setText('spmbDescription', data.spmb_description);
    setText('contactAddress', data.address || 'Jember, Jawa Timur');

    const footerAddressValue = typeof data.address === 'string' && data.address.trim() && data.address.trim().toLowerCase() !== 'jember, jawa timur' ? data.address : '[ALAMAT LENGKAP SEKOLAH]';
    setText('footerAddress', footerAddressValue);

    const configureFooterLink = (key, placeholderId, linkId, href, label) => {
      const placeholder = document.getElementById(placeholderId);
      const link = document.getElementById(linkId);
      if (!placeholder || !link) return;
      if (href) {
        link.href = href;
        link.textContent = label;
        link.hidden = false;
        placeholder.hidden = true;
      } else {
        link.hidden = true;
        placeholder.hidden = false;
      }
    };
    const whatsappHref = safeUrl(data.whatsapp_url);
    const emailValue = typeof data.email === 'string' ? data.email.trim() : '';
    const emailValid = emailValue.includes('@') && emailValue.split('@')[1]?.includes('.');
    const emailHref = emailValid ? `mailto:${emailValue}` : '';
    const instagramHref = safeUrl(data.instagram_url);
    configureFooterLink('whatsapp_url', 'footerWhatsappPlaceholder', 'footerWhatsappLink', whatsappHref, 'WhatsApp Sekolah ↗');
    configureFooterLink('email', 'footerEmailPlaceholder', 'footerEmailLink', emailHref, emailValue || 'Email Sekolah');
    configureFooterLink('instagram_url', 'footerInstagramPlaceholder', 'footerInstagramLink', instagramHref, 'Instagram Sekolah ↗');


    const contactItems = [
      ['whatsapp_url', 'contactWhatsappRow', 'contactWhatsapp', 'Hubungi sekolah'],
      ['email', 'contactEmailRow', 'contactEmail', 'Email sekolah'],
      ['instagram_url', 'contactInstagramRow', 'contactInstagram', 'Instagram sekolah']
    ];
    contactItems.forEach(([key, rowId, linkId, fallbackLabel]) => {
      const row = document.getElementById(rowId);
      const link = document.getElementById(linkId);
      const href = key === 'email' ? (data.email ? `mailto:${data.email}` : '') : safeUrl(data[key]);
      if (href && row && link) {
        row.hidden = false;
        link.href = href;
        link.textContent = key === 'email' ? data.email : (data[key + '_label'] || fallbackLabel);
      }
    });
    const spmbButton = document.getElementById('spmbButton');
    const spmbHref = safeUrl(data.spmb_url);
    if (spmbHref && spmbButton) {
      spmbButton.href = spmbHref;
      spmbButton.target = '_blank';
      spmbButton.rel = 'noopener';
    }
    const heroImage = data.hero_image;
    if (heroImage) {
      const art = document.querySelector('.hero-art');
      if (art) art.src = assetUrl(heroImage);
    }
  }

  function renderPrograms(programs) {
    const grid = document.getElementById('programGrid');
    if (!grid || !Array.isArray(programs) || !programs.length) return;
    const classes = ['program-tlm', 'program-askep', 'program-dkv'];
    const symbols = ['⌬', '✚', '✳'];
    grid.innerHTML = programs.map((program, index) => {
      const title = esc(program.title || program.name || 'Program Keahlian');
      const category = esc(program.category || 'PROGRAM KEAHLIAN');
      const description = esc(program.description || 'Informasi program keahlian akan diperbarui.');
      const image = program.image ? `<img src="${esc(assetUrl(program.image))}" alt="${title}" loading="lazy">` : '';
      const href = safeUrl(program.link) || './index.html#kontak';
      return `<article class="program-card ${classes[index % classes.length]}">
        <div class="program-card-top"><span class="program-index">${String(index + 1).padStart(2, '0')}</span><span class="program-symbol">${symbols[index % symbols.length]}</span></div>
        ${image ? `<div class="program-image">${image}</div>` : ''}
        <span class="program-label">${category}</span><h3>${title}</h3><p>${description}</p>
        <a href="${esc(href)}" class="text-link" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>Tanya program <span>→</span></a>
      </article>`;
    }).join('');
    staggerRevealChildren(grid, '.program-card');
  }

  function renderNews(news) {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    const items = Array.isArray(news) ? news.filter(item => item && item.published !== false) : [];
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state"><span class="empty-icon">▤</span><strong>Informasi sekolah akan hadir di sini.</strong><p>Pengelola dapat menambahkan berita dan kegiatan melalui dashboard konten.</p></div>`;
      Reveal(grid.firstElementChild);
      return;
    }
    grid.innerHTML = items.slice(0, 6).map((item) => {
      const title = esc(item.title || 'Informasi sekolah');
      const date = esc(item.date || '');
      const category = esc(item.category || 'KABAR SEKOLAH');
      const excerpt = esc(item.excerpt || 'Baca informasi selengkapnya mengenai kegiatan sekolah.');
      const image = item.image ? `<img src="${esc(assetUrl(item.image))}" alt="${title}" loading="lazy">` : `<span class="news-image-placeholder">SMKAJ</span>`;
      const link = safeUrl(item.link);
      const action = link ? `<a class="news-read" href="${esc(link)}" target="_blank" rel="noopener">Baca selengkapnya ↗</a>` : `<span class="news-read">Kabar SMKAJ</span>`;
      return `<article class="news-card"><div class="news-image">${image}</div><div class="news-body"><div class="news-meta"><span>${category}</span>${date ? `<span>•</span><time>${date}</time>` : ''}</div><h3>${title}</h3><p>${excerpt}</p>${action}</div></article>`;
    }).join('');
    staggerRevealChildren(grid, '.news-card');
  }

  function renderPartners(partners) {
    const originalGroup = document.getElementById('partnerGroup');
    const duplicateGroup = document.getElementById('partnerGroupDuplicate');
    if (!originalGroup || !duplicateGroup || !Array.isArray(partners) || !partners.length) return;

    const cards = partners.map(partner => {
      const name = esc(partner.name || 'Mitra SMKAJ');
      const logo = partner.logo ? assetUrl(partner.logo) : '';
      return `<div class="partner-logo-card">
        <div class="partner-logo-visual">
          ${logo ? `<img src="${esc(logo)}" alt="Logo ${name}" loading="lazy" decoding="async">` : ''}
          <span class="partner-logo-fallback" ${logo ? 'hidden' : ''}>Logo tidak tersedia</span>
        </div>
        <span class="partner-logo-name">${name}</span>
      </div>`;
    }).join('');

    originalGroup.innerHTML = cards;
    duplicateGroup.innerHTML = cards;
    staggerRevealChildren(originalGroup, '.partner-logo-card');

    [originalGroup, duplicateGroup].forEach(group => {
      group.querySelectorAll('.partner-logo-card img').forEach(img => {
        const fallback = img.parentElement.querySelector('.partner-logo-fallback');
        img.addEventListener('error', () => {
          img.hidden = true;
          if (fallback) fallback.hidden = false;
        }, { once: true });
        img.addEventListener('load', () => {
          if (fallback) fallback.hidden = true;
          img.hidden = false;
        }, { once: true });
      });
    });
  }

  function renderGallery(gallery) {
    const section = document.getElementById('galeri');
    const grid = document.getElementById('galleryGrid');
    const items = Array.isArray(gallery) ? gallery.filter(item => item && item.image) : [];
    if (!section || !grid || !items.length) return;
    section.hidden = false;
    Reveal(section.querySelector('.section-heading > div'), { delay: 0 });
    Reveal(section.querySelector('.section-intro'), { delay: 100 });
    grid.innerHTML = items.slice(0, 8).map((item, index) => {
      const title = esc(item.title || 'Kegiatan SMKAJ');
      const date = esc(item.date || '');
      return `<figure class="gallery-card"><img src="${esc(assetUrl(item.image))}" alt="${title}" loading="lazy"><figcaption><span>${String(index + 1).padStart(2, '0')}</span><strong>${title}</strong>${date ? `<small>${date}</small>` : ''}</figcaption></figure>`;
    }).join('');
    staggerRevealChildren(grid, '.gallery-card');
  }

  initConcentrationTabs();
  initRevealAnimations();

  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const siteHeader = document.querySelector('.site-header');
  const navDropdowns = Array.from(document.querySelectorAll('.nav-dropdown'));

  const closeDropdowns = (except = null) => {
    navDropdowns.forEach(dropdown => {
      if (dropdown === except) return;
      dropdown.classList.remove('open');
      const button = dropdown.querySelector('.nav-dropdown-toggle');
      if (button) button.setAttribute('aria-expanded', 'false');
    });
  };

  const closeMobileNav = () => {
    if (!menuToggle || !mainNav) return;
    mainNav.classList.remove('open');
    menuToggle.classList.remove('is-active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
    closeDropdowns();
  };

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeMobileNav();
      } else {
        mainNav.classList.add('open');
        menuToggle.classList.add('is-active');
        menuToggle.setAttribute('aria-expanded', 'true');
        menuToggle.setAttribute('aria-label', 'Tutup menu navigasi');
      }
    });

    navDropdowns.forEach(dropdown => {
      const button = dropdown.querySelector('.nav-dropdown-toggle');
      if (!button) return;
      button.addEventListener('click', () => {
        const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
        closeDropdowns(dropdown);
        dropdown.classList.toggle('open', shouldOpen);
        button.setAttribute('aria-expanded', String(shouldOpen));
      });
    });

    mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      closeMobileNav();
    }));

    document.addEventListener('click', event => {
      if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeDropdowns();
        if (window.innerWidth <= 1279) closeMobileNav();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMobileNav();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1279) {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('is-active');
        menuToggle.setAttribute('aria-expanded', 'false');
      } else {
        closeDropdowns();
      }
    });
  }

  if (siteHeader) {
    const updateHeaderShadow = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
    updateHeaderShadow();
    window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  }

  const currentYear = document.getElementById('currentYear');
  if (currentYear) currentYear.textContent = new Date().getFullYear();

  Promise.all([
    loadJson('data/site.json', {}),
    loadJson('data/programs.json', []),
    loadJson('data/news.json', []),
    loadJson('data/gallery.json', []),
    loadJson('data/partners.json', [])
  ]).then(([settings, programs, news, gallery, partners]) => {
    renderSettings(settings);
    renderPrograms(programs);
    renderNews(news);
    renderGallery(gallery);
    renderPartners(partners);
  });
})();
