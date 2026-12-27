// Qubit Web - Monochrome Edition
(function () {
  const WHATSAPP_TEAM = [
    { name: 'Diego', phone: '584249056422' },
    { name: 'Hander', phone: '584125855123' }
  ];

  const getRandomWhatsApp = () =>
    WHATSAPP_TEAM[Math.floor(Math.random() * WHATSAPP_TEAM.length)];

  // Randomize generic WhatsApp links (floating button, footer, estimator) on every click
  document.querySelectorAll('.wa-random').forEach((link) => {
    link.addEventListener('click', () => {
      const target = getRandomWhatsApp();
      link.href = link.href.replace(/wa\.me\/\d+/, `wa.me/${target.phone}`);
    });
  });

  // 0. Header Scroll State & Reading Progress Bar
  const header = document.querySelector('header.glass');
  const progressBar = document.getElementById('scroll-progress');

  const handleScrollUI = () => {
    const scrollTop = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 24);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
  };

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    const spans = menuBtn.querySelectorAll('span');

    const setMenuState = (open) => {
      mobileMenu.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      menuBtn.setAttribute('aria-expanded', String(open));
      if (spans.length === 3) {
        spans[0].style.transform = open ? 'rotate(45deg) translate(2px, -2px)' : 'rotate(0) translate(0)';
        spans[1].style.opacity = open ? '0' : '1';
        spans[2].style.transform = open ? 'rotate(-45deg) translate(2px, 2px)' : 'rotate(0) translate(0)';
      }
    };

    const toggleMenu = () => setMenuState(!mobileMenu.classList.contains('open'));

    menuBtn.addEventListener('click', toggleMenu);
    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('open')) setMenuState(false);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        setMenuState(false);
      }
    });
  }

  // 2. Subtle Monochrome Spotlight on Cards
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  // 2b. Subtle 3D Cube Stage Mouse Tilt (Desktop)
  const cubeStage = document.querySelector('.cube-stage');
  const cubeContainer = document.querySelector('.cube-container');
  if (cubeStage && cubeContainer && window.matchMedia('(pointer: fine)').matches) {
    cubeStage.addEventListener('mousemove', (e) => {
      const rect = cubeStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      cubeContainer.style.transform = `scale(1.04) rotateX(${(-y * 14).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg)`;
    });
    cubeStage.addEventListener('mouseleave', () => {
      cubeContainer.style.transform = '';
    });
  }

  // 3. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 3b. Metrics Count-Up Animation
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        if (Number.isNaN(target)) return;

        const duration = 900;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = `${prefix}${target}${suffix}`;
          }
        };
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));

  // 4. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((openItem) => openItem.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // 5. Interactive Quick Estimator
  const estimatorRoot = document.getElementById('project-estimator');
  if (estimatorRoot) {
    const state = {
      type: 'Sistema Web / Gestión a Medida',
      stage: 'Idea lista para iniciar',
      timeline: '1 a 2 meses'
    };

    const summaryEl = document.getElementById('estimator-summary');
    const waBtn = document.getElementById('estimator-wa-btn');
    const formBtn = document.getElementById('estimator-form-btn');

    const estimations = {
      'Landing / Web Corporativa': { weeks: '1 – 2 semanas', deliverables: 'Diseño UI/UX, SEO, WhatsApp, Hosting & SSL' },
      'Sistema Web / Gestión a Medida': { weeks: '3 – 6 semanas', deliverables: 'Panel administrativo, Roles, Base de Datos y Reportes PDF' },
      'Automatización & IA': { weeks: '2 – 4 semanas', deliverables: 'Agentes IA, integración con tus datos, APIs y flujos automáticos' },
      'E-Commerce / Plataforma SaaS': { weeks: '4 – 8 semanas', deliverables: 'Catálogo, pagos/pedidos, usuarios y arquitectura escalable' }
    };

    const updateEstimatorUI = (animate = false) => {
      const info = estimations[state.type] || estimations['Sistema Web / Gestión a Medida'];
      if (summaryEl) {
        summaryEl.innerHTML = `
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p class="text-[11px] uppercase tracking-widest text-zinc-500 font-mono">Tiempo estimado de entrega</p>
              <p class="text-xl md:text-2xl font-bold font-display text-white mt-0.5">${info.weeks}</p>
            </div>
            <div class="sm:text-right">
              <p class="text-[11px] uppercase tracking-widest text-zinc-500 font-mono">Entregables</p>
              <p class="text-xs md:text-sm text-zinc-300 mt-0.5">${info.deliverables}</p>
            </div>
          </div>
        `;
        if (animate) {
          summaryEl.classList.remove('summary-flash');
          void summaryEl.offsetWidth;
          summaryEl.classList.add('summary-flash');
        }
      }

      const msg = `Hola equipo de Qubit, me interesa cotizar un proyecto:\n• Solución: ${state.type}\n• Etapa actual: ${state.stage}\n• Plazo deseado: ${state.timeline}\n¿Podemos conversar?`;
      if (waBtn) {
        const target = getRandomWhatsApp();
        waBtn.href = `https://wa.me/${target.phone}?text=${encodeURIComponent(msg)}`;
      }
      if (formBtn) {
        const params = new URLSearchParams({
          service: state.type,
          stage: state.stage,
          timeline: state.timeline
        });
        formBtn.href = `contacto.html?${params.toString()}`;
      }
    };

    estimatorRoot.querySelectorAll('.quote-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const group = chip.dataset.group;
        const value = chip.dataset.value;
        if (!group || !value) return;
        state[group] = value;
        estimatorRoot
          .querySelectorAll(`.quote-chip[data-group="${group}"]`)
          .forEach((c) => c.classList.remove('selected'));
        chip.classList.add('selected');
        updateEstimatorUI(true);
      });
    });

    updateEstimatorUI(false);
  }

  // 6. Contact Form Submission -> Direct WhatsApp (1-Click) + Optional Background Log
  const form = document.getElementById('contact-form');
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    const stageParam = params.get('stage');
    const timelineParam = params.get('timeline');

    const serviceSelect = form.querySelector('[name="service"]');
    const messageArea = form.querySelector('[name="message"]');

    if (serviceParam && serviceSelect) {
      Array.from(serviceSelect.options).forEach((opt) => {
        if (opt.value.toLowerCase().includes(serviceParam.toLowerCase().slice(0, 10))) {
          serviceSelect.value = opt.value;
        }
      });
    }

    if ((stageParam || timelineParam) && messageArea && !messageArea.value) {
      messageArea.value = `Etapa actual: ${stageParam || 'Por definir'} | Plazo estimado: ${timelineParam || 'Por definir'}.\nDetalles del proyecto: `;
    }

    const feedbackBox = document.getElementById('form-feedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      const lines = [
        `Hola Qubit, soy *${payload.name || ''}*${payload.company ? ` (${payload.company})` : ''}.`,
        `• *Servicio:* ${payload.service || 'Desarrollo a medida'}`,
        `• *Correo:* ${payload.email || ''}`,
        payload.phone ? `• *Teléfono:* ${payload.phone}` : null,
        `• *Requerimiento:* ${payload.message || ''}`
      ].filter(Boolean);

      const target = getRandomWhatsApp();
      const waUrl = `https://wa.me/${target.phone}?text=${encodeURIComponent(lines.join('\n'))}`;

      // Open WhatsApp synchronously on user click so browsers don't block it
      window.open(waUrl, '_blank', 'noopener');

      // Optional silent background log if PHP backend is available
      fetch('api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...payload, assigned_to: target.name }),
        keepalive: true
      }).catch(() => {});

      form.reset();

      if (feedbackBox) {
        feedbackBox.className = 'mt-6 p-4 border border-zinc-700 rounded-2xl bg-zinc-900/80 text-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 summary-flash';
        feedbackBox.innerHTML = `
          <div class="flex items-center gap-2.5 text-sm font-medium text-white">
            <i class="fa-solid fa-circle-check text-white"></i>
            <span>Abriendo WhatsApp con ${target.name}...</span>
          </div>
          <a href="${waUrl}" target="_blank" rel="noopener" class="text-xs font-semibold text-zinc-300 hover:text-white underline shrink-0">
            Si no abrió, haz clic aquí →
          </a>
        `;
      }
    });
  }

  // 7. Back to Top
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      const visible = window.scrollY > 400;
      backToTopBtn.classList.toggle('scale-100', visible);
      backToTopBtn.classList.toggle('opacity-100', visible);
      backToTopBtn.classList.toggle('scale-0', !visible);
      backToTopBtn.classList.toggle('opacity-0', !visible);
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
