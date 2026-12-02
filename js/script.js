/* ==========================================================================
   MUHAMMED MURSHID P - Cloud & DevOps Portfolio Interactive Script
   Pure Vanilla JavaScript (Zero build tools, zero backend required)
   ========================================================================== */

(() => {
  'use strict';

  /**
   * EDITABLE SOCIAL PROFILE LINKS
   * Add your actual GitHub and LinkedIn profile URLs below (or edit them directly in index.html).
   */
  const PROFILE_LINKS = {
    github: '',
    linkedin: '',
  };

  const HERO_ROLES = [
    'Cloud Computing Enthusiast',
    'AWS Learner',
    'Linux & DevOps Explorer',
    'Automation Enthusiast',
  ];

  const PROJECTS_DATA = {
    whitecard: {
      eyebrow: 'PROJECT 01 // DIGITAL IDENTITY',
      title: 'International White Card – Global ID System',
      image: 'images/project-whitecard.png',
      alt: 'Interface preview for International White Card Global ID System',
      description:
        'Developed a secure international identification system designed to connect multiple identity documents in a unified digital platform.',
      features: [
        'Supports linking identity documents such as passports, driving licences and Aadhaar.',
        'Digital identity verification.',
        'International document access.',
        'Identity registration and verification interfaces.',
        'Dashboard UI design.',
      ],
      technologies: ['Figma', 'HTML', 'C', 'Database Management'],
    },
    hospital: {
      eyebrow: 'PROJECT 02 // HEALTHCARE PLATFORM',
      title: 'Hospital Management System',
      image: 'images/project-hospital.png',
      alt: 'Interface preview for Hospital Management System with AI-assisted X-ray diagnostics',
      description:
        'Developed a multi-feature medical platform designed to improve hospital workflow management.',
      features: [
        'Doctor appointment booking.',
        'Time-slot selection.',
        'Room booking management.',
        'AI-assisted X-ray reading module for basic visual diagnostics.',
        'Patient, doctor and administrator interfaces.',
      ],
      technologies: ['HTML', 'C', 'UI/UX', 'Database'],
    },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* --------------------------------------------------------------------------
     Toast Utility
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Preloader
     -------------------------------------------------------------------------- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hide = () => preloader.classList.add('is-hidden');
    if (prefersReducedMotion) {
      hide();
      return;
    }

    const delay = document.readyState === 'complete' ? 350 : 480;
    setTimeout(hide, delay);
  }

  /* --------------------------------------------------------------------------
     Sticky Header & Mobile Navigation
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');

    const updateHeaderScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    updateHeaderScroll();
    window.addEventListener('scroll', updateHeaderScroll, { passive: true });

    const closeMenu = () => {
      if (!navMenu || !navToggle) return;
      navMenu.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('menu-open');
    };

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('is-open');
        navToggle.classList.toggle('is-open', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
        document.body.classList.toggle('menu-open', isOpen);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('click', (event) => {
        if (
          navMenu.classList.contains('is-open') &&
          !navMenu.contains(event.target) &&
          !navToggle.contains(event.target)
        ) {
          closeMenu();
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
          closeMenu();
          navToggle.focus();
        }
      });
    }

    // Active section indicator via IntersectionObserver
    const sectionIds = Array.from(navLinks)
      .map((link) => link.getAttribute('data-section'))
      .filter(Boolean);

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-section') === id);
            });
          });
        },
        {
          rootMargin: '-35% 0px -50% 0px',
          threshold: 0.05,
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* --------------------------------------------------------------------------
     Hero Subtitle Rotator
     -------------------------------------------------------------------------- */
  function initRoleRotator() {
    const target = document.getElementById('rotating-role');
    if (!target || prefersReducedMotion || HERO_ROLES.length < 2) return;

    let index = 0;
    setInterval(() => {
      target.classList.add('is-fading');
      setTimeout(() => {
        index = (index + 1) % HERO_ROLES.length;
        target.textContent = HERO_ROLES[index];
        target.classList.remove('is-fading');
      }, 280);
    }, 2900);
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animations (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (items.length === 0) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.getAttribute('data-delay') || 0);
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          obs.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        const delay = Number(el.getAttribute('data-delay') || 0);
        setTimeout(() => el.classList.add('is-visible'), delay);
      } else {
        observer.observe(el);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Skills Category Filter
     -------------------------------------------------------------------------- */
  function initSkillFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const groups = document.querySelectorAll('.skill-group');
    if (filterButtons.length === 0 || groups.length === 0) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });

        groups.forEach((group) => {
          const cat = group.getAttribute('data-category');
          const visible = selected === 'all' || cat === selected;
          group.classList.toggle('is-hidden', !visible);
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Subtle 3D Card Tilt (Desktop Pointer Only)
     -------------------------------------------------------------------------- */
  function initCardTilt() {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const cards = document.querySelectorAll('[data-tilt]');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 6).toFixed(2);
        const rotateY = (x * 6).toFixed(2);
        card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* --------------------------------------------------------------------------
     Custom Desktop Neon Cursor
     -------------------------------------------------------------------------- */
  function initCustomCursor() {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;

    const interactiveSelector = 'a, button, input, textarea, [data-interactive]';

    document.addEventListener(
      'mousemove',
      (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        if (!isVisible) {
          ringX = mouseX;
          ringY = mouseY;
          isVisible = true;
        }
        dot.style.opacity = '1';
        ring.style.opacity = '1';
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

        const overInteractive = Boolean(event.target.closest(interactiveSelector));
        ring.classList.toggle('is-hover', overInteractive);
      },
      { passive: true }
    );

    document.addEventListener('mousedown', () => ring.classList.add('is-pressed'));
    document.addEventListener('mouseup', () => ring.classList.remove('is-pressed'));

    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(animateRing);
    }

    requestAnimationFrame(animateRing);
  }

  /* --------------------------------------------------------------------------
     Lightweight Background Particle Stream (Canvas)
     -------------------------------------------------------------------------- */
  function initParticles() {
    if (prefersReducedMotion) return;

    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let animId = null;

    function setupSize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = width < 768 ? 18 : 34;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        alpha: Math.random() * 0.45 + 0.2,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(25, 230, 140, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(25, 230, 140, ${(1 - dist / 130) * 0.12})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(tick);
    }

    setupSize();
    animId = requestAnimationFrame(tick);

    window.addEventListener('resize', setupSize, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        animId = requestAnimationFrame(tick);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Project Details Modal
     -------------------------------------------------------------------------- */
  function initProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;

    const modalImg = document.getElementById('modal-image');
    const modalEyebrow = document.getElementById('modal-eyebrow');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-description');
    const modalFeatures = document.getElementById('modal-features');
    const modalTags = document.getElementById('modal-tags');
    const closeBtn = document.getElementById('modal-close-btn');
    const openBtns = document.querySelectorAll('.view-project-btn');
    const closeTriggers = modal.querySelectorAll('[data-close-modal]');

    let lastFocused = null;

    function openModal(projectId) {
      const data = PROJECTS_DATA[projectId];
      if (!data) return;

      lastFocused = document.activeElement;
      modalImg.src = data.image;
      modalImg.alt = data.alt;
      modalEyebrow.textContent = data.eyebrow;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;

      modalFeatures.innerHTML = '';
      data.features.forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        modalFeatures.appendChild(li);
      });

      modalTags.innerHTML = '';
      data.technologies.forEach((tech) => {
        const span = document.createElement('span');
        span.className = 'tech-tag';
        span.textContent = tech;
        modalTags.appendChild(span);
      });

      modal.hidden = false;
      document.body.classList.add('modal-open');
      closeBtn.focus();
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove('modal-open');
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    openBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.getAttribute('data-project-id'));
      });
    });

    closeBtn.addEventListener('click', closeModal);
    closeTriggers.forEach((el) => el.addEventListener('click', closeModal));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Contact Actions, Editable Social Links, Copy Email & CV Download
     -------------------------------------------------------------------------- */
  function initContactAndDownloads() {
    // Sync optional editable links from PROFILE_LINKS
    const githubLink = document.getElementById('github-link');
    const linkedinLink = document.getElementById('linkedin-link');

    if (githubLink && PROFILE_LINKS.github) {
      githubLink.href = PROFILE_LINKS.github;
      githubLink.removeAttribute('data-placeholder');
    }
    if (linkedinLink && PROFILE_LINKS.linkedin) {
      linkedinLink.href = PROFILE_LINKS.linkedin;
      linkedinLink.removeAttribute('data-placeholder');
    }

    [githubLink, linkedinLink].forEach((link) => {
      if (!link) return;
      link.addEventListener('click', () => {
        if (link.getAttribute('data-placeholder') === 'true') {
          showToast('Tip: Update your personal profile URL in index.html or js/script.js');
        }
      });
    });

    // Copy email
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.getAttribute('data-copy') || 'pmurshid6002@gmail.com';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const temp = document.createElement('input');
            temp.value = email;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            temp.remove();
          }
          showToast('Email copied: ' + email);
        } catch {
          showToast('Email: ' + email);
        }
      });
    }

    // Download CV toast feedback
    const cvBtn = document.getElementById('download-cv-btn');
    if (cvBtn) {
      cvBtn.addEventListener('click', () => {
        showToast('Downloading Muhammed_Murshid_P_CV.pdf...');
      });
    }

    // Static-friendly mailto composer form
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');

    if (form && feedback) {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        feedback.classList.remove('is-error');

        const name = document.getElementById('sender-name').value.trim();
        const email = document.getElementById('sender-email').value.trim();
        const subject = document.getElementById('sender-subject').value.trim();
        const message = document.getElementById('sender-message').value.trim();

        if (!name || !email || !subject || !message) {
          feedback.textContent = 'Please complete all fields before opening the email draft.';
          feedback.classList.add('is-error');
          return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          feedback.textContent = 'Please enter a valid email address.';
          feedback.classList.add('is-error');
          return;
        }

        const mailtoBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
        const mailtoUrl = `mailto:pmurshid6002@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(mailtoBody)}`;

        feedback.textContent = 'Opening your default email app with a pre-filled draft...';
        showToast('Opening email draft to pmurshid6002@gmail.com');
        window.location.href = mailtoUrl;
      });
    }

    // Current year in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* --------------------------------------------------------------------------
     Initialize All Modules
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initNavigation();
    initRoleRotator();
    initScrollReveal();
    initSkillFilters();
    initCardTilt();
    initCustomCursor();
    initParticles();
    initProjectModal();
    initContactAndDownloads();
  });
})();
