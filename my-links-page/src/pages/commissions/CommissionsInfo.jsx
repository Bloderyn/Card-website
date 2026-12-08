import { Anchor } from "@mantine/core";
import { useEffect, useState } from "react";
import koFiIcon from "../../svg/kofi.svg";
import { CommissionCatalog } from "./components/Catalog.jsx";
import CommissionDisclosure from "./components/CommissionDisclosure.jsx";
import CommissionNavigation from "./components/CommissionNavigation.jsx";
import { CommissionModal, CommissionPage } from "./components/Dialog.jsx";
import {
  CommissionPolicies,
  CommissionProcess,
  CommissionSectionHeading,
} from "./components/Sections.jsx";
import {
  commissionAvailability,
  commissionSections,
  turnaroundTimes,
} from "./data/page.js";
import { drawingScope, drawingScopeNote } from "./data/terms.js";
import { getPageCommission, readLinkedDraft } from "./links.js";
import { attachCommissionReveals } from "./reveals.js";
// Imported here so the styles are downloaded with the page, not before.
import "./styles/index.css";

export function CommissionsInfo({ drafts }) {
  const [pageName, setPageName] = useState(getPageCommission);
  const [selected, setSelected] = useState(null);
  const [opened, setOpened] = useState(false);
  const [catalogFilter, setCatalogFilter] = useState("all");

  useEffect(() => {
    const onPopState = () => setPageName(getPageCommission());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Leaves a commission's page without reloading, so its options are kept
  function showCatalog(event) {
    // Modified clicks still open the link in a new tab or window
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    window.history.pushState(null, "", event.currentTarget.href);
    setPageName(null);
    window.scrollTo(0, 0);
  }

  if (pageName) {
    if (!drafts.has(pageName)) {
      const linked = readLinkedDraft(pageName);
      if (linked) drafts.set(pageName, linked);
    }
    return (
      <section className="commissions-page">
        <CommissionPage drafts={drafts} name={pageName} onBack={showCatalog} />
      </section>
    );
  }

  function openItem(name) {
    setSelected(name);
    setOpened(true);
  }

  return (
    <section
      aria-labelledby="commissions-title"
      className="commissions-page"
      ref={attachCommissionReveals}
    >
      <header className="commissions-intro">
        <div className="commissions-section-inner commissions-intro-grid">
          <div className="commissions-intro-copy">
            <p className="commissions-eyebrow">
              <span aria-hidden="true">&#9670;</span> Commissions &middot; Folio
              2026
            </p>
            <h1 id="commissions-title">Services &amp; pricing</h1>
            <p className="commissions-intro-description">
              Character art, expressive emotes, and custom creator assets.
              Explore the options and find the right fit for your next idea.
            </p>
            <div className="commissions-intro-actions">
              <Anchor
                className="commissions-secondary-link commissions-secondary-link--primary"
                href="https://ko-fi.com/bloderyn"
                rel="noopener noreferrer"
                target="_blank"
                underline="never"
              >
                <img alt="" aria-hidden="true" src={koFiIcon} /> Visit my Ko-fi{" "}
                <span aria-hidden="true">↗</span>
              </Anchor>
              <Anchor
                className="commissions-secondary-link"
                href="https://discord.gg/EYCjykdHks"
                rel="noopener noreferrer"
                target="_blank"
                underline="never"
              >
                Updates on Discord&nbsp;
                <span aria-hidden="true">↗</span>
              </Anchor>
            </div>
          </div>
          <div className="commission-directory" id="commission-status">
            <aside
              className="commission-directory-heading"
              aria-label="Commission overview"
            >
              <div className="commission-status-copy">
                <span className="commission-chapter">Studio status</span>
                <span className="commissions-status">
                  {commissionAvailability.status}
                </span>
              </div>
              <span className="commissions-status-date">
                <span>Expected</span>
                <span>{commissionAvailability.expected}</span>
              </span>
            </aside>
            <CommissionNavigation sections={commissionSections} />
          </div>
        </div>
      </header>

      <section
        className="commissions-section commissions-section--catalog"
        aria-labelledby="commission-types-title"
      >
        <div className="commissions-section-inner">
          <div className="commission-catalog-heading">
            <CommissionSectionHeading
              id="commission-types-title"
              chapter="01"
              label="Planned for launch"
              title="Explore commissions"
              description="Choose a type to see finishes, extras, and an estimated price."
            />
            <fieldset
              className="commission-catalog-filters"
              aria-label="Filter commission types"
            >
              {[
                { value: "all", label: "All offerings" },
                { value: "Character art", label: "Character art" },
                { value: "Emotes & creator assets", label: "Creator assets" },
              ].map(({ value, label }) => (
                <button
                  aria-pressed={catalogFilter === value}
                  onClick={() => setCatalogFilter(value)}
                  key={value}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </fieldset>
          </div>
          <CommissionCatalog
            labelledBy="commission-types-title"
            onSelect={openItem}
            filter={catalogFilter}
          />
        </div>
      </section>

      <section
        className="commissions-section commissions-section--scope"
        aria-labelledby="commission-scope-title"
      >
        <div className="commissions-section-inner commission-split-section">
          <CommissionSectionHeading
            id="commission-scope-title"
            chapter="02"
            label="Boundaries"
            title="What I draw"
            description={drawingScopeNote}
          />
          <div className="commission-scope">
            {Object.entries(drawingScope).map(([key, group]) => (
              <div
                className={`commission-scope-card commission-scope-card--${key}`}
                key={key}
              >
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="commissions-section commissions-section--process"
        aria-labelledby="commission-stages-title"
      >
        <div className="commissions-section-inner">
          <CommissionSectionHeading
            id="commission-stages-title"
            chapter="03"
            label="Workflow"
            title="How it works"
            description="From choosing your options to approving your sketch and receiving your artwork."
          />
          <CommissionProcess />
        </div>
      </section>

      <section
        className="commissions-section commissions-section--policies"
        aria-labelledby="commission-tos-title"
      >
        <div className="commissions-section-inner">
          <CommissionSectionHeading
            id="commission-tos-title"
            chapter="04"
            label="Agreements"
            title="Terms of Service"
            description="The essentials at a glance. Open a topic for the full policy."
          />
          <CommissionPolicies />
        </div>
      </section>

      <section
        className="commissions-section commissions-section--faq"
        aria-labelledby="commission-faq-title"
      >
        <div className="commissions-section-inner commission-split-section">
          <div className="commission-faq-intro">
            <CommissionSectionHeading
              id="commission-faq-title"
              chapter="05"
              label="Commission FAQ"
              title="A few things to know"
              description="Quick answers before you send your inquiry."
            />
            <aside className="commission-faq-contact">
              <span className="commission-chapter">
                {commissionAvailability.status}
              </span>
              <h3>Still have a question?</h3>
              <p>
                You’re welcome to ask about your idea while commissions prepare
                to open. Join Discord for questions and opening announcements.
              </p>
              <a
                className="commissions-secondary-link"
                href="https://discord.gg/EYCjykdHks"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on Discord <span aria-hidden="true">↗</span>
              </a>
            </aside>
          </div>
          <div className="commission-faq">
            <section
              className="commission-faq-group"
              aria-labelledby="commission-faq-start-title"
            >
              <h3 id="commission-faq-start-title">Getting started</h3>
              <CommissionDisclosure>
                <summary>
                  Where can I request a commission?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Requests will be handled through Ko-fi.</strong>{" "}
                  Commissions are {commissionAvailability.status.toLowerCase()}.
                  Check the <a href="#commission-status">studio status</a> for
                  the expected opening, then send your request through{" "}
                  <a
                    href="https://ko-fi.com/bloderyn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    my Ko-fi
                  </a>
                  . Follow{" "}
                  <a
                    href="https://discord.gg/EYCjykdHks"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Discord
                  </a>{" "}
                  for announcements.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  What should I include in my commission request?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Tell me what you’d like me to create.</strong> These
                  details help me understand your idea and prepare a quote:
                </p>
                <ul className="commission-faq-checklist">
                  <li>Commission type and preferred finish</li>
                  <li>Character description and any reference images</li>
                  <li>Pose, expression, and mood</li>
                  <li>Clothing, accessories, and important colors</li>
                  <li>Background preferences</li>
                  <li>
                    Intended use, such as a personal icon or a stream asset
                  </li>
                </ul>
                <p>
                  A reference image is helpful, especially for original
                  characters, but it isn’t required if you can provide a clear
                  description. If you have several references, please explain
                  what details you’d like me to use from each one.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Can I request something that isn’t listed?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Yes—feel free to ask about your idea.</strong> Contact
                  me before ordering so I can confirm whether I can take it on
                  and provide a quote if needed.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Can I explore the coming-later options?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Yes, you can preview the planned options and pricing.
                  </strong>{" "}
                  The{" "}
                  <a href="#commission-upcoming-title">coming-later cards</a>{" "}
                  are future offerings and will launch after the initial
                  selection.
                </p>
              </CommissionDisclosure>
            </section>
            <section
              className="commission-faq-group"
              aria-labelledby="commission-faq-delivery-title"
            >
              <h3 id="commission-faq-delivery-title">Pricing &amp; delivery</h3>
              <CommissionDisclosure>
                <summary>
                  Is the estimate the final price?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Your final price is confirmed before payment.</strong>{" "}
                  The calculator shows a starting estimate; complexity and your
                  chosen finish may affect the quote. Extras marked “Price on
                  request” need a custom quote.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  What is included in my commission?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Each commission card lists what’s included.</strong>{" "}
                  <a href="#commission-types-title">
                    Explore the commission types
                  </a>{" "}
                  to see the artwork, finish choices, and file details. Optional
                  extras are listed separately.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  How long will my commission take?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Timing depends on the type and complexity of your request.
                  </strong>{" "}
                  The estimates below include the sketch, line art, colors, and
                  final rendering. The exact time also depends on the details
                  provided.
                </p>
                <div className="commission-faq-table-scroll">
                  <table aria-label="Estimated turnaround times">
                    <thead>
                      <tr>
                        <th scope="col">Commission type</th>
                        <th scope="col">Cel-shaded</th>
                        <th scope="col">Fully rendered</th>
                      </tr>
                    </thead>
                    <tbody>
                      {turnaroundTimes.map(([type, celShaded, rendered]) => (
                        <tr key={type}>
                          <th scope="row">{type}</th>
                          <td>{celShaded}</td>
                          <td>{rendered}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  I can usually complete around{" "}
                  <strong>1–2 emotes per day</strong>. Twitch badges take about
                  the same amount of time as emotes. The total turnaround for a
                  pack depends on the number and complexity of the designs.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Can I commission multiple characters or a complex outfit?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Yes—multiple characters and detailed outfits are welcome.
                  </strong>{" "}
                  These requests may cost more and take longer, depending on the
                  amount of detail involved. Please contact me before ordering
                  so I can confirm the price and estimated turnaround time.
                </p>
              </CommissionDisclosure>
            </section>
            <section
              className="commission-faq-group"
              aria-labelledby="commission-faq-policies-title"
            >
              <h3 id="commission-faq-policies-title">Usage &amp; policies</h3>
              <CommissionDisclosure>
                <summary>
                  Can I use the artwork on social media?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Yes, with credit to me as the artist.</strong> You may
                  share the finished artwork on your personal social media
                  accounts. Commercial use requires a separate licence; see the{" "}
                  <a href="#commission-tos-title">Terms of Service</a> for
                  details.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Do commercial rights come with the commission?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Commercial rights must be agreed before ordering.
                  </strong>{" "}
                  They are not included in the standard commission price. This
                  includes use for merchandise, branding, advertising, or other
                  business purposes. Please contact me for a quote and review
                  the <a href="#commission-tos-title">usage policies</a>.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Will you share my commission publicly?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Only with your permission.</strong> Please let me know
                  whether you’re happy for me to feature it in my portfolio or
                  on social media.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  What is your refund policy?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Please contact me as soon as possible if you need to cancel.
                  </strong>{" "}
                  If I haven’t started work, you may request a refund. Once work
                  has begun, any refund depends on the work completed and
                  applicable consumer rights. See the{" "}
                  <a href="#commission-tos-title">
                    cancellation and refund policy
                  </a>
                  .
                </p>
              </CommissionDisclosure>
            </section>
          </div>
        </div>
      </section>

      <section
        className="commissions-section commissions-upcoming"
        aria-labelledby="commission-upcoming-title"
      >
        <div className="commissions-section-inner">
          <CommissionSectionHeading
            id="commission-upcoming-title"
            chapter="06"
            label="Future editions"
            title="Coming later"
            description="More ways to bring your ideas to life. Preview these future offerings while they take shape."
          />
          <CommissionCatalog
            labelledBy="commission-upcoming-title"
            later
            onSelect={openItem}
          />
        </div>
      </section>
      <CommissionModal
        drafts={drafts}
        name={selected}
        onClose={() => setOpened(false)}
        opened={opened}
      />
    </section>
  );
}
