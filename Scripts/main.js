(() => {
  "use strict";
  const root = document.body.dataset.componentRoot || "./";
  async function loadComponent(targetId, fileName) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const response = await fetch(root + "Components/" + fileName, { cache: "no-cache" });
    if (!response.ok) throw new Error("Unable to load " + fileName + ": HTTP " + response.status);
    target.innerHTML = await response.text();
    target.querySelectorAll('a[href^="/"]').forEach(link => {
      const path = link.getAttribute("href").replace(/^\/+/, "");
      const destination = root === "../" && path === "Pages/legacy.html"
        ? "./legacy.html"
        : root + path;
      link.setAttribute("href", destination);
    });
  }
  function initialisePage() {
    const header = document.querySelector("[data-header]");
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#primary-nav");
    if (toggle && nav && !toggle.dataset.bound) {
      toggle.dataset.bound = "true";
      toggle.addEventListener("click", () => {
        const opened = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(opened));
        toggle.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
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
    document.querySelectorAll("[data-year]").forEach(node => { node.textContent = new Date().getFullYear(); });
    const revealItems = document.querySelectorAll(".intro-grid, .fact-strip, .game-card, .series-note, .timeline > div, .closing-row, .archive-entry");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      }), { threshold: 0.12 });
      revealItems.forEach(item => { item.classList.add("reveal"); observer.observe(item); });
    } else { revealItems.forEach(item => item.classList.add("is-visible")); }
  }
  document.addEventListener("DOMContentLoaded", async () => {
    try {
      await Promise.all([loadComponent("site-header", "header.html"), loadComponent("site-footer", "footer.html")]);
    } catch (error) { console.error("[SSS] Shared component loading failed:", error); }
    initialisePage();
  });
})();