(() => {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  document.documentElement.classList.add('js-enabled');

  /* ---------- Populate dynamic config text ---------- */
  const setText = (selector, value) => {
    if (!value && value !== 0) return;
    document.querySelectorAll(selector).forEach((el) => {
      el.textContent = String(value);
    });
  };

  setText('[data-brand-name]', cfg.brandName || 'NextGen Digital Products');
  setText('[data-year]', new Date().getFullYear());
  setText('[data-legal-date]', cfg.legalUpdatedDate || '23 December 2026');

  if (cfg.supportEmail) {
    document.querySelectorAll('[data-support-email]').forEach((el) => {
      el.textContent = cfg.supportEmail;
      if (el.tagName === 'A') el.href = `mailto:${cfg.supportEmail}`;
    });
  }
  setText('[data-support-note]', cfg.supportNote || '');

  // Optional genuine previous price (hidden unless explicitly configured in config.js)
  if (typeof cfg.originalPrice === 'number' && cfg.originalPrice > (cfg.offerPrice || 99)) {
    document.querySelectorAll('[data-original-price]').forEach((el) => {
      el.textContent = `₹${cfg.originalPrice}`;
      el.classList.remove('hidden');
    });
  }

  // Optional genuine deadline note (hidden unless configured)
  if (cfg.genuineDeadlineNote) {
    document.querySelectorAll('[data-deadline-note]').forEach((el) => {
      el.textContent = cfg.genuineDeadlineNote;
      el.classList.remove('hidden');
    });
  }

  /* ---------- Analytics Placeholders (only activate when real IDs exist) ---------- */
  const initAnalytics = () => {
    if (cfg.metaPixelId) {
      /* eslint-disable */
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = true;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = true;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq('init', cfg.metaPixelId);
      window.fbq('track', 'PageView');
      if (!document.body.hasAttribute('data-page-thankyou')) {
        window.fbq('track', 'ViewContent', {
          content_name: cfg.productTitle,
          content_ids: [cfg.productId],
          content_type: 'product',
          value: cfg.offerPrice || 99,
          currency: cfg.currency || 'INR'
        });
      }
    }

    if (cfg.ga4MeasurementId) {
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cfg.ga4MeasurementId)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', cfg.ga4MeasurementId);
    }
  };

  const trackEvent = (eventName, params = {}) => {
    try {
      if (typeof window.fbq === 'function') window.fbq('track', eventName, params);
      if (typeof window.gtag === 'function') window.gtag('event', eventName, params);
    } catch (_) {
      // Fail silently if blocked
    }
  };

  initAnalytics();

  // Fire Purchase event placeholder on thank-you.html ONLY when verified
  if (document.body.hasAttribute('data-page-thankyou')) {
    const urlParams = new URLSearchParams(window.location.search);
    const hasVerifiedPaymentParam =
      urlParams.has('payment_id') || urlParams.has('order_id') || urlParams.has('status');
    if (hasVerifiedPaymentParam) {
      trackEvent('Purchase', {
        content_name: cfg.productTitle,
        content_ids: [cfg.productId],
        content_type: 'product',
        value: cfg.offerPrice || 99,
        currency: cfg.currency || 'INR'
      });
    }

    // Wire download buttons on thank-you page
    const wireDownload = (selector, url) => {
      document.querySelectorAll(selector).forEach((btn) => {
        if (url && /^https?:\/\//i.test(url)) {
          btn.setAttribute('href', url);
          btn.removeAttribute('aria-disabled');
        } else {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(
              'Download Link Placeholder',
              'Add your real hosted PDF download URL inside config.js (ebookDownloadUrl / bonusTrackerDownloadUrl / bonusPromptsDownloadUrl) so buyers receive instant files right after payment.'
            );
          });
        }
      });
    };

    wireDownload('[data-dl-ebook]', cfg.ebookDownloadUrl);
    wireDownload('[data-dl-tracker]', cfg.bonusTrackerDownloadUrl);
    wireDownload('[data-dl-prompts]', cfg.bonusPromptsDownloadUrl);
  }

  /* ---------- Checkout Modal & CTA Handler ---------- */
  const modalBackdrop = document.getElementById('checkoutModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalDismissBtn = document.getElementById('modalDismissBtn');

  const openModal = (title, message) => {
    if (!modalBackdrop) return;
    if (modalTitle && title) modalTitle.textContent = title;
    if (modalMessage && message) modalMessage.textContent = message;
    modalBackdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modalBackdrop) return;
    modalBackdrop.classList.add('hidden');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  const hasCheckoutUrl = Boolean(cfg.checkoutUrl && /^https?:\/\//i.test(cfg.checkoutUrl));
  document.querySelectorAll('[data-buy-cta]').forEach((cta) => {
    if (hasCheckoutUrl) {
      cta.setAttribute('href', cfg.checkoutUrl);
      // Same-tab checkout: smoother for Facebook / mobile in-app traffic.
      cta.removeAttribute('target');
      cta.removeAttribute('rel');
    }

    cta.addEventListener('click', (e) => {
      trackEvent('InitiateCheckout', {
        content_name: cfg.productTitle,
        content_ids: [cfg.productId],
        content_type: 'product',
        value: cfg.offerPrice || 99,
        currency: cfg.currency || 'INR'
      });

      if (hasCheckoutUrl) {
        return; // proceed to live payment gateway
      }

      e.preventDefault();
      openModal();
    });
  });

  /* ---------- Reading Progress & Sticky Mobile CTA ---------- */
  const progressBar = document.getElementById('progressBar');
  const stickyBar = document.getElementById('stickyBar');
  const hero = document.getElementById('hero');

  const onScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))}%`;
    }
    if (stickyBar && hero) {
      const heroBottom = hero.getBoundingClientRect().bottom;
      stickyBar.classList.toggle('visible', heroBottom < 60);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Subtle 3D Tilt on Desktop Book ---------- */
  const book = document.querySelector('.book-3d');
  if (book && window.matchMedia('(pointer: fine)').matches) {
    const stage = book.closest('.book-stage');
    if (stage) {
      stage.addEventListener('mousemove', (e) => {
        const rect = stage.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        book.style.transform = `rotateY(${(-15 + x * 18).toFixed(1)}deg) rotateX(${(4 - y * 10).toFixed(1)}deg)`;
      });
      stage.addEventListener('mouseleave', () => {
        book.style.transform = '';
      });
    }
  }

  /* ---------- Scroll Reveal Observer ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  /* ---------- Accessible FAQ Accordion ---------- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-q');
    const panel = item.querySelector('.faq-a');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove('open');
          const ob = other.querySelector('.faq-q');
          const op = other.querySelector('.faq-a');
          if (ob) ob.setAttribute('aria-expanded', 'false');
          if (op) op.style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        panel.style.maxHeight = null;
      } else {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  /* ---------- Optional VERIFIED Order Notification (OFF by default) ---------- */
  const toastEl = document.getElementById('orderToast');
  if (toastEl && cfg.liveOrdersEndpoint && /^https?:\/\//i.test(cfg.liveOrdersEndpoint)) {
    fetch(cfg.liveOrdersEndpoint, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.message) return;
        const msgEl = toastEl.querySelector('[data-toast-msg]');
        const timeEl = toastEl.querySelector('[data-toast-time]');
        if (msgEl) msgEl.textContent = String(data.message);
        if (timeEl) timeEl.textContent = data.timeAgo ? String(data.timeAgo) : 'Verified order';
        toastEl.classList.add('show');
        setTimeout(() => toastEl.classList.remove('show'), 6500);
      })
      .catch(() => {
        // Keep hidden when no verified live order data is available
      });
  }

  /* ---------- Hero trust video (lazy-loaded in parts, plays on click) ---------- */
  const playBtn = document.getElementById('videoPlayBtn');
  const guideVideo = document.getElementById('guideVideo');
  if (playBtn && guideVideo) {
    let videoUrl = null;
    playBtn.addEventListener('click', async () => {
      const label = playBtn.querySelector('.video-play-text');
      try {
        if (!videoUrl) {
          const parts = [];
          for (let i = 0; i < 4; i++) {
            if (label) label.textContent = `Video load ho raha hai… ${Math.round((i / 4) * 100)}%`;
            const res = await fetch(`assets/video-${i}.txt`);
            if (!res.ok) throw new Error('load failed');
            parts.push(await res.text());
          }
          const binary = atob(parts.join(''));
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          videoUrl = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
          guideVideo.src = videoUrl;
        }
        playBtn.hidden = true;
        const poster = document.querySelector('.video-poster');
        if (poster) poster.hidden = true;
        guideVideo.hidden = false;
        await guideVideo.play();
      } catch (_) {
        if (label) label.textContent = 'Video load nahi hua — dobara tap karo';
      }
    });
  }
})();
