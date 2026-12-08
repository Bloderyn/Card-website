import { Tooltip } from "@mantine/core";
import { useId, useState } from "react";
import { commissionAddOns } from "../data/addOns.js";
import { sharedAddOnDescriptions } from "../data/licences.js";
import { formatOptionPrice, maxPackSize } from "../prices.js";
import { CommissionCollapse } from "./CommissionDisclosure.jsx";

export function getAddOnDescription(name, item) {
  return (
    commissionAddOns[name].find((addOn) => addOn.name === item)?.description ??
    sharedAddOnDescriptions[item]
  );
}

export function AddOnGroup({
  title,
  icon,
  listClassName,
  collapsible = false,
  selectedCount = 0,
  selection,
  description,
  children,
}) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const heading = (
    <>
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d={icon} />
      </svg>
      <span className="commission-group-name">{title}</span>
    </>
  );
  const options = (
    <ul className={`commission-modal-description ${listClassName}`}>
      {children}
    </ul>
  );

  if (collapsible) {
    return (
      <section
        className="commission-addon-group commission-addon-group--collapsible"
        data-open={expanded}
      >
        <button
          className="commission-addon-group-title commission-addon-toggle"
          type="button"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => setExpanded((open) => !open)}
        >
          {heading}
          <span className="commission-group-selection">
            {selectedCount
              ? `${selectedCount} selected`
              : (selection ?? "No extras")}
          </span>
          <svg
            aria-hidden="true"
            className="commission-chevron"
            viewBox="0 0 24 24"
          >
            <path d="m7 10 5 5 5-5" />
          </svg>
        </button>
        <CommissionCollapse open={expanded} id={contentId}>
          <div className="commission-addon-content">
            {description && (
              <p className="commission-group-intro">{description}</p>
            )}
            {options}
          </div>
        </CommissionCollapse>
      </section>
    );
  }

  return (
    <section className="commission-addon-group">
      <h4 className="commission-addon-group-title">{heading}</h4>
      {description && <p className="commission-group-intro">{description}</p>}
      {options}
    </section>
  );
}

// A solid disc drawn on whole pixels stays sharp at this small size
function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      className="commission-info-icon"
      viewBox="0 0 14 14"
    >
      <circle cx="7" cy="7" r="7" />
      <circle className="commission-info-mark" cx="7" cy="4" r="1.25" />
      <rect
        className="commission-info-mark"
        height="5"
        rx="1"
        width="2"
        x="6"
        y="6"
      />
    </svg>
  );
}

export function InfoHint() {
  return (
    <p className="commission-info-hint">
      Hover or tap <InfoIcon /> for details
    </p>
  );
}

function InfoButton({ name, description }) {
  return (
    <Tooltip
      classNames={{ tooltip: "commission-tooltip" }}
      events={{ hover: true, focus: true, touch: true }}
      label={description}
      multiline
      w={220}
      withArrow
    >
      <button
        aria-label={`About ${name}`}
        className="commission-info"
        type="button"
      >
        <InfoIcon />
      </button>
    </Tooltip>
  );
}

function GroupedAddOn({ name, description }) {
  if (!description) return <li>{name}</li>;

  return (
    <li>
      <Tooltip
        classNames={{ tooltip: "commission-tooltip" }}
        events={{ hover: true, focus: true, touch: true }}
        label={description}
        multiline
        w={220}
        withArrow
      >
        <button className="commission-addon-button" type="button">
          {name} <InfoIcon />
        </button>
      </Tooltip>
    </li>
  );
}

export function GroupedAddOns({ name, groups }) {
  return (
    <>
      <h3 className="commission-modal-label commission-modal-label--spaced">
        Optional add-ons
      </h3>
      <InfoHint />
      {groups.map((group) => (
        <AddOnGroup
          collapsible
          icon={group.icon}
          key={group.title}
          listClassName="commission-modal-list"
          title={group.title}
        >
          {group.items.map((item) => (
            <GroupedAddOn
              description={getAddOnDescription(name, item)}
              key={item}
              name={item}
            />
          ))}
        </AddOnGroup>
      ))}
    </>
  );
}

export function EstimateOption({
  label,
  price,
  description,
  detail,
  sectionLabel,
  art,
  className = "",
  children,
  ...inputProps
}) {
  const id = useId();
  const classes =
    `commission-option ${className}${inputProps.checked ? " commission-option--selected" : ""}`.trim();

  return (
    <li>
      {sectionLabel && (
        <p className="commission-usage-section-label">{sectionLabel}</p>
      )}
      <div className={classes}>
        {art}
        <label className="commission-option-main" htmlFor={id}>
          <input id={id} {...inputProps} />
          <span className="commission-option-text">
            <span>{label}</span>
            {detail && (
              <span className="commission-option-detail">{detail}</span>
            )}
          </span>
        </label>
        {description && <InfoButton description={description} name={label} />}
        {price && (
          <label className="commission-option-price" htmlFor={id}>
            {price}
          </label>
        )}
      </div>
      {children}
    </li>
  );
}

export function AddOnVariants({
  item,
  options,
  selected,
  basePrice,
  hidePercentAmounts,
  onSelect,
}) {
  return (
    <div
      aria-label={`${item} options`}
      className="commission-variants"
      role="radiogroup"
    >
      <p className="commission-variants-title">Select option</p>
      <ul className="commission-options">
        {options.map((option, index) => (
          <EstimateOption
            checked={selected === index}
            detail={option.description}
            key={option.label}
            label={option.label}
            name={`variant-${item}`}
            onChange={() => onSelect(index)}
            price={
              hidePercentAmounts && option.percent
                ? `+${option.percent}%`
                : formatOptionPrice(option, basePrice)
            }
            type="radio"
          />
        ))}
      </ul>
    </div>
  );
}

export function PackQuantity({ unit, value, onChange, onBlur }) {
  return (
    <li className="commission-pack-quantity">
      <label className="commission-quantity">
        <span className="commission-variants-title">Number of {unit}s</span>
        <input
          inputMode="numeric"
          max={maxPackSize}
          min="1"
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.value)}
          type="number"
          value={value}
        />
      </label>
    </li>
  );
}
