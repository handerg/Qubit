// Qubit Web - Monochrome Edition
(function () {
  const WHATSAPP_MAIN = '584125855123'; // Hander Gonzalez

  // 1. Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    const spans = menuBtn.querySelectorAll('span');

    const toggleMenu = () => {
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        if (spans.length === 3) {
          spans[0].style.transform = 'rotate(0) translate(0)';
          spans[1].style.opacity = '1';
          spans[2].style.transform = 'rotate(0) translate(0)';
        }
      } else {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (spans.length === 3) {
          spans[0].style.transform = 'rotate(45deg) translate(2px, -2px)';
          spans[1].style.opacity = '0';
          spans[2].style.transform = 'rotate(-45deg) translate(2px, 2px)';
        }
      }
    };

    menuBtn.addEventListener('click', toggleMenu);
    document.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (mobileMenu.classList.contains('open')) toggleMenu();
      });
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

    const updateEstimatorUI = () => {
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
      }

      const msg = `Hola equipo de Qubit, me interesa cotizar un proyecto:\n• Solución: ${state.type}\n• Etapa actual: ${state.stage}\n• Plazo deseado: ${state.timeline}\n¿Podemos conversar?`;
      if (waBtn) {
        waBtn.href = `https://wa.me/${WHATSAPP_MAIN}?text=${encodeURIComponent(msg)}`;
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
        updateEstimatorUI();
      });
    });

    updateEstimatorUI();
  }

  // 6. Contact Form Submission -> Local Server Backend (api/contact.php)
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
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!submitBtn) return;

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      const originalHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> <span>Enviando...</span>';
      submitBtn.disabled = true;
      submitBtn.classList.add('opacity-70', 'cursor-not-allowed');

      const waText = `Hola Qubit, soy ${payload.name || ''}${payload.company ? ' (' + payload.company + ')' : ''}.\n• Servicio: ${payload.service || 'Desarrollo a medida'}\n• Correo: ${payload.email || ''}\n• Requerimiento: ${payload.message || ''}`;
      const waUrl = `https://wa.me/${WHATSAPP_MAIN}?text=${encodeURIComponent(waText)}`;

      try {
        const res = await fetch('api/contact.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          throw new Error(data.error || 'Error al registrar solicitud');
        }

        form.reset();
        if (feedbackBox) {
          feedbackBox.className = 'mt-6 p-5 border border-zinc-700 rounded-2xl bg-zinc-900/80 text-zinc-200 space-y-3';
          feedbackBox.innerHTML = `
            <div class="flex items-center gap-2 font-semibold text-white">
              <i class="fa-solid fa-circle-check"></i>
              <span>¡Solicitud registrada con éxito! (Ticket #${data.id || 'QB'})</span>
            </div>
            <p class="text-xs md:text-sm text-zinc-400">También puedes continuar directamente por WhatsApp con tu resumen pre-cargado:</p>
            <a href="${waUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs md:text-sm hover:bg-zinc-200 transition">
              <i class="fa-brands fa-whatsapp text-base"></i>
              <span>Continuar por WhatsApp</span>
            </a>
          `;
        }
      } catch (err) {
        if (feedbackBox) {
          feedbackBox.className = 'mt-6 p-5 border border-zinc-700 rounded-2xl bg-zinc-900/80 text-zinc-200 space-y-3';
          feedbackBox.innerHTML = `
            <p class="text-sm text-zinc-300">Envía tu requerimiento directamente a nuestro WhatsApp:</p>
            <a href="${waUrl}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition">
              <i class="fa-brands fa-whatsapp text-base"></i>
              <span>Enviar por WhatsApp</span>
            </a>
          `;
        }
      } finally {
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
        submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
      }
    });
  }

  // 7. Back to Top
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.remove('scale-0');
        backToTopBtn.classList.add('scale-100');
      } else {
        backToTopBtn.classList.remove('scale-100');
        backToTopBtn.classList.add('scale-0');
      }
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
