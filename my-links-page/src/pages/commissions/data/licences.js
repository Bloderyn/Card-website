import { commissionAddOnGroups, sharedAddOnDescriptions } from "./addOns.js";
import { commissionEstimates } from "./estimates.jsx";

// Usage licences. Personal and non-commercial use is always included; content
// creator use costs 30% of the base price unless the commission already covers
// it, and commercial use costs 100%. Merchandise starts at 200%, while
// exclusive licences and copyright transfers are always a custom quote.
export const licenceTiers = [
  {
    name: "Personal & Non-Commercial Use",
    price: "Included",
    optionSummary: "Personal profiles and non-monetised accounts.",
    summary:
      "For private use and public display on personal, non-monetised accounts.",
    uses: [
      "Personal wallpaper",
      "Personal collection",
      "Gift for a loved one",
      "Private character profile",
      "Print for strictly personal use",
      "Private roleplay games",
      "Discord profile picture",
      "Instagram, Bluesky or X avatar",
      "Personal banner",
      "Posts on non-monetised accounts",
      "Public showcase of an original character",
      "Community and roleplay profiles",
    ],
    note: "This licence does not allow using the artwork to promote a business, a product or a monetised account.",
  },
  {
    name: "Content Creator Use",
    price: "+30%",
    optionSummary: "Streams and monetised channels.",
    summary:
      "For content creators using the artwork on monetised channels and platforms.",
    uses: [
      "Monetised Twitch channels",
      "Monetised YouTube channels",
      "Subscriber emotes and badges",
      "PNGTubers",
      "Visual identity of an independent streamer",
      "Streaming overlays and graphic elements",
      "Posts and content monetised on social media",
    ],
    note: "This licence does not include the sale of derived products or advertising campaigns for third-party brands.",
  },
  {
    name: "Commercial Use",
    price: "+100%",
    optionSummary: "Business promotion and advertising.",
    summary: "For business-related and commercial applications.",
    uses: [
      "Company promotion",
      "Advertising campaigns",
      "Professional websites",
      "Promotional illustrations",
      "Marketing materials",
      "Brand visuals",
      "Commercial editorial use agreed in the licence",
    ],
  },
  {
    name: "Merchandise & Resale",
    price: "From +200%",
    optionSummary: "Products featuring the artwork that you sell.",
    summary:
      "For the reproduction and sale of products featuring the commissioned artwork.",
    uses: [
      "T-shirts and clothing",
      "Posters and prints",
      "Physical stickers for sale",
      "Keychains and other derived products",
      "Paid digital products",
      "Illustrations integrated into games or commercial products",
    ],
    note: "This is a starting price. I will always ask for details about the project, quantities, formats and distribution before confirming a final quote.",
  },
  {
    name: "Exclusive Licence",
    price: "Custom Quote",
    optionSummary: "Exclusive usage under conditions agreed before payment.",
    summary:
      "An exclusive licence under the conditions agreed in writing before payment.",
    uses: [],
  },
  {
    name: "Copyright Transfer",
    price: "Custom Quote",
    optionSummary:
      "Copyright ownership under conditions agreed before payment.",
    summary:
      "A full transfer of the copyright, under the conditions agreed in writing before payment.",
    uses: [],
  },
];

export const usageGroupTitle = "Usage Rights";

const usageRightsIcon =
  "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4";

const usageTierNames = licenceTiers.map((licence) => licence.name);

// Commissions whose price already covers standard content creator use
const creatorUseIncluded = ["Emotes", "Stickers", "Twitch badges", "PNGTuber"];

const usageDescriptions = {
  "Personal & Non-Commercial Use":
    "Private use, plus display on personal, non-monetised accounts such as profile pictures, banners and posts.",
  "Content Creator Use":
    "Monetised Twitch and YouTube channels, overlays, subscriber emotes and badges, and monetised social media content.",
  "Commercial Use":
    "Company promotion, advertising, professional websites, marketing materials and brand visuals.",
  "Merchandise & Resale":
    "Products featuring the artwork that are made for sale. A starting price, confirmed by a custom quote.",
  "Exclusive Licence":
    "An exclusive licence under the conditions agreed in writing.",
  "Copyright Transfer":
    "A full transfer of the copyright, under the conditions agreed in writing.",
};

Object.assign(sharedAddOnDescriptions, usageDescriptions);

// Every commission gets the same licences, priced by what it already covers
Object.keys(commissionEstimates).forEach((name) => {
  const creatorIsIncluded = creatorUseIncluded.includes(name);

  commissionAddOnGroups[name].push({
    title: usageGroupTitle,
    icon: usageRightsIcon,
    single: true,
    description: `Choose how you’ll use your artwork. ${
      creatorIsIncluded
        ? "Personal and standard content creator use are included."
        : "Personal use is included."
    }`,
    items: usageTierNames,
  });

  Object.assign(commissionEstimates[name].addOns, {
    "Personal & Non-Commercial Use": 0,
    "Content Creator Use": creatorIsIncluded
      ? 0
      : { percent: 30, onOrder: true },
    "Commercial Use": { percent: 100, onOrder: true },
    "Merchandise & Resale": { percent: 200, from: true, onOrder: true },
    "Exclusive Licence": { custom: true },
    "Copyright Transfer": { custom: true },
  });
});

// Read these from this file: the statements above complete them.
export { commissionAddOnGroups, commissionEstimates, sharedAddOnDescriptions };
