import { useEffect, useId, useRef, useState } from "react";

export default function CommissionNavigation({ sections }) {
  const navRef = useRef(null);
  const stickyRef = useRef(null);
  const triggerRef = useRef(null);
  const dropdownId = useId();
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 900px)").matches,
  );
  const [sticky, setSticky] = useState(false);
  const [activeId, setActiveId] = useState(sections[0].id);
  const [opened, setOpened] = useState(false);
  const activeIndex = sections.findIndex(({ id }) => id === activeId);

  useEffect(() => {
    const page = navRef.current.closest(".commissions-page");
    const header = document.querySelector(".site-header");
    const headings = sections.map(({ id }) => document.getElementById(id));
    const compactLayout = window.matchMedia("(max-width: 900px)");
    let frame;

    function update() {
      const headerHeight = header.offsetHeight;
      page.style.setProperty(
        "--commissions-header-height",
        `${headerHeight}px`,
      );
      const bounds = navRef.current.getBoundingClientRect();
      const isCompact = compactLayout.matches;
      const pastMenu = (isCompact ? bounds.top : bounds.bottom) <= headerHeight;
      setCompact(isCompact);
      setSticky(pastMenu);
      if (!isCompact && !pastMenu) setOpened(false);
      // Include the compact bar and leave breathing room above the heading.
      const readingLine = headerHeight + 64 + 48;
      let current = sections[0].id;
      for (const heading of headings) {
        if (heading && heading.getBoundingClientRect().top <= readingLine) {
          current = heading.id;
        }
      }
      setActiveId(current);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    update();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(header);
    observer.observe(page);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    const target = headings.find(
      (heading) => `#${heading?.id}` === window.location.hash,
    );
    const initialFrame = requestAnimationFrame(() => {
      if (target) {
        target.scrollIntoView();
        target.focus({ preventScroll: true });
      }
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(initialFrame);
    };
  }, [sections]);

  useEffect(() => {
    if (!opened) return;

    function dismissOutside(event) {
      if (!stickyRef.current?.contains(event.target)) setOpened(false);
    }

    function dismissOnEscape(event) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setOpened(false);
      triggerRef.current?.focus({ preventScroll: true });
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [opened]);

  function navigate(event, id) {
    if (
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
    setOpened(false);
    scrollToHeading(id);
  }

  function scrollToHeading(id) {
    const heading = document.getElementById(id);
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  function links() {
    return sections.map(({ id, label }, index) => (
      <a
        aria-current={id === activeId ? "location" : undefined}
        href={`#${id}`}
        key={id}
        onClick={(event) => navigate(event, id)}
        style={{ "--nav-item-index": index }}
      >
        <span aria-hidden="true" className="commission-nav-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span>{label}</span>
        <span aria-hidden="true" className="commission-nav-arrow">
          &rarr;
        </span>
      </a>
    ));
  }

  return (
    <div className="commission-navigation" ref={navRef}>
      <nav
        aria-label="On this page"
        className="commissions-section-nav commission-desktop-nav"
      >
        {links()}
      </nav>
      <div
        className="commission-sticky-nav"
        data-sticky={sticky}
        hidden={!sticky && !compact}
        ref={stickyRef}
      >
        <div className="commission-sticky-nav-inner">
          <span className="commission-sticky-current">
            <span aria-hidden="true" className="commission-nav-number">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span className="commission-sticky-section">
              {sections[activeIndex].label}
            </span>
            <span className="commission-sticky-mobile-label">Navigation</span>
          </span>
          <button
            aria-controls={dropdownId}
            aria-expanded={opened}
            className="commission-menu-button"
            onClick={() => setOpened((value) => !value)}
            ref={triggerRef}
            type="button"
          >
            Menu
            <span aria-hidden="true" className="commission-menu-icon">
              <span />
              <span />
            </span>
          </button>
          <nav
            aria-label="Jump to a commission section"
            className="commissions-section-nav commission-nav-dropdown"
            hidden={!opened}
            id={dropdownId}
          >
            {links()}
          </nav>
        </div>
      </div>
    </div>
  );
}
