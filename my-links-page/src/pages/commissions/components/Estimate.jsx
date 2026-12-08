import { useEffect, useId, useRef, useState } from "react";
import {
  artFinishIcon,
  backgroundAddOnGroup,
  characterAddOnIcon,
  layersAddOnIcon,
  packAddOnIcon,
} from "../data/addOns.js";
import { commissionTypes } from "../data/catalog.js";
import { licenceTiers, usageGroupTitle } from "../data/licences.js";
import { getCommissionUrl } from "../links.js";
import {
  formatAddOnPrice,
  formatEuros,
  formatShortEuros,
  getPackDetail,
  getPercentAmount,
  getQuantityPrice,
  maxPackSize,
  resolveAmounts,
} from "../prices.js";
import {
  AddOnGroup,
  AddOnVariants,
  EstimateOption,
  getAddOnDescription,
  InfoHint,
  PackQuantity,
} from "./AddOns.jsx";
import { CommissionLayout } from "./Layout.jsx";
import { CommissionTerms } from "./Terms.jsx";

function CommissionSummary({ summary }) {
  const [copyResult, setCopyResult] = useState(null);
  const manualCopy = useRef(null);
  const result = copyResult?.summary === summary ? copyResult.status : null;

  useEffect(() => {
    if (result === "manual") {
      manualCopy.current?.focus();
      manualCopy.current?.select();
    }
  }, [result]);

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopyResult({ summary, status: "copied" });
    } catch {
      setCopyResult({ summary, status: "manual" });
    }
  }

  return (
    <div className="commission-summary">
      <button
        className="commission-copy-summary"
        onClick={copySummary}
        type="button"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <rect x="8" y="8" width="12" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </svg>
        Copy summary
      </button>
      <p className="commission-copy-feedback" role="status">
        {result === "copied"
          ? "Summary copied. Save it for when requests open."
          : result === "manual"
            ? "Clipboard unavailable. Copy the selected summary."
            : null}
      </p>
      {result === "manual" && (
        <textarea
          aria-label="Commission summary to copy manually"
          className="commission-summary-text"
          onFocus={(event) => event.currentTarget.select()}
          readOnly
          ref={manualCopy}
          rows={5}
          value={summary}
        />
      )}
    </div>
  );
}

export function CommissionEstimate({
  name,
  groups,
  estimate,
  drafts,
  pageMode,
}) {
  const saved = drafts.get(name);
  const [finish, setFinish] = useState(saved?.finish ?? estimate.defaultFinish);
  // Single-choice groups start on their first item
  const initialChoices = () =>
    Object.fromEntries(
      groups
        .filter((group) => group.single)
        .map((group) => [group.title, group.items[0]]),
    );
  const [choices, setChoices] = useState(
    () => saved?.choices ?? initialChoices(),
  );
  const [extras, setExtras] = useState(saved?.extras ?? []);
  // Index of the option picked for each add-on that has several
  const [variants, setVariants] = useState(saved?.variants ?? {});
  const [packIndex, setPackIndex] = useState(saved?.packIndex ?? 0);
  const [type, setType] = useState(saved?.type ?? estimate.types?.[0].label);
  const [format, setFormat] = useState(
    saved?.format ?? estimate.formats?.[0].label,
  );
  const [quantity, setQuantity] = useState(saved?.quantity ?? "2");
  const [breakdownOpened, setBreakdownOpened] = useState(false);
  const breakdownId = useId();

  useEffect(() => {
    const draft = {
      finish,
      choices,
      extras,
      variants,
      packIndex,
      type,
      format,
      quantity,
    };
    drafts.set(name, draft);
    if (pageMode) {
      window.history.replaceState(
        window.history.state,
        "",
        getCommissionUrl(name, draft),
      );
    }
  }, [
    drafts,
    name,
    pageMode,
    finish,
    choices,
    extras,
    variants,
    packIndex,
    type,
    format,
    quantity,
  ]);

  // Finish prices follow the chosen character format when there is one
  const finishPrices = estimate.formats
    ? estimate.formats.find((option) => option.label === format).prices
    : estimate.finishes;
  const basePrice = finishPrices[finish];
  const addOns = resolveAmounts(estimate.addOns, format, finish);
  const pack = estimate.packs?.[packIndex];
  const packCount = Math.min(
    maxPackSize,
    Math.max(1, Math.floor(Number(quantity)) || 1),
  );
  const getPackPrice = (option) => {
    if (option.custom) return 0;
    if (option.chooseQuantity) {
      return getQuantityPrice(estimate.packs, finish, packCount);
    }
    // Some packs are priced differently for each type of order
    return (option.typePrices?.[type] ?? option.prices)[finish];
  };
  // What is paid before any add-on: the chosen pack, or else the art finish
  const startingPrice = pack ? getPackPrice(pack) : basePrice;
  // How many designs the order holds, for add-ons priced for each of them
  const unitCount = pack ? (pack.size ?? packCount) : 1;
  const getPriceAmount = (price, base = basePrice) => {
    if (!price || price.custom) return 0;
    if (price.perUnit) return price.amount * unitCount;
    // Licences follow the whole starting price (chosen pack included)
    if (price.percent) {
      return getPercentAmount(price, price.onOrder ? startingPrice : base);
    }
    return price.amount ?? price;
  };
  const getBase = (price) => (price?.onOrder ? startingPrice : basePrice);
  const getVariant = (item) =>
    variants[item] ?? addOns[item].defaultOption ?? 0;
  // The price that applies to an add-on, following the size picked for it
  const getPrice = (item) => {
    const price = addOns[item];
    return price?.options ? price.options[getVariant(item)] : price;
  };
  const getAmount = (item) => getPriceAmount(getPrice(item));
  // Add-ons with options show their lowest price until ticked
  const getPriceLabel = (item) => {
    const price = addOns[item];
    if (price?.perUnit) {
      return extras.includes(item)
        ? `+${formatEuros(getAmount(item))}`
        : `+€${price.amount} per ${estimate.unit}`;
    }
    if (!price?.options) {
      return formatAddOnPrice(
        price,
        getBase(price),
        estimate.hidePercentAmounts,
      );
    }
    if (extras.includes(item)) {
      const { custom, from } = getPrice(item);
      if (custom) return "Custom Quote";
      return `${from ? "From " : ""}+${formatEuros(getAmount(item))}`;
    }
    const priced = price.options.filter((option) => !option.custom);
    return `From +${formatEuros(Math.min(...priced.map(getPriceAmount)))}`;
  };
  // Colour-only add-ons need a colour finish; others need another add-on first
  const needsColour = (item) =>
    Boolean(estimate.colourOnly?.includes(item)) &&
    !estimate.colourFinishes.includes(finish);
  const needsCompanion = (item) =>
    Boolean(estimate.requires?.[item]) &&
    !estimate.requires[item].some((other) => extras.includes(other));
  const isUnavailable = (item) => needsColour(item) || needsCompanion(item);
  const getUnavailableLabel = (item) =>
    needsColour(item) ? "Colour finishes only" : "Add a companion first";
  const isPicked = (item) => extras.includes(item) && !isUnavailable(item);
  const sumAmounts = (items) =>
    items.reduce((sum, item) => sum + getAmount(item), 0);
  const { [backgroundAddOnGroup.title]: background, ...otherChoices } = choices;
  const pickedExtras = extras.filter(isPicked);
  const addOnItems = [...Object.values(otherChoices), ...pickedExtras];
  const backgroundPrice = getAmount(background);
  const addOnsPrice = sumAmounts(addOnItems);
  const hasUnpriced = [background, ...addOnItems].some(
    (item) => item && (addOns[item] === undefined || getPrice(item)?.custom),
  );

  // Packages are combinations of the options above, so their price is the sum
  // of those options rather than a figure of its own
  const getPresetPrice = (preset) => {
    const base = finishPrices[preset.finish];
    return preset.extras.reduce((sum, item) => {
      const price = addOns[item];
      const option = price?.options
        ? price.options[preset.variants?.[item] ?? price.defaultOption ?? 0]
        : price;
      return sum + getPriceAmount(option, base);
    }, base);
  };
  const isPresetActive = (preset) => {
    const picked = extras.filter(isPicked);
    return (
      finish === preset.finish &&
      picked.length === preset.extras.length &&
      preset.extras.every(
        (item) =>
          picked.includes(item) &&
          (!addOns[item].options ||
            getVariant(item) === (preset.variants?.[item] ?? 0)),
      )
    );
  };

  function applyPreset(preset) {
    setFinish(preset.finish);
    setExtras(preset.extras);
    setVariants(preset.variants ?? {});
  }

  function getLineValue(item) {
    if (addOns[item] === undefined || getPrice(item)?.custom) {
      return "On request";
    }
    if (addOns[item] === 0) return "Included";
    return formatEuros(getAmount(item));
  }

  const estimatedTotal = pack?.custom
    ? "Custom Quote"
    : formatEuros(startingPrice + backgroundPrice + addOnsPrice);
  const selectionSummary = [
    format,
    type,
    finish,
    pack &&
      (pack.chooseQuantity
        ? `${packCount} ${estimate.unit}${packCount === 1 ? "" : "s"}`
        : pack.label),
    pickedExtras.length === 0
      ? "No extras"
      : `${pickedExtras.length} extra${pickedExtras.length === 1 ? "" : "s"}`,
  ]
    .filter(Boolean)
    .join(" · ");
  const plannedForLaunch = commissionTypes.some((category) =>
    category.available.includes(name),
  );
  const summary = [
    `Bloderyn commission — ${name}`,
    plannedForLaunch
      ? "Planned for launch — requests are not open yet."
      : "Coming later — preview only; not available to request yet.",
    `Finish: ${finish}`,
    format && `Format: ${format}`,
    type && `Type: ${type}`,
    pack && `Package: ${pack.label}`,
    pack && !pack.custom && `Quantity: ${unitCount} × ${estimate.unit}`,
    `Base price: ${pack?.custom ? "On request" : formatEuros(startingPrice)}`,
    background && `Background: ${background} — ${getLineValue(background)}`,
    ...addOnItems.map(
      (item) =>
        `${item}${addOns[item]?.options ? ` (${getPrice(item).label})` : ""} — ${getLineValue(item)}`,
    ),
    `Estimated starting price: ${estimatedTotal}`,
    hasUnpriced && "Plus selected extras priced on request.",
    estimate.note,
    "Final quote confirmed before payment. This summary does not reserve a slot or submit a request.",
  ]
    .filter(Boolean)
    .join("\n");

  function resetOptions() {
    setFinish(estimate.defaultFinish);
    setChoices(initialChoices());
    setExtras([]);
    setVariants({});
    setPackIndex(0);
    setType(estimate.types?.[0].label);
    setFormat(estimate.formats?.[0].label);
    setQuantity("2");
  }

  function toggleExtra(item) {
    setExtras((current) =>
      current.includes(item)
        ? current.filter((other) => other !== item)
        : [...current, item],
    );
  }

  return (
    <>
      <CommissionLayout name={name} pageMode={pageMode}>
        <div className="commission-config-heading">
          <h3 className="commission-config-title">Your options</h3>
          <button
            className="commission-reset"
            onClick={resetOptions}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5" />
            </svg>
            Reset
          </button>
        </div>
        {estimate.presets && (
          <AddOnGroup
            description={estimate.presetsDescription}
            icon={packAddOnIcon}
            listClassName="commission-options commission-finish-options"
            title={estimate.presetsTitle}
          >
            {estimate.presets.map((preset) => (
              <EstimateOption
                checked={isPresetActive(preset)}
                className="commission-option--finish"
                detail={preset.detail}
                key={preset.label}
                label={preset.label}
                name="package"
                onChange={() => applyPreset(preset)}
                price={formatShortEuros(getPresetPrice(preset))}
                type="radio"
              />
            ))}
          </AddOnGroup>
        )}

        {estimate.formats && (
          <AddOnGroup
            icon={characterAddOnIcon}
            listClassName="commission-options commission-finish-options"
            title="Character Format"
          >
            {estimate.formats.map((option) => (
              <EstimateOption
                checked={format === option.label}
                className="commission-option--finish"
                detail={option.description}
                key={option.label}
                label={option.label}
                name="character-format"
                onChange={() => setFormat(option.label)}
                price={`€${option.prices[finish]}`}
                type="radio"
              />
            ))}
          </AddOnGroup>
        )}

        <AddOnGroup
          icon={artFinishIcon}
          listClassName="commission-options commission-finish-options"
          title="Art Finish"
        >
          {Object.entries(finishPrices).map(([item, price]) => (
            <EstimateOption
              checked={finish === item}
              className="commission-option--finish"
              detail={estimate.finishDescriptions?.[item]}
              key={item}
              label={item}
              name="art-finish"
              onChange={() => setFinish(item)}
              price={`€${price}`}
              type="radio"
            />
          ))}
        </AddOnGroup>

        {estimate.types && (
          <AddOnGroup
            icon={layersAddOnIcon}
            listClassName="commission-options commission-finish-options commission-badge-types"
            title="Badge Type"
          >
            {estimate.types.map((option) => (
              <EstimateOption
                art={option.art}
                checked={type === option.label}
                className="commission-option--finish"
                detail={option.description}
                key={option.label}
                label={option.label}
                name="badge-type"
                onChange={() => setType(option.label)}
                type="radio"
              />
            ))}
          </AddOnGroup>
        )}

        {estimate.packs && (
          <AddOnGroup
            icon={packAddOnIcon}
            listClassName="commission-options commission-finish-options"
            description={estimate.packsDescription}
            title={`${estimate.unit[0].toUpperCase()}${estimate.unit.slice(1)} Packs`}
          >
            {estimate.packs.map((option, index) => {
              const price = getPackPrice(option);

              return (
                <EstimateOption
                  checked={packIndex === index}
                  className="commission-option--finish"
                  detail={
                    option.custom
                      ? option.description
                      : getPackDetail(
                          price,
                          option.size ?? packCount,
                          basePrice,
                        )
                  }
                  key={option.label}
                  label={option.label}
                  name="pack"
                  onChange={() => setPackIndex(index)}
                  price={
                    option.custom ? "Custom Quote" : formatShortEuros(price)
                  }
                  type="radio"
                />
              );
            })}
            {pack.chooseQuantity && (
              <PackQuantity
                onBlur={() => setQuantity(String(packCount))}
                onChange={setQuantity}
                unit={estimate.unit}
                value={quantity}
              />
            )}
          </AddOnGroup>
        )}

        <div className="commission-extras-heading">
          <h3 className="commission-modal-label">Optional extras</h3>
          <InfoHint />
        </div>

        {groups.map((group) => {
          const isUsage = group.title === usageGroupTitle;
          const choose = (item) =>
            setChoices((current) => ({ ...current, [group.title]: item }));

          return (
            <AddOnGroup
              collapsible
              description={group.description}
              icon={group.icon}
              key={group.title}
              listClassName="commission-options"
              selectedCount={
                group.single ? 0 : group.items.filter(isPicked).length
              }
              selection={group.single ? choices[group.title] : undefined}
              title={group.title}
            >
              {group.items.map((item) => {
                const options = addOns[item]?.options;
                const checked = group.single
                  ? choices[group.title] === item
                  : isPicked(item);
                const unavailable = isUnavailable(item);

                return (
                  <EstimateOption
                    checked={checked}
                    className={
                      isUsage
                        ? "commission-option--usage"
                        : !group.single
                          ? "commission-option--check"
                          : ""
                    }
                    description={getAddOnDescription(name, item)}
                    detail={
                      isUsage
                        ? licenceTiers.find((licence) => licence.name === item)
                            ?.optionSummary
                        : undefined
                    }
                    disabled={unavailable}
                    key={item}
                    label={item}
                    name={group.title}
                    onChange={() =>
                      group.single ? choose(item) : toggleExtra(item)
                    }
                    price={
                      unavailable
                        ? getUnavailableLabel(item)
                        : isUsage
                          ? formatAddOnPrice(
                              addOns[item],
                              getBase(addOns[item]),
                              true,
                            )
                          : getPriceLabel(item)
                    }
                    sectionLabel={
                      isUsage && item === "Exclusive Licence"
                        ? "Special agreements"
                        : undefined
                    }
                    type={group.single ? "radio" : "checkbox"}
                  >
                    {options && checked && (
                      <AddOnVariants
                        basePrice={getBase(options[0])}
                        hidePercentAmounts={estimate.hidePercentAmounts}
                        item={item}
                        onSelect={(index) =>
                          setVariants((current) => ({
                            ...current,
                            [item]: index,
                          }))
                        }
                        options={options}
                        selected={getVariant(item)}
                      />
                    )}
                  </EstimateOption>
                );
              })}
              {isUsage && (
                <li className="commission-usage-note">
                  Estimated fees use your base price, before other extras.
                </li>
              )}
            </AddOnGroup>
          );
        })}

        <CommissionTerms keyTerms={estimate.keyTerms} terms={estimate.terms} />
      </CommissionLayout>

      <footer className="commission-estimate-bar commission-estimate-bar--interactive">
        <div className="commission-estimate-bar-main">
          <div className="commission-estimate-total">
            <p className="commission-modal-label">Estimated total</p>
            <div className="commission-estimate-selection">
              <p
                aria-atomic="true"
                aria-live="polite"
                className="commission-estimate-amount"
              >
                {estimatedTotal}
              </p>
              <p className="commission-selection-summary">{selectionSummary}</p>
            </div>
            {hasUnpriced && (
              <p className="commission-unpriced-note">
                Plus selected extras priced on request.
              </p>
            )}
            <p className="commission-estimate-disclaimer">
              Final price confirmed before payment.
            </p>
          </div>
          <button
            aria-controls={breakdownId}
            aria-expanded={breakdownOpened}
            className="commission-breakdown-toggle"
            onClick={() => setBreakdownOpened((current) => !current)}
            type="button"
          >
            {breakdownOpened ? "Hide breakdown" : "View breakdown"}
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="m7 14 5-5 5 5" />
            </svg>
          </button>
        </div>
        <div
          className="commission-breakdown"
          data-open={breakdownOpened}
          inert={!breakdownOpened}
          id={breakdownId}
        >
          <dl className="commission-estimate-lines">
            <div>
              <dt>
                {pack && `${pack.label} · `}
                {pack?.chooseQuantity && `${packCount} ${estimate.unit}s · `}
                {type && `${type} · `}
                {format && `${format} · `}
                {finish}
              </dt>
              <dd>
                {pack?.custom ? "On request" : formatEuros(startingPrice)}
              </dd>
            </div>
            {background && (
              <div>
                <dt>{background}</dt>
                <dd>
                  {getPrice(background)?.custom
                    ? "On request"
                    : formatEuros(backgroundPrice)}
                </dd>
              </div>
            )}
            {addOnItems.map((item) => (
              <div key={item}>
                <dt>
                  {item}
                  {addOns[item]?.options && ` · ${getPrice(item).label}`}
                  {addOns[item]?.perUnit &&
                    ` · ${unitCount} × €${addOns[item].amount}`}
                </dt>
                <dd>{getLineValue(item)}</dd>
              </div>
            ))}
          </dl>
          <p className="commission-addon-note">{estimate.note}</p>
        </div>
        <CommissionSummary summary={summary} />
      </footer>
    </>
  );
}
