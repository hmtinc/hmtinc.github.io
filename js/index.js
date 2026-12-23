(() => {
  "use strict";

  /* -------------------------------------------------------
     Project Data (grounded strictly in repository assets)
  ------------------------------------------------------- */
  const QUANTARIAT_SVG = `
    <svg viewBox="0 0 180 100" width="100%" height="100%" fill="none" aria-hidden="true">
      <path d="M0 78H180M0 52H180M0 26H180" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <path d="M12 82 L36 74 L56 76 L76 58 L98 62 L120 40 L142 46 L168 18" stroke="#b4b4b4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="168" cy="18" r="3" fill="#60a5fa"/>
      <text x="14" y="22" fill="#b4b4b4" font-family="Quicksand, Avenir Next, sans-serif" font-size="11" letter-spacing="0.14em">QUANTARIAT</text>
    </svg>
  `;

  const PROJECTS = [
    {
      id: "z80-swift",
      title: "Z80 Swift",
      shortTitle: "Z80 Swift",
      category: "systems",
      categoryLabel: "Systems",
      tech: "Swift · Emulator",
      description:
        "Cycle-accurate Zilog Z80 emulator in Swift, targeting a portable cross-platform core.",
      image: "images/project-cards/z80.png",
      alt: "Z80 Swift microprocessor emulator",
      artClass: "is-light-art",
      href: "https://github.com/hmtinc/Z80-Swift",
      cta: "View Source",
      external: true
    },
    {
      id: "latex-notes",
      title: "LaTeX Notes",
      shortTitle: "LaTeX Notes",
      category: "notes",
      categoryLabel: "Web & Notes",
      tech: "LaTeX · PHP",
      description:
        "University of Waterloo CS notes typeset in LaTeX, served via a PHP web utility.",
      image: "images/project-cards/latex.png",
      alt: "Sample typeset CS course notes",
      artClass: "is-code-art",
      href: "https://github.com/hmtinc/Latex-Notes",
      cta: "View Collection",
      external: true
    },
    {
      id: "project-flare",
      title: "Project Flare",
      shortTitle: "Project Flare",
      category: "games",
      categoryLabel: "Games",
      tech: "Unity · C#",
      description:
        "Third-person survival shooter in Unity (C#) built with minimal third-party assets.",
      image: "images/project-cards/flare.png",
      alt: "Project Flare Unity raycast preview",
      artClass: "",
      href: "https://github.com/hmtinc/Project-Flare",
      cta: "View Source",
      external: true
    },
    {
      id: "phoenix",
      title: "Phoenix: Rise of the Fallen",
      shortTitle: "Phoenix RPG",
      category: "games",
      categoryLabel: "Games",
      tech: "VB.NET · Engine",
      description:
        "2D RPG and custom game engine crafted from scratch in VB.NET.",
      image: "images/project-cards/phx.png",
      alt: "Phoenix Rise of the Fallen emblem",
      artClass: "",
      href: "https://github.com/hmtinc",
      cta: "View on GitHub",
      external: true
    },
    {
      id: "quantariat",
      title: "Quantariat",
      shortTitle: "Quantariat",
      category: "systems",
      categoryLabel: "Systems",
      tech: "Local-First",
      description:
        "Local statistical software for tracking signals and portfolio optimization.",
      svg: QUANTARIAT_SVG,
      artClass: "is-quantariat",
      href: "quantariat/",
      cta: "Open Page",
      external: false
    }
  ];

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CONTACT_EMAIL = "mail@harshmistry.ca";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => {
        if (!toast.classList.contains("is-visible")) toast.hidden = true;
      }, 240);
    }, 2200);
  }

  function renderProjectMedia(project) {
    if (project.svg) return project.svg;
    return `<img src="${project.image}" alt="${project.alt}" loading="lazy">`;
  }

  /* -------------------------------------------------------
     Theme Toggle (persisted)
  ------------------------------------------------------- */
  const themeBtn = $("#theme-toggle");
  const savedTheme = localStorage.getItem("hm-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  function syncThemeColorMeta() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isLight ? "#f3f1eb" : "#070709");
  }
  syncThemeColorMeta();

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("hm-theme", next);
    syncThemeColorMeta();
    showToast(next === "light" ? "Paper light theme" : "Obsidian dark theme");
  }

  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  /* -------------------------------------------------------
     Canvas Pointer Spotlight
  ------------------------------------------------------- */
  const canvasCard = $(".canvas-card");
  if (canvasCard && !REDUCED_MOTION) {
    canvasCard.addEventListener("pointermove", (e) => {
      const rect = canvasCard.getBoundingClientRect();
      canvasCard.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      canvasCard.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    });
  }

  /* -------------------------------------------------------
     Static 5-Project Index Row (with hover thumbnail preview)
  ------------------------------------------------------- */
  const projectIndex = $("#project-index");
  if (projectIndex) {
    projectIndex.innerHTML = PROJECTS.map((project, idx) => {
      const targetAttr = project.external ? 'target="_blank" rel="noopener noreferrer"' : "";
      const num = String(idx + 1).padStart(2, "0");
      return `
        <a class="index-item" href="${project.href}" ${targetAttr}>
          <div class="index-preview ${project.artClass}" aria-hidden="true">
            ${renderProjectMedia(project)}
          </div>
          <div class="index-top mono">
            <span class="index-num">${num}</span>
            <svg class="index-arrow" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"/>
              <polyline points="7 7 17 7 17 17"/>
            </svg>
          </div>
          <div class="index-title">${project.shortTitle}</div>
          <div class="index-tech mono">${project.tech}</div>
        </a>
      `;
    }).join("");
  }

  /* -------------------------------------------------------
     Projects Gallery Modal + Category Filtering
  ------------------------------------------------------- */
  const projectsGrid = $("#projects-grid");

  function renderProjectsGrid(filter = "all") {
    if (!projectsGrid) return;
    const filtered =
      filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered
      .map((project) => {
        const targetAttr = project.external ? 'target="_blank" rel="noopener noreferrer"' : "";
        return `
          <article class="project-item">
            <div class="project-item-media ${project.artClass}">
              ${renderProjectMedia(project)}
            </div>
            <div class="project-item-content">
              <div class="project-item-meta mono">
                <span>${project.categoryLabel}</span>
                <span class="project-item-tech">${project.tech}</span>
              </div>
              <h3 class="project-item-title">${project.title}</h3>
              <p class="project-item-desc">${project.description}</p>
              <a class="project-item-link" href="${project.href}" ${targetAttr}>
                <span>${project.cta}</span>
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="7" y1="17" x2="17" y2="7"/>
                  <polyline points="7 7 17 7 17 17"/>
                </svg>
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  renderProjectsGrid("all");

  $$("#project-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("#project-filters .filter-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderProjectsGrid(btn.dataset.filter || "all");
    });
  });

  /* -------------------------------------------------------
     Accessible Modal System (Lazy PDF Load)
  ------------------------------------------------------- */
  let activeModal = null;
  let lastFocused = null;
  let resumeLoaded = false;

  const resumeIframe = $("#resume-iframe");
  const pdfSkeleton = $("#pdf-skeleton");

  if (resumeIframe) {
    resumeIframe.addEventListener("load", () => {
      if (pdfSkeleton) pdfSkeleton.classList.add("is-hidden");
    });
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (activeModal && activeModal !== modal) closeModal();

    lastFocused = document.activeElement;
    activeModal = modal;
    modal.hidden = false;

    if (id === "resume-modal" && resumeIframe && !resumeLoaded) {
      const src = resumeIframe.getAttribute("data-src");
      if (src) {
        resumeIframe.setAttribute("src", src);
        resumeLoaded = true;
      }
    }

    requestAnimationFrame(() => modal.classList.add("is-open"));
    const closeBtn = $(".modal-close", modal);
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    const modal = activeModal;
    activeModal = null;
    modal.classList.remove("is-open");
    setTimeout(() => {
      if (!modal.classList.contains("is-open")) modal.hidden = true;
    }, 240);
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  $$("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger.dataset.openModal));
  });

  $$("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  $$(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  });

  /* -------------------------------------------------------
     Copy Email + Contact Form
  ------------------------------------------------------- */
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      showToast(`Copied ${CONTACT_EMAIL}`);
    } catch {
      const fallback = document.createElement("input");
      fallback.value = CONTACT_EMAIL;
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand("copy");
      document.body.removeChild(fallback);
      showToast(`Copied ${CONTACT_EMAIL}`);
    }
  }

  const copyBtn = $("#copy-email-btn");
  const modalCopyBtn = $("#modal-copy-email");
  if (copyBtn) copyBtn.addEventListener("click", copyEmail);
  if (modalCopyBtn) modalCopyBtn.addEventListener("click", copyEmail);

  const contactForm = $("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#contact-name").value.trim();
      const email = $("#contact-email").value.trim();
      const message = $("#contact-message").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill out all fields");
        return;
      }

      const subject = encodeURIComponent(`Message from ${name} via harshmistry.ca`);
      const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
      contactForm.reset();
      closeModal();
    });
  }

  /* -------------------------------------------------------
     Modal Dismissal (Escape key for accessibility)
  ------------------------------------------------------- */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeModal) {
      e.preventDefault();
      closeModal();
    }
  });

  /* -------------------------------------------------------
     Ambient Interactive Coordinate Constellation Canvas
  ------------------------------------------------------- */
  function initAmbientField() {
    const canvas = $("#ambient-field");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(60, Math.max(24, Math.floor((width * height) / 25000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.8
      }));
    }

    function drawFrame() {
      const styles = getComputedStyle(document.documentElement);
      const dotColor = styles.getPropertyValue("--canvas-dot").trim() || "rgba(255,255,255,0.2)";
      const lineColor = styles.getPropertyValue("--canvas-line").trim() || "rgba(96,165,250,0.14)";

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!REDUCED_MOTION) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.strokeStyle = lineColor;
            ctx.globalAlpha = (1 - dist / 135) * 0.5;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pdx = n.x - pointer.x;
          const pdy = n.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 180) {
            ctx.strokeStyle = lineColor;
            ctx.globalAlpha = (1 - pdist / 180) * 0.9;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }

      if (!REDUCED_MOTION) requestAnimationFrame(drawFrame);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    });
    window.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    resize();
    drawFrame();
  }

  initAmbientField();
})();
