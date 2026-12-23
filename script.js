/* ==========================================================================
   Apex Global Protection — Interactive Behavior
   ========================================================================== */

(() => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header elevation on scroll
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  // Mobile navigation drawer
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link highlighting
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((sec) => sectionObserver.observe(sec));

  // Scroll reveal animation
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Regional agencies interactive tabs
  const agencyData = {
    loja: {
      title: 'Agencia Matriz — Loja',
      desc: 'Centro administrativo y coordinación operativa principal. Calle Bracamoros 46-11 y Padre Juan de Velasco. Atención comercial, reclutamiento y supervisión para toda la región sur.',
      phone: '+593 97 985 2836',
      services: 'Todos los servicios integrales'
    },
    quito: {
      title: 'Agencia Autorizada — Quito',
      desc: 'Cobertura estratégica para instituciones públicas, sedes corporativas, sector industrial, protección ejecutiva y respuesta rápida en el Distrito Metropolitano y alrededores.',
      phone: '+593 97 985 2836',
      services: 'Guardianía, ejecutiva y custodia'
    },
    guayaquil: {
      title: 'Agencia Autorizada — Guayaquil',
      desc: 'Operaciones de seguridad física, industrial, portuaria, custodia de valores y supervisión continua para empresas y entidades del litoral ecuatoriano.',
      phone: '+593 97 985 2836',
      services: 'Industrial, valores y vigilancia 24/7'
    },
    cuenca: {
      title: 'Agencia Autorizada — Cuenca',
      desc: 'Resguardo especializado para entidades financieras, instituciones educativas, comercios y proyectos corporativos en el Austro con supervisión en campo.',
      phone: '+593 97 985 2836',
      services: 'Guardianía, supervisión y CCTV'
    },
    ambato: {
      title: 'Agencia Autorizada — Ambato',
      desc: 'Atención ágil para la sierra centro en sectores comerciales, logísticos, industriales y conjuntos residenciales con personal debidamente acreditado.',
      phone: '+593 97 985 2836',
      services: 'Vigilancia física y reacción inmediata'
    }
  };

  const cityTabs = document.querySelectorAll('.city-tab');
  const cityTitle = document.getElementById('city-title');
  const cityDesc = document.getElementById('city-desc');
  const cityMeta = document.getElementById('city-meta');
  const netNodes = document.querySelectorAll('.net-node');

  cityTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.city;
      const data = agencyData[key];
      if (!data) return;

      cityTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      netNodes.forEach((node) => {
        node.classList.toggle('is-active', node.dataset.node === key);
      });

      if (cityTitle) cityTitle.textContent = data.title;
      if (cityDesc) cityDesc.textContent = data.desc;
      if (cityMeta) {
        cityMeta.innerHTML = `<span><strong>Tel:</strong> ${data.phone}</span><span><strong>Servicios:</strong> ${data.services}</span>`;
      }

      const citySelect = document.getElementById('city');
      if (citySelect) {
        const match = Array.from(citySelect.options).find(
          (opt) => opt.value.toLowerCase() === key
        );
        if (match) citySelect.value = match.value;
      }
    });
  });

  // Pre-select service when clicking CTA buttons
  document.querySelectorAll('[data-preselect]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-preselect');
      const select = document.getElementById('service');
      if (select && value) {
        select.value = value;
      }
    });
  });

  // Interactive Quote Form with WhatsApp handoff
  const form = document.getElementById('quote-form');
  const formError = document.getElementById('form-error');
  const formSuccess = document.getElementById('form-success');
  const successSummary = document.getElementById('success-summary');
  const waSendLink = document.getElementById('wa-send-link');
  const resetFormBtn = document.getElementById('reset-form-btn');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formError) formError.hidden = true;

      const fullName = form.fullName.value.trim();
      const company = form.company.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const city = form.city.value;
      const guards = form.guards.value;
      const service = form.service.value;
      const message = form.message.value.trim();

      if (!fullName || !email || !phone) {
        if (formError) {
          formError.textContent = 'Por favor complete su nombre, correo electrónico y teléfono.';
          formError.hidden = false;
        }
        return;
      }

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        if (formError) {
          formError.textContent = 'Por favor ingrese un correo electrónico válido.';
          formError.hidden = false;
        }
        return;
      }

      const waLines = [
        'Hola, deseo solicitar una cotización en *Apex Global Protection*:',
        `• *Nombre:* ${fullName}`,
        company ? `• *Empresa/Institución:* ${company}` : null,
        `• *Correo:* ${email}`,
        `• *Teléfono:* ${phone}`,
        `• *Ciudad:* ${city}`,
        `• *Servicio:* ${service}`,
        `• *Puestos estimados:* ${guards}`,
        message ? `• *Detalles:* ${message}` : null
      ].filter(Boolean);

      const waUrl = `https://wa.me/593979852836?text=${encodeURIComponent(waLines.join('\n'))}`;

      if (successSummary) {
        successSummary.textContent = `Gracias, ${fullName}. Preparamos su solicitud de "${service}" en ${city} (${guards}). Puede enviarla directamente por WhatsApp para atención prioritaria.`;
      }
      if (waSendLink) {
        waSendLink.setAttribute('href', waUrl);
      }

      form.hidden = true;
      if (formSuccess) formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && form && formSuccess) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      formSuccess.hidden = true;
      form.hidden = false;
    });
  }
})();
