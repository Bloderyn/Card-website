import { FloatingIndicator, Tabs } from "@mantine/core";
import { useEffect, useRef, useState } from "react";
import { commissionSections } from "./pages/commissions/data/page.js";
import LazyCommissions, {
  preloadCommissions,
} from "./pages/commissions/LazyCommissions.jsx";
import HomePage from "./pages/home/HomePage.jsx";
import { ArtPortfolio } from "./pages/portfolio/ArtPortfolio.jsx";
import { initializeEffects } from "./shared/particles.js";

const tabs = ["home", "portfolio", "commissions"];

// Mirrored in scripts/prerender.mjs, which must know which addresses are home.
function getTabFromHash() {
  // The build renders the home page without a browser.
  if (typeof window === "undefined") return "home";
  const hash = window.location.hash.slice(1);
  if (
    hash === "commission-status" ||
    commissionSections.some((section) => section.id === hash)
  ) {
    return "commissions";
  }
  return tabs.includes(hash) ? hash : "home";
}

export default function App() {
  // Keep each type's draft while browsing cards and site tabs during this visit.
  const commissionDrafts = useRef(new Map());
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [navRoot, setNavRoot] = useState(null);
  const navTabs = useRef({});

  const setNavTab = (value) => (node) => {
    navTabs.current[value] = node;
  };

  // The Commissions tab hides the particles, so they aren't animated there.
  const showParticles = activeTab !== "commissions";
  useEffect(
    () => (showParticles ? initializeEffects() : undefined),
    [showParticles],
  );

  useEffect(() => {
    // Back and forward don't always fire hashchange, so popstate is needed too
    const onLocationChange = () => setActiveTab(getTabFromHash());
    window.addEventListener("hashchange", onLocationChange);
    window.addEventListener("popstate", onLocationChange);
    return () => {
      window.removeEventListener("hashchange", onLocationChange);
      window.removeEventListener("popstate", onLocationChange);
    };
  }, []);

  function selectTab(value) {
    if (value === activeTab) return;
    // A commission's page is left behind along with its tab
    const url = new URL(window.location.href);
    url.searchParams.delete("commission");
    url.searchParams.delete("options");
    url.hash = value === "home" ? "" : value;
    window.history.pushState(null, "", url);
    setActiveTab(value);
  }

  return (
    <div
      className={`page${activeTab === "commissions" ? " page--commissions" : ""}`}
    >
      <canvas id="particles" />

      <Tabs
        className="site-tabs"
        keepMounted={false}
        onChange={selectTab}
        value={activeTab}
      >
        <header className="site-header">
          <div className="site-header-inner">
            <button
              aria-label="Bloderyn home"
              className="site-brand"
              onClick={() => selectTab("home")}
              type="button"
            >
              <span className="site-brand-name">BLODERYN</span>
            </button>
            <Tabs.List
              aria-label="Main navigation"
              className="site-nav"
              ref={setNavRoot}
            >
              <FloatingIndicator
                className="site-nav-indicator"
                parent={navRoot}
                target={navTabs.current[activeTab]}
                transitionDuration={400}
              />
              <Tabs.Tab
                className="site-nav-tab"
                ref={setNavTab("home")}
                value="home"
              >
                Home
              </Tabs.Tab>
              <Tabs.Tab
                className="site-nav-tab"
                ref={setNavTab("portfolio")}
                value="portfolio"
              >
                Portfolio
              </Tabs.Tab>
              <Tabs.Tab
                className="site-nav-tab"
                ref={setNavTab("commissions")}
                value="commissions"
                onFocus={preloadCommissions}
                onPointerEnter={preloadCommissions}
              >
                Commissions
              </Tabs.Tab>
            </Tabs.List>
          </div>
        </header>

        <main className="content">
          <Tabs.Panel className="site-tab-panel" value="home">
            <HomePage
              onPrepareCommissions={preloadCommissions}
              onShowCommissions={() => selectTab("commissions")}
            />
          </Tabs.Panel>

          <Tabs.Panel className="site-tab-panel" value="portfolio">
            <ArtPortfolio />
          </Tabs.Panel>

          <Tabs.Panel className="site-tab-panel" value="commissions">
            <LazyCommissions drafts={commissionDrafts.current} />
          </Tabs.Panel>

          <footer className="footer">
            <div aria-hidden="true" className="footer-divider">
              <div className="footer-line-wide" />
              <div className="footer-line-center" />
            </div>
            <div className="footer-inner">
              <p className="footer-copy">
                &copy; 2026 Blod Coven &mdash; All rites reserved
              </p>
              <p className="footer-note">
                Work in progress &mdash; new sections coming soon
              </p>
            </div>
          </footer>
        </main>
      </Tabs>
    </div>
  );
}
