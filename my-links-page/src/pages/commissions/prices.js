// Percentage add-ons also show what they come to for the chosen art finish
export function formatAddOnPrice(price, basePrice, hidePercentAmounts) {
  if (price === undefined) return "Price on request";
  if (price === null) return "";
  if (price === 0) return "Included";
  if (price.custom) return "Custom Quote";
  let value = `+€${price.amount ?? price}`;
  if (price.percent) {
    value = `+${price.percent}%`;
    if (!hidePercentAmounts) {
      value += ` (${formatShortEuros(getPercentAmount(price, basePrice))})`;
    }
  }
  return price.from ? `From ${value}` : value;
}

export function formatOptionPrice(option, basePrice) {
  if (option.custom) return "Custom Quote";
  if (!option.percent) {
    return option.from ? `From +€${option.amount}` : `+€${option.amount}`;
  }
  return `+${option.percent}% (${formatEuros(getPercentAmount(option, basePrice))})`;
}

export const getPercentAmount = (price, basePrice) =>
  (basePrice * price.percent) / 100;

export const formatEuros = (amount) => `€${amount.toFixed(2)}`;

// Leaves the cents off whole amounts
export const formatShortEuros = (amount) =>
  Number.isInteger(amount) ? `€${amount}` : formatEuros(amount);

// Gives add-ons priced by character format or art finish the amount that
// applies to the current choice
export function resolveAmounts(addOns, format, finish) {
  const resolve = (price) => {
    if (price?.formatAmounts) {
      return { ...price, amount: price.formatAmounts[format] };
    }
    if (price?.finishAmounts) {
      return { ...price, amount: price.finishAmounts[finish] };
    }
    return price;
  };

  return Object.fromEntries(
    Object.entries(addOns).map(([item, price]) => [
      item,
      price?.options
        ? { ...price, options: price.options.map(resolve) }
        : resolve(price),
    ]),
  );
}

export const maxPackSize = 100;

// Prices any number of items along the fixed packs, so that each extra one
// lowers the price of one. Past the largest pack, its price per emote applies.
export function getQuantityPrice(packs, finish, count) {
  const fixed = packs.filter((pack) => pack.size);
  const lower = fixed.findLast((pack) => pack.size <= count);
  const upper = fixed.find((pack) => pack.size > count);
  if (!upper) return (lower.prices[finish] / lower.size) * count;
  const share = (count - lower.size) / (upper.size - lower.size);
  const price =
    lower.prices[finish] +
    share * (upper.prices[finish] - lower.prices[finish]);
  return Math.round(price * 100) / 100;
}

export function getPackDetail(price, size, singlePrice) {
  const each = price / size;
  const saving = Math.round((1 - each / singlePrice) * 100);
  return `${formatEuros(each)} each${saving ? ` · save ${saving}%` : ""}`;
}
