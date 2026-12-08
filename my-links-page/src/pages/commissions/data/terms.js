import { licenceTiers } from "./licences.js";

// What commissions cover, shown on the page and in every pop-up
export const drawingScopeNote =
  "If you’re unsure whether your idea is something I can draw, feel free to contact me before ordering. I reserve the right to decline a request that I’m not comfortable with or that doesn’t fit my style.";

export const drawingScope = {
  will: {
    title: "What I will draw",
    items: [
      "Original characters and fan art",
      "Fantasy characters, including elves, demons, monsters and other humanoid or creature characters",
      "Character portraits, outfits, accessories and props",
      "Single characters or small groups",
      "Mild blood or dark themes",
    ],
  },
  wont: {
    title: "What I won't draw",
    items: [
      "NSFW or explicit sexual content",
      "Fetish content",
      "Hate symbols or content promoting discrimination",
      "Extremely graphic violence or gore",
      "Complex machinery or highly detailed vehicles",
    ],
  },
};

// The full journey, shown on the page and in every commission dialog.
const productionSteps = [
  {
    title: "Find your fit",
    text: "Choose a commission type and see what’s included.",
  },
  {
    title: "Make it yours",
    text: "Explore finishes and extras to build your estimate. Copy your commission summary to keep your choices for later.",
  },
  {
    title: "Request on Ko-fi",
    text: "When commissions open, share your idea on Ko-fi. Your final quote is confirmed before payment.",
  },
  {
    title: "Order and payment",
    text: "Once your request is accepted and payment is completed, I’ll begin working on your commission.",
  },
  {
    title: "Rough sketch",
    summary: "Review your character’s pose and composition before I move on.",
    detailsLabel: "Sketch approval & revisions",
    approval: true,
    text: "I’ll send you the rough sketch to approve the pose and composition. You may request up to 2 rounds of revisions at this stage. Please group your requested changes into one message per round.",
  },
  {
    title: "Clean line art",
    summary: "I’ll refine the approved sketch into clean line art.",
    detailsLabel: "Changes after sketch approval",
    text: "Once the sketch is approved, I’ll clean up the drawing and complete the line art. Only minor adjustments can be requested at this stage. Major changes may require an additional fee.",
  },
  {
    title: "Flat colours",
    summary: "Check the main colours before rendering begins.",
    detailsLabel: "Colour approval & adjustments",
    approval: true,
    text: "I’ll send you the artwork with flat colours so you can check the main colour choices. Minor colour adjustments can be requested before I begin rendering.",
  },
  {
    title: "Final rendering and delivery",
    summary: "I’ll complete the rendering and send you the finished artwork.",
    detailsLabel: "Delivery & corrections",
    text: "I’ll complete the rendering and send you the finished artwork. Only small corrections can be made at this stage.",
  },
];

export const commissionPhases = [
  {
    title: "Choose & request",
    caption: "Before drawing begins",
    steps: productionSteps.slice(0, 4),
  },
  {
    title: "Create & review",
    caption: "Feedback & approvals",
    steps: productionSteps.slice(4, 7),
  },
  {
    title: "Finish & delivery",
    caption: "Your finished artwork",
    steps: productionSteps.slice(7),
  },
];

export const productionNote =
  "Changes requested after you approve a stage may require an additional fee or may not be possible. Corrections needed because of a mistake on my part won’t count as a revision.";

export const termsOfService = [
  {
    label: "Payment",
    text: "Full payment is required before I begin working on your commission.",
  },
  {
    label: "Revisions",
    text: "You may request up to 2 rounds of revisions at the rough sketch stage. Minor adjustments can be requested at the flat-colours stage. Changes requested after a stage has been approved may require an additional fee. Corrections for mistakes on my part are always free.",
  },
  {
    label: "Cancellations and refunds",
    text: "If you need to cancel, please contact me as soon as possible. Any refund will depend on the stage of work and applicable consumer rights.",
  },
  {
    label: "Personal use",
    text: "You may use the finished artwork for personal purposes and share it on your personal social media with credit. This does not include commercial use.",
  },
  {
    label: "Commercial use",
    text: "Commercial rights must be discussed and agreed upon before ordering. Additional fees may apply.",
  },
  {
    label: "Copyright",
    text: "I retain the copyright to the artwork. You retain ownership of your character and may not claim the artwork as your own.",
  },
  {
    label: "AI use",
    text: "Commissioned artwork is drawn by hand and is not generated with AI.",
  },
];

export const commissionPolicyGroups = [
  {
    title: "Payment & cancellations",
    summary:
      "Payment is required before work starts; refunds depend on the stage of work.",
    labels: ["Payment", "Cancellations and refunds"],
  },
  {
    title: "Revisions",
    summary:
      "Up to two sketch revision rounds, with limited changes at later stages.",
    labels: ["Revisions"],
  },
  {
    title: "Usage & copyright",
    summary:
      "Personal use is included; commercial rights require prior agreement.",
    labels: ["Personal use", "Commercial use", "Copyright"],
  },
  {
    title: "How the artwork is made",
    summary: "Artwork is drawn by hand without AI generation.",
    labels: ["AI use"],
  },
];

// Terms shown at the bottom of every commission pop-up
export const generalTerms = [
  {
    title: "Pricing & Estimates",
    paragraphs: [
      "The displayed total is an estimated price based on your selected options. Final pricing may vary depending on the complexity, scope and specific requirements of your commission.",
      'All requests are reviewed individually before acceptance. Selecting an option marked as "Custom Quote" requires a personalised price assessment.',
      "No payment is required until the final quote has been confirmed.",
    ],
  },
  {
    title: "Customisation & Additional Versions",
    paragraphs: [
      "Initial artistic choices within the scope of your selected commission are included in the base price.",
      "Additional fees apply only to extra artwork, alternative versions or elements requiring work beyond the standard commission scope.",
      "Alternative versions are delivered independently unless otherwise agreed. Combinations of multiple variations may require additional fees.",
      "The same design element will not be charged twice under different add-on categories.",
    ],
  },
  {
    title: "Percentage-Based Add-ons",
    paragraphs: [
      "Percentage-based fees are calculated using the relevant artwork or character costs, depending on the selected add-on.",
      "Unrelated add-ons, shared backgrounds and previously purchased alternative versions are excluded from the calculation unless otherwise specified.",
      "All applicable fees will be reflected in your final personalised quote.",
    ],
  },
  {
    title: "Digital Delivery",
    paragraphs: [
      "All commissions are delivered digitally. No physical products will be shipped.",
      "Final files are provided in the formats appropriate to your selected commission type. Additional file formats, editable source files or specialised export requirements must be requested before payment and may incur additional fees.",
    ],
  },
  {
    title: "Commission Process",
    steps: productionSteps,
    paragraphs: [productionNote],
  },
  {
    title: "Content Guidelines",
    paragraphs: [
      "Commissions cover original characters, fan art, fantasy characters and creatures, portraits, outfits, accessories and props, in single characters or small groups. Mild blood and dark themes are welcome.",
      "I do not draw NSFW or explicit sexual content, fetish content, hate symbols or content promoting discrimination, extremely graphic violence or gore, or complex machinery and highly detailed vehicles.",
      drawingScopeNote,
    ],
  },
  {
    title: "Usage Rights",
    paragraphs: [
      "Usage rights depend on the selected commission type and agreed licence. Every commission includes Personal & Non-Commercial Use, including display on personal, non-monetised social media accounts.",
      "Licence percentages are calculated from the base price of your commission (art finish or pack), before other extras. Emotes, stickers, Twitch badges and PNGTubers also include standard content creator use.",
      "Sharing your commission on social media with credit to the artist is always free and never requires an additional licence.",
      "Purchasing a commission does not automatically transfer copyright or exclusive ownership of the artwork.",
    ],
    licences: licenceTiers,
  },
  {
    title: "Terms of Service",
    paragraphs: [
      "Submitting a commission request does not guarantee acceptance or reserve a commission slot.",
      "By proceeding with an approved commission and submitting payment, you agree to the confirmed project scope, final price and the terms below.",
    ],
  },
];

export const commissionModalPolicyGroups = [
  {
    title: "Pricing & payment",
    sections: ["Pricing & Estimates", "Terms of Service"],
    labels: ["Payment"],
  },
  {
    title: "Changes & revisions",
    sections: [
      "Customisation & Additional Versions",
      "Percentage-Based Add-ons",
    ],
    labels: ["Revisions"],
  },
  {
    title: "Process & delivery",
    sections: ["Commission Process", "Digital Delivery"],
    labels: ["AI use"],
  },
  {
    title: "Content guidelines",
    sections: ["Content Guidelines"],
    labels: [],
  },
  {
    title: "Usage & copyright",
    sections: ["Usage Rights"],
    labels: ["Personal use", "Commercial use", "Copyright"],
  },
  {
    title: "Cancellations & refunds",
    sections: [],
    labels: ["Cancellations and refunds"],
  },
];
