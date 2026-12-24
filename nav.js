(() => {
  const scriptEl = document.currentScript;
  const root = scriptEl ? scriptEl.getAttribute("src").replace("nav.js", "") : "";

  // 1. Apply persisted or preferred theme immediately
  const THEME_KEY = "tr-theme";
  const getInitialTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  };

  applyTheme(getInitialTheme());

  // 2. Determine active nav item cleanly for GitHub Pages URLs
  const path = window.location.pathname.toLowerCase();
  const getActiveSection = () => {
    if (path.includes("/research/") || path.endsWith("/research.html") || path.endsWith("/research")) {
      return "research";
    }
    if (path.endsWith("/publications.html") || path.endsWith("/publications")) {
      return "publications";
    }
    if (path.endsWith("/media.html") || path.endsWith("/media")) {
      return "media";
    }
    if (path.endsWith("/cv.html") || path.endsWith("/cv")) {
      return "cv";
    }
    if (path.endsWith("/contact.html") || path.endsWith("/contact")) {
      return "contact";
    }
    return "about";
  };
  const active = getActiveSection();

  // 3. Build Reading Progress Bar + Header + Mobile Drawer
  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="site-nav-inner">
      <a class="site-brand" href="${root}index.html" aria-label="Tom Rottier home">
        <span class="brand-mark" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 16c4.5-6.5 10-9.5 18-10-3 6-7.5 10.5-15 11.5"/>
            <path d="M9 17.5L13 13"/>
          </svg>
        </span>
        <span>Tom Rottier</span>
      </a>

      <nav class="nav-links" aria-label="Primary navigation">
        <a class="nav-link ${active === "about" ? "active" : ""}" href="${root}index.html">About</a>
        <a class="nav-link ${active === "research" ? "active" : ""}" href="${root}research.html">Research</a>
        <a class="nav-link ${active === "publications" ? "active" : ""}" href="${root}publications.html">Publications</a>
        <a class="nav-link ${active === "media" ? "active" : ""}" href="${root}media.html">Media</a>
        <a class="nav-link ${active === "cv" ? "active" : ""}" href="${root}cv.html">CV</a>
        <a class="nav-link ${active === "contact" ? "active" : ""}" href="${root}contact.html">Contact</a>
      </nav>

      <div class="nav-actions">
        <a class="nav-ext" href="${root}files/Tom-Rottier-CV.pdf" target="_blank" rel="noopener">CV PDF ↗</a>
        <a class="nav-ext" href="https://github.com/TomRottier" target="_blank" rel="noopener">GitHub</a>

        <button class="icon-btn" id="theme-toggle" type="button" aria-label="Toggle color theme" title="Toggle light / dark theme">
          <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
          </svg>
          <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        </button>

        <button class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="4" y1="7" x2="20" y2="7"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="17" x2="20" y2="17"></line>
          </svg>
        </button>
      </div>
    </div>
  `;

  const drawer = document.createElement("div");
  drawer.className = "mobile-drawer";
  drawer.id = "mobile-drawer";
  drawer.setAttribute("aria-label", "Mobile navigation");
  drawer.innerHTML = `
    <a class="${active === "about" ? "active" : ""}" href="${root}index.html">About</a>
    <a class="${active === "research" ? "active" : ""}" href="${root}research.html">Research</a>
    <a class="${active === "publications" ? "active" : ""}" href="${root}publications.html">Publications</a>
    <a class="${active === "media" ? "active" : ""}" href="${root}media.html">Media</a>
    <a class="${active === "cv" ? "active" : ""}" href="${root}cv.html">CV</a>
    <a class="${active === "contact" ? "active" : ""}" href="${root}contact.html">Contact</a>
    <div class="mobile-drawer-sep"></div>
    <a href="${root}files/Tom-Rottier-CV.pdf" target="_blank" rel="noopener">CV PDF <span>↗</span></a>
    <a href="https://scholar.google.com/citations?user=XqSKilgAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar <span>↗</span></a>
    <a href="https://www.researchgate.net/profile/Tom-Rottier-2" target="_blank" rel="noopener">ResearchGate <span>↗</span></a>
    <a href="https://orcid.org/0000-0002-2679-0966" target="_blank" rel="noopener">ORCID <span>↗</span></a>
    <a href="https://github.com/TomRottier" target="_blank" rel="noopener">GitHub <span>↗</span></a>
  `;

  const fragment = document.createDocumentFragment();
  fragment.append(progress, header, drawer);
  if (scriptEl) {
    scriptEl.replaceWith(fragment);
  } else {
    document.body.prepend(fragment);
  }

  // Update theme toggle icons
  const themeBtn = document.getElementById("theme-toggle");
  const syncThemeIcon = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const sun = themeBtn.querySelector(".icon-sun");
    const moon = themeBtn.querySelector(".icon-moon");
    sun.style.display = isDark ? "block" : "none";
    moon.style.display = isDark ? "none" : "block";
  };
  syncThemeIcon();

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    syncThemeIcon();
  });

  // Mobile drawer toggle
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const closeDrawer = () => {
    drawer.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (e) => {
    if (drawer.classList.contains("open") && !drawer.contains(e.target) && e.target !== menuBtn) {
      closeDrawer();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  // Reading progress bar update
  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 40 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
    progress.style.width = `${pct}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });

  // Global toast helper
  let toastEl = null;
  let toastTimer = null;
  window.showToast = (message) => {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  };

  // DOMContentLoaded enhancements: footer, scroll reveal, image lightbox
  document.addEventListener("DOMContentLoaded", () => {
    updateProgress();

    // Footer
    if (!document.querySelector(".site-footer")) {
      const footer = document.createElement("footer");
      footer.className = "site-footer";
      footer.innerHTML = `
        <div class="site-footer-inner">
          <div>
            <strong>Tom Rottier</strong> · Biomechanics of Locomotion
          </div>
          <div class="footer-links">
            <a href="${root}research.html">Research</a>
            <a href="${root}publications.html">Publications</a>
            <a href="${root}media.html">Media</a>
            <a href="${root}cv.html">CV</a>
            <a href="${root}contact.html">Contact</a>
            <a href="https://scholar.google.com/citations?user=XqSKilgAAAAJ&hl=en" target="_blank" rel="noopener">Scholar</a>
            <a href="https://www.researchgate.net/profile/Tom-Rottier-2" target="_blank" rel="noopener">ResearchGate</a>
            <a href="https://orcid.org/0000-0002-2679-0966" target="_blank" rel="noopener">ORCID</a>
            <a href="https://github.com/TomRottier" target="_blank" rel="noopener">GitHub</a>
          </div>
        </div>
      `;
      document.body.appendChild(footer);
    }

    // Scroll reveal
    const revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Image Lightbox for figures with data-zoomable
    const zoomables = document.querySelectorAll("img[data-zoomable]");
    if (zoomables.length) {
      const backdrop = document.createElement("div");
      backdrop.className = "lightbox-backdrop";
      backdrop.setAttribute("role", "dialog");
      backdrop.setAttribute("aria-modal", "true");
      backdrop.setAttribute("aria-label", "Expanded figure view");
      backdrop.innerHTML = `
        <button class="lightbox-close" type="button" aria-label="Close expanded figure">&times;</button>
        <div class="lightbox-content">
          <img src="" alt="" />
          <div class="lightbox-caption"></div>
        </div>
      `;
      document.body.appendChild(backdrop);

      const lbImg = backdrop.querySelector("img");
      const lbCaption = backdrop.querySelector(".lightbox-caption");
      const closeBtn = backdrop.querySelector(".lightbox-close");

      const closeLightbox = () => backdrop.classList.remove("open");
      closeBtn.addEventListener("click", closeLightbox);
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeLightbox();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && backdrop.classList.contains("open")) closeLightbox();
      });

      zoomables.forEach((img) => {
        img.addEventListener("click", () => {
          lbImg.src = img.currentSrc || img.src;
          lbImg.alt = img.alt || "";
          lbCaption.textContent = img.getAttribute("data-caption") || img.alt || "";
          backdrop.classList.add("open");
        });
      });
    }
  });
})();
