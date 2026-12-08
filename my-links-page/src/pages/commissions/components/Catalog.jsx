import { useId } from "react";
import Artwork from "../../../shared/Artwork.jsx";
import {
  commissionDescriptions,
  commissionPrices,
  commissionTypes,
} from "../data/catalog.js";
import { examplesFor } from "../examples.js";

function CommissionItem({ name, category, later, onSelect }) {
  const from = later ? undefined : commissionPrices[name]?.from;
  const id = useId();
  const [example] = examplesFor(name);
  const icon =
    category === "Emotes & creator assets"
      ? "M4 4h16v10l-6 6H4zM20 14h-6v6M8 9h.01M14 9h.01M8 12c1 2 4 2 5 0"
      : category === "Character design"
        ? "M4 4h16v16H4zM4 10h16M12 10v10"
        : category === "Scene Commissions"
          ? "M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M15 8h.01"
          : "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21a7 7 0 0 1 14 0";

  return (
    <li>
      <button
        aria-describedby={`${id}-description${from ? ` ${id}-price` : ""}`}
        aria-haspopup="dialog"
        aria-labelledby={id}
        className={`commission-card${later ? " commission-card--later" : ""}`}
        onClick={() => onSelect(name)}
        type="button"
      >
        {later ? (
          <span className="commission-upcoming-symbol">
            <svg
              aria-hidden="true"
              className="commission-upcoming-icon"
              viewBox="0 0 24 24"
            >
              <path d={icon} />
            </svg>
          </span>
        ) : (
          <span className="commission-card-visual">
            {example ? (
              <Artwork
                alt=""
                image={example}
                sizes="(max-width: 620px) 100vw, 360px"
              />
            ) : (
              "Images coming soon"
            )}
          </span>
        )}
        <span className="commission-card-copy">
          <span className="commission-card-title-row">
            <span className="commission-card-title" id={id}>
              {name}
            </span>
            {!later && (
              <span aria-hidden="true" className="commission-card-folio">
                Folio{" "}
                {String(
                  commissionTypes
                    .flatMap((type) => type.available)
                    .indexOf(name) + 1,
                ).padStart(2, "0")}
              </span>
            )}
          </span>
          <span
            className="commission-card-description"
            id={`${id}-description`}
          >
            {commissionDescriptions[name]}
          </span>
        </span>
        <span className="commission-card-footer">
          {from && (
            <span className="commission-card-price" id={`${id}-price`}>
              From <strong>€{from}</strong>
            </span>
          )}
          <span className="commission-card-action">
            {later && (
              <span className="commission-card-action-label">Preview</span>
            )}
            <span className="commission-card-arrow" aria-hidden="true">
              →
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}

function CommissionCategory({ type, onSelect }) {
  const id = useId();
  const creatorAssets = type.title === "Emotes & creator assets";

  return (
    <section className="commission-category-panel" aria-labelledby={id}>
      <header className="commission-category-header">
        <h3 id={id}>{creatorAssets ? "Creator assets" : type.title}</h3>
        <span>
          {creatorAssets ? "For your community" : "Portraits & icons"}
        </span>
      </header>
      <ul className="commission-catalog" aria-labelledby={id}>
        {type.available.map((name) => (
          <CommissionItem
            category={type.title}
            key={name}
            name={name}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </section>
  );
}

export function CommissionCatalog({
  later = false,
  onSelect,
  labelledBy,
  filter = "all",
}) {
  if (!later) {
    return (
      <div className="commission-category-panels">
        {commissionTypes
          .filter(
            (type) =>
              type.available.length > 0 &&
              (filter === "all" || type.title === filter),
          )
          .map((type) => (
            <CommissionCategory
              key={type.title}
              onSelect={onSelect}
              type={type}
            />
          ))}
      </div>
    );
  }

  return (
    <ul
      aria-labelledby={labelledBy}
      className="commission-catalog commission-catalog--upcoming"
    >
      {commissionTypes.flatMap((type) =>
        type.later.map((name) => (
          <CommissionItem
            category={type.title}
            key={name}
            later
            name={name}
            onSelect={onSelect}
          />
        )),
      )}
    </ul>
  );
}
