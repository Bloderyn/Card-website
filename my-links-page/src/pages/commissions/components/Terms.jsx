import { useId, useState } from "react";
import {
  commissionModalPolicyGroups,
  generalTerms,
  termsOfService,
} from "../data/terms.js";
import { CommissionCollapse } from "./CommissionDisclosure.jsx";

// Keep the essentials visible and let clients open the policy topic they need.
export function CommissionTerms({ keyTerms, terms }) {
  const [policiesOpen, setPoliciesOpen] = useState(false);
  const policiesId = useId();

  return (
    <>
      {keyTerms && (
        <div className="commission-terms">
          <h3 className="commission-modal-label commission-terms-heading">
            Good to know
          </h3>
          <ul className="commission-terms-highlights">
            {keyTerms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      )}
      <section className="commission-general-terms" data-open={policiesOpen}>
        <button
          type="button"
          className="commission-general-terms-toggle"
          aria-expanded={policiesOpen}
          aria-controls={policiesId}
          onClick={() => setPoliciesOpen((open) => !open)}
        >
          <span className="commission-modal-label commission-terms-heading">
            Full terms and policies
          </span>
          <span className="commission-terms-toggle" aria-hidden="true">
            +
          </span>
        </button>
        <CommissionCollapse open={policiesOpen} id={policiesId}>
          <div className="commission-terms-topics">
            {terms?.length > 0 && (
              <CommissionPolicyTopic title="This commission">
                <ul className="commission-terms-list">
                  {terms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
              </CommissionPolicyTopic>
            )}
            {commissionModalPolicyGroups.map((group) => (
              <CommissionPolicyTopic key={group.title} title={group.title}>
                {group.sections.map((title) => {
                  const section = generalTerms.find(
                    (item) => item.title === title,
                  );
                  return (
                    <section className="commission-terms-section" key={title}>
                      {group.sections.length > 1 && (
                        <h4>
                          {title === "Terms of Service"
                            ? "Before you proceed"
                            : title}
                        </h4>
                      )}
                      {section.steps && (
                        <ol className="commission-terms-timeline">
                          {section.steps.map((step) => (
                            <li key={step.title}>
                              <strong>{step.title}</strong>
                              <p>{step.text}</p>
                            </li>
                          ))}
                        </ol>
                      )}
                      <ul className="commission-terms-list">
                        {section.paragraphs.map((paragraph) => (
                          <li key={paragraph}>{paragraph}</li>
                        ))}
                      </ul>
                      {section.licences && (
                        <div className="commission-licences">
                          {section.licences.map((licence) => (
                            <CommissionPolicyTopic
                              key={licence.name}
                              title={licence.name}
                              price={licence.price}
                            >
                              <p>{licence.summary}</p>
                              {licence.uses.length > 0 && (
                                <ul className="commission-terms-list">
                                  {licence.uses.map((use) => (
                                    <li key={use}>{use}</li>
                                  ))}
                                </ul>
                              )}
                              {licence.note && <p>{licence.note}</p>}
                            </CommissionPolicyTopic>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
                {termsOfService
                  .filter((item) => group.labels.includes(item.label))
                  .map((item) => (
                    <section
                      className="commission-terms-section"
                      key={item.label}
                    >
                      <h4>{item.label}</h4>
                      <p>{item.text}</p>
                    </section>
                  ))}
              </CommissionPolicyTopic>
            ))}
          </div>
        </CommissionCollapse>
      </section>
    </>
  );
}

function CommissionPolicyTopic({ title, price, children }) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const className = price ? "commission-licence" : "commission-terms-topic";

  return (
    <section className={className} data-open={expanded}>
      <button
        className={`${className}-toggle`}
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((open) => !open)}
      >
        <span className={price ? "commission-licence-name" : undefined}>
          {title}
        </span>
        {price && <span className="commission-licence-price">{price}</span>}
        <span className="commission-terms-toggle" aria-hidden="true">
          +
        </span>
      </button>
      <CommissionCollapse open={expanded} id={contentId}>
        <div className={`${className}-body`}>{children}</div>
      </CommissionCollapse>
    </section>
  );
}
