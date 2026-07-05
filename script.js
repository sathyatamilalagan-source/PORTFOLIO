/* =========================================================
   PORTFOLIO SCRIPT
   Vanilla JS only — no dependencies.
   ========================================================= */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Loader ---------------- */
  window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (!loader) return;
    setTimeout(() => loader.classList.add("is-hidden"), 400);
  });

  /* ---------------- Navbar scroll state ---------------- */
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    if (window.scrollY > 12) navbar.classList.add("is-scrolled");
    else navbar.classList.remove("is-scrolled");
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile nav toggle ---------------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------------- Active link on scroll ---------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-link");
  const activeLinkObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active-link", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((section) => activeLinkObserver.observe(section));

  /* ---------------- Scroll reveal ---------------- */
  const revealEls = document.querySelectorAll(".reveal-up");
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = prefersReducedMotion ? "0s" : `${Math.min(i % 4, 3) * 0.08}s`;
    revealObserver.observe(el);
  });

  /* ---------------- Typing animation ---------------- */
  const typedTextEl = document.getElementById("typedText");
  const typingWords = ["reliable circuits.", "stable control systems.", "clean wiring layouts.", "working systems."];
  let wordIndex = 0, charIndex = 0, isDeleting = false;

  function typeLoop() {
    if (!typedTextEl) return;
    const currentWord = typingWords[wordIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedTextEl.textContent = currentWord.substring(0, charIndex);

    let delay = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = 1400;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
      delay = 400;
    }

    setTimeout(typeLoop, delay);
  }
  if (typedTextEl) {
    if (prefersReducedMotion) {
      typedTextEl.textContent = typingWords[0];
    } else {
      typeLoop();
    }
  }

  /* ---------------- Counter animation ---------------- */
  const statNumbers = document.querySelectorAll(".stat-number");
  const counterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-target"), 10) || 0;
        if (prefersReducedMotion) {
          el.textContent = target;
          obs.unobserve(el);
          return;
        }
        let current = 0;
        const duration = 1200;
        const stepTime = Math.max(Math.floor(duration / Math.max(target, 1)), 16);
        const timer = setInterval(() => {
          current += 1;
          el.textContent = current;
          if (current >= target) clearInterval(timer);
        }, stepTime);
        obs.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  statNumbers.forEach((el) => counterObserver.observe(el));

  /* ---------------- Skill bars / score bars ---------------- */
  const meterEls = document.querySelectorAll(".skill-meter-fill, .score-fill");
  const meterObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const level = el.getAttribute("data-level") || el.getAttribute("data-score") || "0";
        requestAnimationFrame(() => {
          el.style.width = `${level}%`;
        });
        obs.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  meterEls.forEach((el) => meterObserver.observe(el));

  /* ---------------- Cursor glow ---------------- */
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
      cursorGlow.classList.add("is-active");
    });
    document.addEventListener("mouseleave", () => cursorGlow.classList.remove("is-active"));
  }

  /* ---------------- Button ripple ---------------- */
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------- Back to top ---------------- */
  const backToTop = document.getElementById("backToTop");
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ---------------- Footer year ---------------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------------- Contact form (front-end only) ---------------- */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      formStatus.textContent = "Please fill in every field before sending.";
      return;
    }
    // NOTE: This is a front-end only demo. Connect this to a real backend,
    // form service (e.g. Formspree), or mailto link to actually receive messages.
    formStatus.textContent = "Message ready — connect this form to a backend or form service to send it.";
    contactForm.reset();
  });

  /* ---------------- Circuit canvas background (hero) ---------------- */
  const canvas = document.getElementById("circuitCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width, height, nodes, animationId;
    const COLORS = ["#7C3AED", "#A855F7", "#06B6D4"];

    function resize() {
      const hero = canvas.parentElement;
      width = canvas.width = hero.offsetWidth;
      height = canvas.height = hero.offsetHeight;
      initNodes();
    }

    function initNodes() {
      const count = Math.max(18, Math.floor((width * height) / 55000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        pulse: Math.random() * Math.PI * 2,
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);
      const maxDist = Math.min(width, height) * 0.18;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        a.pulse += 0.02;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.18 * (1 - dist / maxDist)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        const glow = 0.6 + Math.sin(n.pulse) * 0.4;
        ctx.beginPath();
        ctx.fillStyle = n.color;
        ctx.globalAlpha = glow;
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationId = requestAnimationFrame(step);
    }

    window.addEventListener("resize", () => {
      cancelAnimationFrame(animationId);
      resize();
      step();
    });

    resize();
    step();
  }
})();
