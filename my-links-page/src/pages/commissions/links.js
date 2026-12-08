import { commissionTypes } from "./data/catalog.js";
import { commissionAddOnGroups, commissionEstimates } from "./data/licences.js";

// A commission's own page keeps the chosen options in its address, so they
// survive a new tab or a reload and can be sent to someone else
export function getCommissionUrl(name, draft) {
  const url = new URL(window.location.href);
  url.searchParams.set("commission", name);
  if (draft) url.searchParams.set("options", JSON.stringify(draft));
  else url.searchParams.delete("options");
  url.hash = "commissions";
  return url.href;
}

export function getPageCommission() {
  const name = new URLSearchParams(window.location.search).get("commission");
  const known = commissionTypes.some(
    (type) => type.available.includes(name) || type.later.includes(name),
  );
  return known ? name : null;
}

// Links can be edited or outlive a price list, so only choices that still
// exist are restored
export function readLinkedDraft(name) {
  const estimate = commissionEstimates[name];
  if (!estimate) return null;

  let linked;
  try {
    linked = JSON.parse(
      new URLSearchParams(window.location.search).get("options"),
    );
  } catch {
    return null;
  }
  if (!linked) return null;

  const groups = commissionAddOnGroups[name];
  const findLabel = (options, label) =>
    options?.some((option) => option.label === label) ? label : undefined;
  const format = findLabel(estimate.formats, linked.format);
  const finishes = estimate.formats
    ? estimate.formats.find(
        (option) => option.label === (format ?? estimate.formats[0].label),
      ).prices
    : estimate.finishes;
  const extraItems = groups
    .filter((group) => !group.single)
    .flatMap((group) => group.items);

  return {
    format,
    type: findLabel(estimate.types, linked.type),
    finish: Object.keys(finishes).includes(linked.finish)
      ? linked.finish
      : undefined,
    choices: Object.fromEntries(
      groups
        .filter((group) => group.single)
        .map((group) => {
          const item = linked.choices?.[group.title];
          return [
            group.title,
            group.items.includes(item) ? item : group.items[0],
          ];
        }),
    ),
    extras: Array.isArray(linked.extras)
      ? extraItems.filter((item) => linked.extras.includes(item))
      : undefined,
    variants: Object.fromEntries(
      Object.entries(linked.variants ?? {}).filter(
        ([item, index]) => estimate.addOns[item]?.options?.[index],
      ),
    ),
    packIndex: estimate.packs?.[linked.packIndex]
      ? Number(linked.packIndex)
      : undefined,
    quantity: /^\d{1,4}$/.test(linked.quantity) ? linked.quantity : undefined,
  };
}
