/* ==========================================================================
   Deepika C — Personal Portfolio Interactions
   ========================================================================== */

(() => {
  'use strict';

  const CERTIFICATES = [
    {
      title: 'Foundation Course on Applied Machine Learning and AI (30 Hours)',
      issuer: 'Confederation of Indian Industry (CII) · HP Centre for AI · INDIAai',
      date: 'Issued October 7, 2026',
      badge: 'Featured · 30 Hours',
      details: 'Recognised by NCVET (Certificate No. 23CII-FJ26-57935). Successfully cleared the 30-hour foundational assessment on Applied Machine Learning and Artificial Intelligence.',
      image: 'assets/certificates/cii-applied-ml-ai.jpg'
    },
    {
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'Tata & Forage',
      date: 'Completed November 15, 2026',
      badge: 'Featured · Simulation',
      details: 'Completed practical tasks in exploratory data analysis and risk profiling, predicting delinquency with AI, business reporting & data storytelling, and implementing an AI-driven collections strategy.',
      image: 'assets/certificates/tata-genai-data-analytics.jpg'
    },
    {
      title: 'Resume Writing with AI Support Job Simulation',
      issuer: 'Forage Foundations',
      date: 'Completed December 2, 2026',
      badge: 'Featured · Simulation',
      details: 'Completed practical tasks in decoding job descriptions, translating experience into resume content, making resumes reviewer-ready, and addressing skill gaps.',
      image: 'assets/certificates/forage-resume-writing-ai.jpg'
    },
    {
      title: 'BCG X – GenAI Job Simulation',
      issuer: 'BCG X & Forage',
      date: 'Completed November 18, 2026',
      badge: 'Featured · Simulation',
      details: 'Completed practical tasks in data extraction and initial analysis, and developing an AI-powered financial chatbot.',
      image: 'assets/certificates/bcgx-genai-simulation.jpg'
    },
    {
      title: 'Using AI in the Workplace Job Simulation',
      issuer: 'Forage Academy',
      date: 'Completed December 2, 2026',
      badge: 'Simulation',
      details: 'Completed practical tasks in recognizing AI opportunities, working smarter with AI, verifying outputs, and delivering with confidence.',
      image: 'assets/certificates/forage-ai-workplace.jpg'
    },
    {
      title: 'Game On: Imagine the Impossible',
      issuer: 'Google Student Ambassador Program 2026',
      date: 'November 28, 2026',
      badge: 'Google Program',
      details: 'Actively participated in the Product Trial organized under the Google Student Ambassador Program 2026, creating an original game concept using Gemini.',
      image: 'assets/certificates/google-game-on.jpg'
    },
    {
      title: 'Top Fest Stall Creator: Build Your Fest Stall Edition',
      issuer: 'Google Student Ambassador Program',
      date: 'October 4, 2026',
      badge: 'Google Program',
      details: 'Awarded for transforming a unique idea into an original brand experience using Gemini and creating a standout stall concept.',
      image: 'assets/certificates/google-top-fest-stall.jpg'
    },
    {
      title: 'Product Understanding — Google Student Ambassador',
      issuer: 'Google Student Ambassador Program 2026',
      date: 'October 4, 2026',
      badge: 'Google Program',
      details: 'Certificate of Participation for Product Understanding conducted under the Google Student Ambassador Program 2026 at Panimalar Engineering College.',
      image: 'assets/certificates/google-product-understanding.jpg'
    },
    {
      title: 'Communication Skills — Passport to Earning',
      issuer: 'UNICEF · YuWaah! (Generation Unlimited)',
      date: 'October 17, 2026',
      badge: '100% Score',
      details: 'Successfully completed the Communication Skills course offered by Passport to Earning (P2E) Skills with a score of 100%.',
      image: 'assets/certificates/unicef-communication-skills.jpg'
    }
  ];

  // --- Navbar Scroll & Mobile Menu ---
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const updateNavbar = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.id;
      }
    });

    navItems.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navItems.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // --- Scroll Reveal ---
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // --- Certificate Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      certCards.forEach((card) => {
        const category = card.dataset.category;
        const show =
          filter === 'all' ||
          (filter === 'featured' && category === 'featured') ||
          (filter === 'additional' && category === 'additional');

        card.classList.toggle('hidden-cert', !show);
        if (show) {
          card.classList.add('visible');
        }
      });
    });
  });

  // --- Certificate Lightbox Modal ---
  const modal = document.getElementById('cert-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalIssuer = document.getElementById('modal-issuer');
  const modalDate = document.getElementById('modal-date');
  const modalDetails = document.getElementById('modal-details');
  const modalOpenRaw = document.getElementById('modal-open-raw');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  let activeCertIndex = 0;

  const renderModal = (index) => {
    activeCertIndex = (index + CERTIFICATES.length) % CERTIFICATES.length;
    const cert = CERTIFICATES[activeCertIndex];
    modalImg.src = cert.image;
    modalImg.alt = `${cert.title} certificate`;
    modalBadge.textContent = cert.badge;
    modalTitle.textContent = cert.title;
    modalIssuer.textContent = `Issued by: ${cert.issuer}`;
    modalDate.textContent = cert.date;
    modalDetails.textContent = cert.details;
    modalOpenRaw.href = cert.image;
  };

  const openModal = (index) => {
    renderModal(index);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.view-cert-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.certIndex || 0);
      openModal(idx);
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => renderModal(activeCertIndex - 1));
  modalNext?.addEventListener('click', () => renderModal(activeCertIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderModal(activeCertIndex - 1);
    if (e.key === 'ArrowRight') renderModal(activeCertIndex + 1);
  });

  // --- Toast & Copy Email ---
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${text} to clipboard`);
      } catch {
        showToast(`Email: ${text}`);
      }
    });
  });

  // --- Contact Form ---
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      formFeedback.textContent = 'Please fill in all fields before sending.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formFeedback.textContent = 'Please enter a valid email address.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    const mailtoUrl = `mailto:deepikac.aiml@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Deepika,\n\nFrom: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailtoUrl;

    formFeedback.textContent = `Thank you, ${name}! Your message is ready — opening your mail app or feel free to email deepikac.aiml@gmail.com directly.`;
    formFeedback.className = 'form-feedback success';
    showToast('Message prepared successfully');
    contactForm.reset();
  });

  // --- Subtle Neural Network Canvas ---
  const canvas = document.getElementById('neural-canvas');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(48, Math.floor((width * height) / 28000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(167, 139, 250, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 145) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize, { passive: true });
  }
})();
