import { Modal, Text } from "@mantine/core";
import { useState } from "react";
import Artwork from "../../../shared/Artwork.jsx";
import {
  commissionDescriptions,
  commissionDetails,
  commissionIncludes,
} from "../data/catalog.js";
import { examplesFor } from "../examples.js";
import CommissionDisclosure from "./CommissionDisclosure.jsx";

export function CommissionList({ title, lines }) {
  return (
    <>
      <h3 className="commission-modal-label commission-modal-label--spaced">
        {title}
      </h3>
      {lines ? (
        <ul className="commission-modal-description commission-modal-list">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : (
        <Text className="commission-modal-description" component="p">
          Details coming soon
        </Text>
      )}
    </>
  );
}

export function CommissionPrice({ price }) {
  if (!price) return null;

  return (
    <>
      <h3 className="commission-modal-label commission-modal-label--spaced">
        Price
      </h3>
      <p className="commission-price-summary">{price.summary}</p>
    </>
  );
}

export function CommissionLayout({ name, children, pageMode = false }) {
  const [artworkOpen, setArtworkOpen] = useState(
    () => !window.matchMedia("(max-width: 900px)").matches,
  );

  const Body = pageMode ? "div" : Modal.Body;
  const examples = examplesFor(name);

  return (
    <Body className="commission-modal-body">
      <div className="commission-modal-grid">
        <CommissionDisclosure
          className="commission-overview"
          onOpenChange={setArtworkOpen}
          open={artworkOpen}
        >
          <summary className="commission-overview-toggle">
            <span className="commission-chapter">
              01 &middot; Artwork details
            </span>
            <span aria-hidden="true" className="commission-overview-state">
              {artworkOpen ? "Hide" : "Show"}
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </span>
          </summary>
          <div className="commission-overview-content">
            {examples.length ? (
              <ul
                aria-label={`${name} examples`}
                className="commission-examples"
              >
                {examples.map((example) => (
                  <li key={example.key}>
                    <a href={example.full} rel="noopener" target="_blank">
                      <Artwork
                        image={example}
                        sizes="(max-width: 900px) 80vw, 300px"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="commission-carousel">
                <div>
                  <p>Examples coming soon</p>
                  <span>A little space for future artwork</span>
                </div>
              </div>
            )}
            <div className="commission-included">
              <CommissionList
                lines={commissionIncludes[name]}
                title="What's included"
              />
            </div>
            <CommissionDisclosure className="commission-more-details">
              <summary>
                More details <span aria-hidden="true">+</span>
              </summary>
              <Text className="commission-modal-description" component="p">
                {commissionDetails[name] ?? commissionDescriptions[name]}
              </Text>
            </CommissionDisclosure>
          </div>
        </CommissionDisclosure>
        <section
          className="commission-configuration"
          aria-label={`${name} options`}
        >
          <p className="commission-chapter commission-config-chapter">
            02 &middot; Configuration
          </p>
          {children}
        </section>
      </div>
    </Body>
  );
}
