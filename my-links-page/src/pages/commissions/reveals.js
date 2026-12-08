// React ref cleanup also runs when the catalog is replaced by a detail page.
export function attachCommissionReveals(page) {
  if (!page || !("IntersectionObserver" in window)) return undefined;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return undefined;

  const selector = [
    ".commissions-intro-copy > *",
    ".commission-directory-heading",
    ".commission-directory .commission-desktop-nav",
    ".commission-catalog-heading",
    ".commission-category-header",
    ".commission-catalog > li",
    ".commissions-section:not(.commissions-section--catalog) .commission-section-intro",
    ".commission-scope-card",
    ".commission-phase",
    ".commission-policy-overview",
    ".commission-policy-group",
    ".commission-faq-contact",
    ".commission-faq-group > h3",
    ".commission-faq-group > .commission-disclosure",
  ].join(", ");
  const targets = new Set();

  function reveal(target) {
    target.dataset.commissionReveal = "visible";
    observer.unobserve(target);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) reveal(entry.target);
      }
    },
    { rootMargin: "0px 0px -24px 0px", threshold: 0 },
  );

  function registerTargets() {
    for (const target of targets) {
      if (!page.contains(target)) {
        observer.unobserve(target);
        targets.delete(target);
      }
    }
    for (const target of page.querySelectorAll(selector)) {
      if (targets.has(target)) continue;
      targets.add(target);
      target.dataset.commissionReveal = "pending";
      observer.observe(target);
    }
  }

  // Filtering the catalog mounts new cards without remounting the page.
  const mutations = new MutationObserver(registerTargets);
  mutations.observe(page, { childList: true, subtree: true });
  registerTargets();

  function revealFocused(event) {
    const target = event.target.closest('[data-commission-reveal="pending"]');
    if (!target || !page.contains(target)) return;
    target.style.setProperty("--commission-enter-delay", "0ms");
    reveal(target);
  }

  function onMotionChange() {
    if (!motion.matches) return;
    observer.disconnect();
    mutations.disconnect();
    for (const target of targets) {
      target.removeAttribute("data-commission-reveal");
    }
  }

  page.addEventListener("focusin", revealFocused);
  motion.addEventListener("change", onMotionChange);

  return () => {
    observer.disconnect();
    mutations.disconnect();
    page.removeEventListener("focusin", revealFocused);
    motion.removeEventListener("change", onMotionChange);
    for (const target of targets) {
      target.removeAttribute("data-commission-reveal");
      target.style.removeProperty("--commission-enter-delay");
    }
  };
}
