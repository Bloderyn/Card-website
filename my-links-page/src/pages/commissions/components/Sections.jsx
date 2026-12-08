import { useId } from "react";
import {
  commissionPhases,
  commissionPolicyGroups,
  productionNote,
  termsOfService,
} from "../data/terms.js";
import CommissionDisclosure from "./CommissionDisclosure.jsx";

export function CommissionProcess() {
  const id = useId();

  return (
    <div className="commission-process-content">
      <ol className="commission-timeline">
        {commissionPhases.map((phase, index) => (
          <li className="commission-phase" key={phase.title}>
            <section
              aria-labelledby={`${id}-phase-${index}`}
              className="commission-phase-panel"
            >
              <header className="commission-phase-heading">
                <p className="commission-chapter">
                  Stage {["I", "II", "III"][index]} &middot; {phase.caption}
                </p>
                <h3 id={`${id}-phase-${index}`}>{phase.title}</h3>
              </header>
              <ol className="commission-phase-steps">
                {phase.steps.map((step) => (
                  <li className="commission-phase-step" key={step.title}>
                    <h4>{step.title}</h4>
                    {step.approval && (
                      <span className="commission-approval-label">
                        Your approval needed
                      </span>
                    )}
                    <p>{step.summary ?? step.text}</p>
                    {step.summary && (
                      <CommissionDisclosure className="commission-stage-details">
                        <summary>
                          {step.detailsLabel}
                          <span aria-hidden="true">+</span>
                        </summary>
                        <p>{step.text}</p>
                      </CommissionDisclosure>
                    )}
                  </li>
                ))}
              </ol>
              {index === commissionPhases.length - 1 && (
                <p className="commission-process-note">
                  <strong>Please note:</strong> {productionNote}
                </p>
              )}
            </section>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function CommissionPolicies() {
  return (
    <div className="commission-policies">
      <aside
        aria-label="Terms at a glance"
        className="commission-policy-overview"
      >
        <ul className="commission-policy-highlights">
          <li>
            <span>Payment</span>
            <strong>Before work begins</strong>
            <p>Full payment after your final quote is confirmed.</p>
          </li>
          <li>
            <span>Revisions</span>
            <strong>Up to 2 sketch revision rounds</strong>
            <p>Minor colour adjustments before rendering.</p>
          </li>
          <li>
            <span>Usage</span>
            <strong>Choose the right licence</strong>
            <p>
              Personal use is included; commercial rights are agreed before
              ordering.
            </p>
          </li>
        </ul>
      </aside>
      <div className="commission-policy-groups">
        {commissionPolicyGroups.map((group) => (
          <CommissionDisclosure
            className="commission-policy-group"
            key={group.title}
          >
            <summary>
              <span className="commission-policy-summary">
                <strong>{group.title}</strong>
                <span>{group.summary}</span>
              </span>
              <span aria-hidden="true" className="commission-policy-toggle">
                +
              </span>
            </summary>
            <div className="commission-policy-body">
              {termsOfService
                .filter((item) => group.labels.includes(item.label))
                .map((item) => (
                  <section key={item.label}>
                    <h3>{item.label}</h3>
                    <p>{item.text}</p>
                  </section>
                ))}
            </div>
          </CommissionDisclosure>
        ))}
      </div>
    </div>
  );
}

export function CommissionSectionHeading({
  id,
  chapter,
  label,
  title,
  description,
}) {
  return (
    <div className="commission-section-intro">
      <p className="commission-chapter">
        Chapter {chapter} &middot; {label}
      </p>
      <h2 id={id} tabIndex={-1}>
        {title}
      </h2>
      {description && (
        <p className="commissions-section-description">{description}</p>
      )}
    </div>
  );
}
