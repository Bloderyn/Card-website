import { Modal, VisuallyHidden } from "@mantine/core";
import { useEffect } from "react";
import {
  commissionDescriptions,
  commissionPrices,
  commissionTypes,
} from "../data/catalog.js";
import {
  commissionAddOnGroups,
  commissionEstimates,
} from "../data/licences.js";
import { getCommissionUrl } from "../links.js";
import { GroupedAddOns } from "./AddOns.jsx";
import { CommissionEstimate } from "./Estimate.jsx";
import {
  CommissionLayout,
  CommissionList,
  CommissionPrice,
} from "./Layout.jsx";
import { CommissionTerms } from "./Terms.jsx";

function CommissionOptions({ name, drafts, pageMode = false }) {
  const groups = commissionAddOnGroups[name];
  const estimate = commissionEstimates[name];

  if (estimate) {
    return (
      <CommissionEstimate
        drafts={drafts}
        estimate={estimate}
        groups={groups}
        key={name}
        name={name}
        pageMode={pageMode}
      />
    );
  }

  return (
    <>
      <CommissionLayout name={name} pageMode={pageMode}>
        <CommissionPrice price={commissionPrices[name]} />
        {groups ? (
          <GroupedAddOns groups={groups} name={name} />
        ) : (
          <CommissionList title="Optional add-ons" />
        )}
        <CommissionTerms />
      </CommissionLayout>
      {commissionPrices[name] && (
        <footer className="commission-estimate-bar">
          <p className="commission-modal-label">Base pricing</p>
          <p className="commission-estimate-amount">
            {commissionPrices[name].summary}
          </p>
          <p className="commission-estimate-disclaimer">
            Final quote confirmed before payment.
          </p>
        </footer>
      )}
    </>
  );
}

export function CommissionPage({ name, drafts, onBack }) {
  const folioNumber =
    commissionTypes
      .flatMap((type) => type.available)
      .concat(commissionTypes.flatMap((type) => type.later))
      .indexOf(name) + 1;
  const category = commissionTypes.find(
    (type) => type.available.includes(name) || type.later.includes(name),
  );
  const later = category?.later.includes(name);

  useEffect(() => {
    const siteTitle = document.title;
    document.title = `${name} commission · Bloderyn`;
    return () => {
      document.title = siteTitle;
    };
  }, [name]);

  return (
    <section className="commission-modal commission-page-detail">
      <header className="commission-modal-header commission-page-detail-header">
        <a
          className="commission-page-back"
          href={`${window.location.pathname}#commissions`}
          onClick={onBack}
        >
          All commissions &rarr;
        </a>
        <div className="commission-modal-heading">
          <span className="commission-modal-category">
            Folio {String(folioNumber).padStart(2, "0")} &middot;{" "}
            {category?.title}
          </span>
          <span className="commission-modal-title-row">
            <h1 className="commission-modal-title commission-page-detail-title">
              {name}
            </h1>
            {category && (
              <span
                className={`commission-modal-availability${later ? " commission-modal-availability--later" : ""}`}
              >
                {later ? "Coming later · Preview only" : "Planned for launch"}
              </span>
            )}
          </span>
          <p className="commission-modal-intro">
            {commissionDescriptions[name]}
          </p>
        </div>
      </header>
      <CommissionOptions drafts={drafts} key={name} name={name} pageMode />
    </section>
  );
}

export function CommissionModal({ name, opened, onClose, drafts }) {
  const folioNumber =
    commissionTypes
      .flatMap((type) => type.available)
      .concat(commissionTypes.flatMap((type) => type.later))
      .indexOf(name) + 1;
  const category = commissionTypes.find(
    (type) => type.available.includes(name) || type.later.includes(name),
  );
  const later = category?.later.includes(name);
  // The pop-up doesn't re-render as options change, so the link is brought up
  // to date just before it is followed or copied
  const updateNewTabUrl = (event) => {
    event.currentTarget.href = getCommissionUrl(name, drafts.get(name));
  };
  return (
    <Modal.Root
      centered
      keepMounted
      classNames={{
        content: "commission-modal",
        header: "commission-modal-header",
        body: "commission-modal-body",
        title: "commission-modal-title",
        close: "commission-modal-close",
        overlay: "commission-modal-overlay",
      }}
      onClose={onClose}
      opened={opened}
      size={1100}
      xOffset={12}
    >
      <Modal.Overlay backgroundOpacity={0.7} blur={3} />
      <Modal.Content>
        <Modal.Header>
          <div className="commission-modal-heading">
            <Modal.Title>
              <span className="commission-modal-category">
                Folio {String(folioNumber).padStart(2, "0")} &middot;{" "}
                {category?.title}
              </span>
              <span className="commission-modal-title-row">
                <span>{name}</span>
                {category && (
                  <span
                    className={`commission-modal-availability${later ? " commission-modal-availability--later" : ""}`}
                  >
                    {later
                      ? "Coming later · Preview only"
                      : "Planned for launch"}
                  </span>
                )}
              </span>
            </Modal.Title>
            <p className="commission-modal-intro">
              {commissionDescriptions[name]}
            </p>
          </div>
          <div className="commission-modal-actions">
            <a
              className="commission-modal-new-tab"
              href={getCommissionUrl(name, drafts.get(name))}
              onClick={updateNewTabUrl}
              onContextMenu={updateNewTabUrl}
              onPointerDown={updateNewTabUrl}
              rel="noreferrer"
              target="_blank"
              title="Open in a new tab"
            >
              <VisuallyHidden>Open commission in a new tab</VisuallyHidden>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M14 4h6v6M20 4l-9 9" />
                <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
              </svg>
            </a>
            <Modal.CloseButton aria-label="Close" data-autofocus />
          </div>
        </Modal.Header>
        <CommissionOptions drafts={drafts} key={name} name={name} />
      </Modal.Content>
    </Modal.Root>
  );
}
