(() => {
  "use strict";

  const loadComponent = async (targetId, filePath) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    try {
      const response = await fetch(filePath, { cache: "no-cache" });
      if (!response.ok) throw new Error(`Unable to load ${filePath}: ${response.status}`);
      target.innerHTML = await response.text();
      document.dispatchEvent(new CustomEvent("sss:components-ready"));
    } catch (error) {
      console.error("[SSS] Component loading failed:", error);
    }
  };

  const initialiseNavigation = () => {
    const header = document.querySelector("[data-header]");
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#primary-nav");
    if (toggle && nav && !toggle.dataset.bound) {
      toggle.dataset.bound = "true";
      toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      });
      nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      }));
    }

    if (header && !header.dataset.scrollBound) {
      header.dataset.scrollBound = "true";
      const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
      updateHeader();
      window.addEventListener("scroll", updateHeader, { passive: true });
    }
  };

  const initialisePage = () => {
    initialiseNavigation();

    document.querySelectorAll("[data-year]").forEach(node => {
      node.textContent = new Date().getFullYear();
    });

    const revealItems = document.querySelectorAll(".intro-grid, .fact-strip, .game-card, .series-note, .timeline > div, .closing-row");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12 });
      revealItems.forEach(item => item.classList.add("reveal"));
      revealItems.forEach(item => observer.observe(item));
    } else {
      revealItems.forEach(item => item.classList.add("is-visible"));
    }
  };

  document.addEventListener("sss:components-ready", initialisePage);
  document.addEventListener("DOMContentLoaded", async () => {
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    if (header || footer) {
      await Promise.all([
        loadComponent("site-header", "/Components/header.html"),
        loadComponent("site-footer", "/Components/footer.html")
      ]);
    }
    initialisePage();
  });
})();