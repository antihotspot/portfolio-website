/* =====================================================
   Ahmad Arsha Albar — Portfolio Interactions
   ===================================================== */
"use strict";

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------
   1. LOADING SCREEN
--------------------------------------------------- */
(function loadingScreen() {
  const loader = document.getElementById("loader");
  const barFill = document.getElementById("loaderBarFill");
  const percentEl = document.getElementById("loaderPercent");
  const typingEl = document.getElementById("loaderTyping");
  if (!loader) return;

  document.body.classList.add("no-scroll");

  // Typing text on the loader
  const phrase = "Building experience...";
  let i = 0;
  const typeTimer = setInterval(() => {
    typingEl.textContent = phrase.slice(0, i);
    i++;
    if (i > phrase.length) clearInterval(typeTimer);
  }, 55);

  // Fake progress
  let progress = 0;
  const progTimer = setInterval(() => {
    progress += Math.random() * 12 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progTimer);
      finish();
    }
    barFill.style.width = progress + "%";
    percentEl.textContent = Math.floor(progress) + "%";
  }, 130);

  function finish() {
    setTimeout(() => {
      loader.classList.add("hide");
      document.body.classList.remove("no-scroll");
      startEntrance();
    }, 350);
  }
})();

/* ---------------------------------------------------
   2. AOS INIT
--------------------------------------------------- */
if (window.AOS) {
  AOS.init({ duration: 800, once: true, offset: 80, easing: "ease-out-cubic", disable: prefersReduced });
}

/* ---------------------------------------------------
   3. HERO ENTRANCE + TYPED
--------------------------------------------------- */
function startEntrance() {
  // Typed.js headline
  if (window.Typed) {
    new Typed("#typed", {
      strings: [
        "IT Support",
        "Technical Support",
        "Helpdesk Specialist",
        "Junior Web Developer",
        "System Administrator",
      ],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1600,
      loop: true,
      smartBackspace: true,
    });
  }

  // GSAP subtle hero fade (in addition to AOS)
  if (window.gsap && !prefersReduced) {
    gsap.from(".hero-photo", { opacity: 0, scale: 0.92, duration: 1, ease: "power3.out" });
  }
}

/* ---------------------------------------------------
   4. NAVBAR: scroll state, mobile toggle, active links
--------------------------------------------------- */
(function navbar() {
  const nav = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  const linkEls = links.querySelectorAll("a");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    document.body.classList.toggle("no-scroll", open);
  });

  linkEls.forEach((a) => {
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("no-scroll");
    });
  });

  // Active link on scroll (scroll spy)
  const sections = [...document.querySelectorAll("main section[id]")];
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const id = e.target.id;
          linkEls.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
})();

/* ---------------------------------------------------
   5. SCROLL PROGRESS + BACK TO TOP
--------------------------------------------------- */
(function scrollUI() {
  const bar = document.getElementById("scrollProgress");
  const btt = document.getElementById("backToTop");

  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = scrolled + "%";
    btt.classList.toggle("show", h.scrollTop > 500);
  });

  btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();

/* ---------------------------------------------------
   6. ANIMATED COUNTERS
--------------------------------------------------- */
(function counters() {
  const els = document.querySelectorAll(".counter");
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const duration = 1600;
        const start = performance.now();

        function tick(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (p < 1) requestAnimationFrame(tick);
          else el.textContent = target.toFixed(decimals);
        }
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  els.forEach((el) => io.observe(el));
})();

/* ---------------------------------------------------
   7. SKILL BARS ANIMATION
--------------------------------------------------- */
(function skillBars() {
  const bars = document.querySelectorAll(".bar");
  const io = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        bar.style.setProperty("--w", bar.dataset.level + "%");
        bar.classList.add("animate");
        obs.unobserve(bar);
      });
    },
    { threshold: 0.4 }
  );
  bars.forEach((b) => io.observe(b));
})();

/* ---------------------------------------------------
   8. CURSOR GLOW (desktop only)
--------------------------------------------------- */
(function cursorGlow() {
  const glow = document.getElementById("cursorGlow");
  if (!glow || window.matchMedia("(pointer: coarse)").matches) {
    if (glow) glow.style.display = "none";
    return;
  }
  let x = window.innerWidth / 2, y = window.innerHeight / 2;
  let cx = x, cy = y;

  window.addEventListener("mousemove", (e) => { x = e.clientX; y = e.clientY; });
  window.addEventListener("mouseout", () => (glow.style.opacity = "0"));
  window.addEventListener("mouseover", () => (glow.style.opacity = "1"));

  function render() {
    cx += (x - cx) * 0.12;
    cy += (y - cy) * 0.12;
    glow.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(render);
  }
  render();
})();

/* ---------------------------------------------------
   9. TILT EFFECT on cards / photo
--------------------------------------------------- */
(function tilt() {
  if (window.matchMedia("(pointer: coarse)").matches || prefersReduced) return;
  const els = document.querySelectorAll(".tilt");
  els.forEach((el) => {
    const strength = 8;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${px * strength}deg) rotateX(${-py * strength}deg) translateY(-6px)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
})();

/* ---------------------------------------------------
   10. BUTTON RIPPLE
--------------------------------------------------- */
(function ripple() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const circle = document.createElement("span");
      const d = Math.max(btn.clientWidth, btn.clientHeight);
      const r = btn.getBoundingClientRect();
      circle.className = "ripple";
      circle.style.width = circle.style.height = d + "px";
      circle.style.left = e.clientX - r.left - d / 2 + "px";
      circle.style.top = e.clientY - r.top - d / 2 + "px";
      btn.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });
})();

/* ---------------------------------------------------
   11. PARALLAX BLOBS (mouse)
--------------------------------------------------- */
(function parallax() {
  if (prefersReduced) return;
  const blobs = document.querySelectorAll(".blob");
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    blobs.forEach((b, idx) => {
      const depth = (idx + 1) * 14;
      b.style.marginLeft = x * depth + "px";
      b.style.marginTop = y * depth + "px";
    });
  });
})();

/* ---------------------------------------------------
   12. PARTICLE BACKGROUND (lightweight canvas)
--------------------------------------------------- */
(function particles() {
  const canvas = document.getElementById("particles");
  if (!canvas || prefersReduced) return;
  const ctx = canvas.getContext("2d");
  let w, h, pts, raf;
  const COUNT = window.innerWidth < 768 ? 40 : 80;
  const MAX_DIST = 130;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function init() {
    pts = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 245, 255, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MAX_DIST) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(124, 58, 237, ${0.16 * (1 - dist / MAX_DIST)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  }

  resize(); init(); draw();
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); init(); draw(); });
})();

/* ---------------------------------------------------
   13. CONTACT FORM (mailto handoff)
--------------------------------------------------- */
(function contactForm() {
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      note.textContent = "Mohon lengkapi semua kolom.";
      return;
    }
    const subject = encodeURIComponent(`Pesan dari ${name}`);
    const body = encodeURIComponent(`${message}\n\nDari: ${name} (${email})`);
    window.location.href = `mailto:albar2569@gmail.com?subject=${subject}&body=${body}`;
    note.textContent = "Membuka aplikasi email Anda...";
    form.reset();
  });
})();

/* ---------------------------------------------------
   14. FOOTER YEAR
--------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();
