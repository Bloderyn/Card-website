const estimateNote =
  "All add-on prices are starting prices and may vary depending on complexity and the selected art finish. Additional character fees are calculated based on the selected art finish. A final quote will be provided before payment.";

const badgeGemPath = "M0-18l12 14-3 18-9 8-9-8-3-18z";

const colourVariationsArt = (
  <svg aria-hidden="true" className="commission-badge-art" viewBox="0 0 120 52">
    {["#8f7cb8", "#67a3a4", "#cfa968"].map((colour, index) => (
      <g key={colour} transform={`translate(${24 + index * 36} 24)`}>
        <path d={badgeGemPath} fill={colour} stroke="#6f6580" />
        <path d="M0-18v40M-12-4L0 4l12-8" fill="none" stroke="#ffffff66" />
      </g>
    ))}
  </svg>
);

const evolutionArt = (
  <svg aria-hidden="true" className="commission-badge-art" viewBox="0 0 120 52">
    <path
      d="M18 12l9 14-9 18-9-18zM56 12l9 14-9 18-9-18zM98 12l9 14-9 18-9-18z"
      fill="#9d89c2"
      stroke="#6f6580"
    />
    <path
      d="M45 15q-9 11 0 24M67 15q9 11 0 24M87 15q-9 11 0 24M109 15q9 11 0 24"
      fill="none"
      stroke="#cfa968"
      strokeLinecap="round"
      strokeWidth="2.5"
    />
    <path d="M87 13l-1-10 7 5 5-6 5 6 7-5-1 10z" fill="#cfa968" />
    <path
      d="M85 43h.01M111 43h.01"
      stroke="#cfa968"
      strokeLinecap="round"
      strokeWidth="6"
    />
  </svg>
);

const uniqueBadgesArt = (
  <svg aria-hidden="true" className="commission-badge-art" viewBox="0 0 120 52">
    <path d="M28 8a18 18 0 1 0 12 30 16 16 0 0 1-12-30z" fill="#b29acb" />
    <path d="M60 6l5 15 16 5-16 5-5 15-5-15-16-5 16-5z" fill="#cfa968" />
    <path
      d="M99 6c1 10 12 17 12 27a12 13 0 0 1-24 0c0-6 3-10 6-13l3 7c4-6 4-13 3-21z"
      fill="#ac73a3"
    />
    <path d="M99 29c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#dcb0c8" />
  </svg>
);

// Cel shading costs 20% more than flat colours
const badgePrices = (flat) => ({
  "Flat Colours": flat,
  "Cel Shading": Math.round(flat * 120) / 100,
});

const badgePack = (label, size, [colours, evolution, unique]) => ({
  label,
  size,
  typePrices: {
    "Colour Variations": badgePrices(colours),
    "Evolution Badges": badgePrices(evolution),
    "Unique Badges": badgePrices(unique),
  },
});

// Options for additional characters in a scene. Each one costs 90% of the
// Character Art price for its framing, which depends on the art finish.
const additionalCharacterOptions = (framing, rates) => [
  ...[1, 2, 3].map((count) => ({
    label: `${count} Additional Character${count > 1 ? "s" : ""}`,
    description: `Each ${framing.toLowerCase()} character is priced at 90% of its Character Art rate.`,
    finishAmounts: Object.fromEntries(
      Object.entries(rates).map(([finish, rate]) => [
        finish,
        (rate * 90 * count) / 100,
      ]),
    ),
  })),
  {
    label: "4+ Additional Characters",
    custom: true,
    description: "Requires a personalised quote.",
  },
];

// Commissions listed here get a price estimate in their pop-up. Amounts are in
// euros; 0 means included, and "percent" is a share of the chosen art finish.
// Add-ons with "options" open a list of sizes once ticked, where "custom" marks
// a size that needs a personalised quote.
export const commissionEstimates = {
  Headshot: {
    // Percentage sizes are listed without their euro amount
    hidePercentAmounts: true,
    finishes: {
      Sketch: 15,
      "Clean Sketch": 20,
      "Line Art": 22,
      "Flat Colours": 25,
      "Cel Shading": 35,
      "Full Rendering": 50,
    },
    defaultFinish: "Cel Shading",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees may apply to complex character designs, backgrounds, accessories and visual effects.",
      "Additional expressions, hairstyles and colour variations are delivered as separate artwork.",
      "Personal and non-commercial usage rights are included. Content creator, commercial and extended usage are available under Usage Rights.",
    ],
    terms: [
      "Each headshot includes one character, a custom facial expression, hairstyle and your selected art finish.",
      "Standard character features and simple accessories are included in the base price.",
      "Additional characters are priced individually according to their respective complexity and selected add-ons.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    addOns: {
      Transparent: 0,
      "Solid Colour": 0,
      Gradient: 0,
      "Decorative Background": 5,
      "Atmospheric Background": 10,
      "Detailed Background": 25,
      "Additional Character": {
        options: [
          {
            label: "1 additional character",
            percent: 90,
            description: "Two characters in total.",
          },
          {
            label: "2 additional characters",
            percent: 180,
            description: "Three characters in total.",
          },
          {
            label: "3 additional characters",
            percent: 270,
            description: "Four characters in total.",
          },
          {
            label: "4+ additional characters",
            custom: true,
            description: "Requires a personalised quote.",
          },
        ],
      },
      "Additional Expression": {
        options: [
          {
            label: "Minor",
            amount: 8,
            description: "Small changes to facial features.",
          },
          {
            label: "Moderate",
            amount: 12,
            description: "A noticeably different expression.",
          },
          {
            label: "Complex",
            amount: 18,
            description: "Significant facial changes.",
          },
          {
            label: "Expression Pack",
            amount: 30,
            description: "Three minor or moderate expressions.",
          },
        ],
      },
      "Alternative Hairstyle": {
        options: [
          {
            label: "Simple",
            amount: 10,
            description: "Small hairstyle changes.",
          },
          {
            label: "Moderate",
            amount: 15,
            description: "Partial redrawing of the hairstyle.",
          },
          {
            label: "Complex",
            amount: 25,
            description: "Intricate braids, curls or hairstyles.",
          },
          {
            label: "Original Hairstyle Design",
            amount: 30,
            description: "Starting price for a new design.",
          },
        ],
      },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 10,
            description: "Multiple distinctive details.",
          },
          {
            label: "Highly Detailed",
            amount: 20,
            description: "Intricate clothing, hair or features.",
          },
          {
            label: "Very Complex",
            amount: 30,
            description: "Extensive details or elaborate anatomy.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Requires individual assessment.",
          },
        ],
      },
      "Detailed Accessories": {
        options: [
          {
            label: "Detailed",
            amount: 5,
            description: "Ornamental jewellery or accessories.",
          },
          {
            label: "Complex",
            amount: 10,
            description: "Elaborate crowns or headpieces.",
          },
          {
            label: "Highly Complex",
            amount: 15,
            description: "Multiple intricate accessories.",
          },
        ],
      },
      "Decorative Frame": {
        options: [
          {
            label: "Simple",
            amount: 10,
            description: "Simple geometric or decorative borders.",
          },
          {
            label: "Detailed",
            amount: 15,
            description: "Floral or gothic ornaments.",
          },
          {
            label: "Highly Detailed",
            amount: 25,
            description: "Elaborate custom decorations.",
          },
        ],
      },
      "Magic & Special Effects": 5,
      "Alternative Colour Palette": 5,
    },
    note: estimateNote,
  },
  "Half-body": {
    // Percentage sizes are listed without their euro amount
    hidePercentAmounts: true,
    finishes: {
      Sketch: 25,
      "Clean Sketch": 30,
      "Line Art": 35,
      "Flat Colours": 45,
      "Cel Shading": 55,
      "Full Rendering": 75,
    },
    defaultFinish: "Cel Shading",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees may apply to complex designs, backgrounds, props, companions and visual effects.",
      "Alternative poses, outfits, hairstyles and expressions are delivered as separate artwork.",
      "Personal and non-commercial usage rights are included. Content creator, commercial and extended usage are available under Usage Rights.",
    ],
    terms: [
      "Each half-body commission includes one character, a custom pose, facial expression, outfit and your selected art finish.",
      "Standard clothing, character features and simple accessories are included in the base price.",
      "Additional characters are priced individually. Shared background elements are charged only once.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    addOns: {
      Transparent: 0,
      "Solid Colour": 0,
      Gradient: 0,
      "Decorative Background": 10,
      "Complex Decorative Background": 20,
      "Atmospheric Background": 15,
      "Complex Atmospheric Background": 30,
      "Simple Scenery": 25,
      "Semi-detailed Scenery": 35,
      "Detailed Background": 40,
      "Highly Detailed Background": 65,
      "Complex Background": { custom: true },
      "Additional Character": {
        options: [
          {
            label: "1 Additional Character",
            percent: 90,
          },
          {
            label: "2 Additional Characters",
            percent: 180,
          },
          {
            label: "3 Additional Characters",
            percent: 270,
          },
          {
            label: "4+ Additional Characters",
            custom: true,
          },
        ],
      },
      "Additional Facial Expressions": {
        options: [
          {
            label: "Minor",
            amount: 10,
            description: "Small changes to the eyes, eyebrows or mouth.",
          },
          {
            label: "Moderate",
            amount: 15,
            description: "A noticeably different facial expression.",
          },
          {
            label: "Complex",
            amount: 20,
            description:
              "Significant facial changes or exaggerated expressions.",
          },
          {
            label: "Expression Pack",
            amount: 35,
            description: "Three additional minor or moderate expressions.",
          },
        ],
      },
      "Alternative Pose": {
        options: [
          {
            label: "Minor Variation",
            percent: 30,
            description: "Small changes to hand placement or body posture.",
          },
          {
            label: "Moderate Variation",
            percent: 60,
            description: "Partial redrawing of the arms or upper body.",
          },
          {
            label: "Completely New Pose",
            percent: 90,
            description:
              "A substantially different pose requiring extensive redrawing.",
          },
          {
            label: "Complex Pose Variation",
            custom: true,
            description: "Elaborate poses or major perspective changes.",
          },
        ],
      },
      "Alternative Hairstyle": {
        options: [
          {
            label: "Simple",
            amount: 15,
            description: "Minor changes to the fringe or existing hairstyle.",
          },
          {
            label: "Moderate",
            amount: 20,
            description: "A different hairstyle requiring partial redrawing.",
          },
          {
            label: "Complex",
            amount: 30,
            description: "Elaborate braids, curls or intricate hairstyles.",
          },
          {
            label: "Original Hairstyle Design",
            amount: 35,
            from: true,
            description: "A new hairstyle developed from scratch.",
          },
        ],
      },
      "Alternative Outfit": {
        options: [
          {
            label: "Minor Outfit Variation",
            percent: 20,
            description: "Changes to selected clothing pieces or accessories.",
          },
          {
            label: "Moderate Outfit Variation",
            percent: 35,
            description: "Partial changes to the character's clothing.",
          },
          {
            label: "Alternative Outfit",
            percent: 50,
            description: "A different outfit based on existing references.",
          },
          {
            label: "Complex Alternative Outfit",
            percent: 80,
            description:
              "Elaborate clothing or armour requiring extensive redrawing.",
          },
          {
            label: "Original Outfit Design",
            custom: true,
            description: "A completely new outfit designed from scratch.",
          },
        ],
      },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 15,
            description:
              "Layered clothing, distinctive markings or multiple details.",
          },
          {
            label: "Highly Detailed",
            amount: 25,
            description:
              "Intricate armour, elaborate clothing or complex features.",
          },
          {
            label: "Very Complex",
            amount: 40,
            description: "Extensive details or particularly elaborate anatomy.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring individual assessment.",
          },
        ],
      },
      "Detailed Accessories": {
        options: [
          {
            label: "Detailed",
            amount: 10,
            description: "Elaborate jewellery or decorative accessories.",
          },
          {
            label: "Complex",
            amount: 20,
            description:
              "Intricate crowns, headpieces or multiple accessories.",
          },
          {
            label: "Highly Complex",
            amount: 30,
            description: "Extensive ornamental details.",
          },
        ],
      },
      "Weapons & Props": {
        options: [
          {
            label: "Simple",
            amount: 5,
            description: "Books, bottles or small everyday objects.",
          },
          {
            label: "Moderate",
            amount: 10,
            description: "Standard weapons, staffs or larger objects.",
          },
          {
            label: "Detailed",
            amount: 20,
            description: "Ornamental weapons or elaborate magical artefacts.",
          },
          {
            label: "Highly Complex",
            amount: 35,
            description: "Intricate weapons or complex equipment.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Particularly elaborate objects.",
          },
        ],
      },
      "Pet or Familiar": {
        options: [
          {
            label: "Small & Simple",
            amount: 15,
            description: "Small birds, rodents or simplified creatures.",
          },
          {
            label: "Medium",
            amount: 25,
            description: "Cats, foxes or similarly sized companions.",
          },
          {
            label: "Large",
            amount: 35,
            description: "Larger animals or creatures.",
          },
          {
            label: "Complex Creature",
            amount: 50,
            description: "Detailed monsters, dragons or magical creatures.",
          },
          {
            label: "Highly Complex Creature",
            custom: true,
            description: "Elaborate creatures requiring extensive work.",
          },
        ],
      },
      "Decorative Frame": {
        options: [
          {
            label: "Simple Frame",
            amount: 15,
            description: "Simple geometric or decorative borders.",
          },
          {
            label: "Detailed Ornamental Frame",
            amount: 25,
            description: "Floral, gothic or fantasy-inspired ornaments.",
          },
          {
            label: "Highly Detailed Frame",
            amount: 35,
            description: "Elaborate custom frames with intricate decorations.",
          },
        ],
      },
      "Magic & Special Effects": {
        options: [
          {
            label: "Subtle Effects",
            amount: 8,
            description: "Small sparks, glowing eyes or magical particles.",
          },
          {
            label: "Moderate Effects",
            amount: 15,
            description: "Magical auras, smoke or flames.",
          },
          {
            label: "Complex Effects",
            amount: 25,
            description: "Elaborate spells and dynamic magical effects.",
          },
          {
            label: "Advanced Effects",
            amount: 40,
            description:
              "Extensive effects interacting with lighting and shadows.",
          },
        ],
      },
      "Alternative Colour Palette": {
        options: [
          {
            label: "Minor Colour Variation",
            amount: 8,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            amount: 15,
            description: "A different colour scheme for the entire character.",
          },
          {
            label: "Complex Recolour",
            amount: 25,
            description:
              "A recolour requiring additional shading and lighting adjustments.",
          },
        ],
      },
    },
    note: estimateNote,
  },
  Avatar: {
    // Percentages are listed without their euro amount
    hidePercentAmounts: true,
    finishes: {
      "Line Art": 20,
      "Flat Colours": 25,
      "Cel Shading": 30,
      "Full Rendering": 40,
    },
    defaultFinish: "Cel Shading",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees may apply to complex designs, decorative backgrounds, frames, typography and visual effects.",
      "Additional expressions, hairstyles and colour variations are delivered as separate artwork.",
      "Personal and non-commercial usage rights are included, including use as a profile picture. Content creator, commercial and extended usage are available under Usage Rights.",
    ],
    terms: [
      "Each avatar is designed with a compact composition suitable for profile pictures and digital icons.",
      "Your initial facial expression, hairstyle, colour scheme and standard character features are included.",
      "Matching avatars are priced individually according to their respective complexity and selected add-ons.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    addOns: {
      Transparent: 0,
      "Solid Colour": 0,
      Gradient: 0,
      "Decorative Background": 5,
      "Themed Background": 10,
      "Alternative Colour Palette": 5,
      "Custom Text": 3,
      "Additional Facial Expressions": {
        options: [
          {
            label: "Minor",
            amount: 5,
            description: "Small changes to the eyes, eyebrows or mouth.",
          },
          {
            label: "Moderate",
            amount: 8,
            description: "A noticeably different facial expression.",
          },
          {
            label: "Complex",
            amount: 12,
            description:
              "Exaggerated expressions or significant facial changes.",
          },
          {
            label: "Expression Pack",
            amount: 20,
            description: "Three additional minor or moderate expressions.",
          },
        ],
      },
      "Alternative Hairstyle": {
        options: [
          {
            label: "Simple",
            amount: 8,
            description: "Small changes to the fringe or existing hairstyle.",
          },
          {
            label: "Moderate",
            amount: 12,
            description: "A different hairstyle requiring partial redrawing.",
          },
          {
            label: "Complex",
            amount: 18,
            description: "Elaborate braids, curls or intricate hairstyles.",
          },
          {
            label: "Original Hairstyle Design",
            amount: 25,
            from: true,
            description: "A new hairstyle developed from scratch.",
          },
        ],
      },
      "Detailed Accessories": {
        options: [
          {
            label: "Detailed",
            amount: 5,
            description: "Ornamental jewellery or decorative accessories.",
          },
          {
            label: "Complex",
            amount: 10,
            description: "Elaborate crowns, headpieces or decorated horns.",
          },
          {
            label: "Highly Complex",
            amount: 15,
            description:
              "Multiple intricate accessories requiring additional work.",
          },
        ],
      },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 10,
            description:
              "Multiple distinctive details, markings or accessories.",
          },
          {
            label: "Highly Detailed",
            amount: 15,
            description:
              "Elaborate hairstyles, armour or complex character features.",
          },
          {
            label: "Very Complex",
            amount: 25,
            description:
              "Extensive details requiring significant additional work.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring individual assessment.",
          },
        ],
      },
      "Decorative Frame": {
        options: [
          {
            label: "Simple Frame",
            amount: 5,
            description: "A simple geometric or decorative border.",
          },
          {
            label: "Detailed Frame",
            amount: 10,
            description: "Floral, gothic or fantasy-inspired ornaments.",
          },
          {
            label: "Highly Detailed Frame",
            amount: 15,
            description:
              "An elaborate custom frame with intricate decorations.",
          },
        ],
      },
      "Magic & Special Effects": {
        options: [
          {
            label: "Subtle Effects",
            amount: 5,
            description: "Glowing eyes, small sparks or magical particles.",
          },
          {
            label: "Moderate Effects",
            amount: 10,
            description: "Magical auras, smoke or small flames.",
          },
          {
            label: "Complex Effects",
            amount: 15,
            description: "More elaborate effects surrounding the character.",
          },
          {
            label: "Advanced Effects",
            amount: 20,
            description: "Effects requiring additional lighting and shading.",
          },
        ],
      },
      "Single Avatar": 0,
      "Matching Couple Avatars": { percent: 80 },
      "Matching Friendship Avatars": { percent: 80 },
      "Matching Trio Avatars": { percent: 160 },
      "Matching Group Avatars — 4": { percent: 240 },
      "Matching Group Avatars — 5": { percent: 320 },
      "Matching Group Avatars — 6+": { custom: true },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity and the selected art finish. A final quote will be provided before payment.",
  },
  "Full-body": {
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees may apply to elaborate character designs, complex anatomy, backgrounds, weapons, creatures and visual effects.",
      "Alternative poses, outfits, hairstyles and colour schemes are delivered as separate artwork.",
      "Personal usage rights are included. Commercial usage requires a separate licence.",
    ],
    terms: [
      "Each full-body commission includes one complete character illustration, a custom pose, facial expression, outfit and your selected art finish.",
      "Standard clothing, anatomy, fantasy features and simple accessories are included in the base price.",
      "Additional characters are priced individually according to their respective complexity. Shared background elements are charged only once.",
      "Original character and outfit designs are not included unless specifically requested and quoted.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    finishes: {
      Sketch: 35,
      "Clean Sketch": 45,
      "Line Art": 50,
      "Flat Colours": 65,
      "Cel Shading": 80,
      "Full Rendering": 110,
    },
    defaultFinish: "Cel Shading",
    addOns: {
      Transparent: 0,
      "Solid Colour": 0,
      Gradient: 0,
      "Decorative Background": 15,
      "Atmospheric Background": 20,
      "Simple Scenery": 30,
      "Detailed Background": { amount: 60, from: true },
      "Additional Character": {
        options: [
          { label: "1 additional character", percent: 90 },
          { label: "2 additional characters", percent: 180 },
          { label: "3 additional characters", percent: 270 },
        ],
      },
      "Additional Expression": {
        options: [
          { label: "Minor", amount: 12 },
          { label: "Moderate", amount: 18 },
          { label: "Complex", amount: 25 },
        ],
      },
      "Alternative Pose": {
        options: [
          { label: "Minor variation", percent: 30 },
          { label: "Moderate variation", percent: 60 },
          { label: "Completely new pose", percent: 90 },
        ],
      },
      "Alternative Outfit": {
        options: [
          { label: "Minor variation", percent: 25 },
          { label: "Alternative outfit", percent: 65 },
          { label: "Complex outfit", percent: 90 },
        ],
      },
      "Alternative Hairstyle": {
        options: [
          { label: "Simple", amount: 20 },
          { label: "Moderate", amount: 25 },
          { label: "Complex", amount: 35 },
        ],
      },
      "Complex Character Design": {
        options: [
          { label: "Detailed", amount: 20 },
          { label: "Highly detailed", amount: 35 },
          { label: "Very complex", amount: 50 },
        ],
      },
      "Complex Wings & Appendages": {
        options: [
          { label: "Moderate", amount: 20 },
          { label: "Complex", amount: 35 },
          { label: "Highly complex", amount: 50 },
        ],
      },
      "Detailed Accessories": {
        options: [
          { label: "Detailed", amount: 10 },
          { label: "Complex", amount: 20 },
          { label: "Highly complex", amount: 30 },
        ],
      },
      "Weapons & Props": {
        defaultOption: 1,
        options: [
          { label: "Simple", amount: 5 },
          { label: "Moderate", amount: 15 },
          { label: "Detailed", amount: 25 },
          { label: "Highly complex", amount: 40 },
        ],
      },
      "Pet or Familiar": {
        options: [
          { label: "Small & simple", amount: 20 },
          { label: "Medium", amount: 30 },
          { label: "Large", amount: 45 },
          { label: "Complex creature", amount: 65 },
        ],
      },
      Mount: {
        options: [
          { label: "Simple", amount: 50 },
          { label: "Detailed", amount: 75 },
          { label: "Fantasy mount", amount: 100 },
        ],
      },
      "Decorative Frame": {
        options: [
          { label: "Simple", amount: 20 },
          { label: "Detailed", amount: 30 },
          { label: "Highly detailed", amount: 45 },
        ],
      },
      "Magic & Special Effects": {
        options: [
          { label: "Subtle", amount: 10 },
          { label: "Moderate", amount: 20 },
          { label: "Complex", amount: 35 },
          { label: "Advanced", amount: 50 },
        ],
      },
      "Alternative Colour Palette": {
        options: [
          { label: "Minor variation", amount: 10 },
          { label: "Complete recolour", amount: 20 },
        ],
      },
    },
    note: estimateNote,
  },
  Chibis: {
    // Percentages are listed without their euro amount
    hidePercentAmounts: true,
    finishes: {
      Sketch: 20,
      "Clean Sketch": 25,
      "Line Art": 30,
      "Flat Colours": 35,
      "Cel Shading": 40,
      "Full Rendering": 50,
    },
    defaultFinish: "Cel Shading",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees may apply to complex designs, backgrounds, props, companions, mounts and visual effects.",
      "Alternative expressions, poses, outfits and hairstyles are delivered as separate artwork.",
      "Personal and non-commercial usage rights are included. Content creator, commercial and extended usage are available under Usage Rights.",
    ],
    terms: [
      "Each chibi commission includes one stylised full-body character with simplified proportions, a custom pose and facial expression.",
      "Standard clothing, character features and simple accessories are included in the base price.",
      "Intricate character details may be simplified to suit the chibi art style.",
      "Sticker, avatar and emote adaptations are based on the original commissioned illustration rather than entirely new artwork.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // These add-ons can only be picked with one of the colour finishes
    colourFinishes: ["Flat Colours", "Cel Shading", "Full Rendering"],
    colourOnly: ["Alternative Colour Palette"],
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      Transparent: 0,
      "Solid Colour": 0,
      Gradient: 0,
      "Decorative Background": 5,
      "Complex Decorative Background": 10,
      "Simple Themed Background": 10,
      "Detailed Themed Background": 15,
      "Simple Miniature Scenery": 15,
      "Detailed Miniature Scenery": 25,
      "Complex Miniature Scenery": 40,
      "Custom Background": { custom: true },
      "Additional Character": {
        options: [
          {
            label: "1 Additional Character",
            percent: 90,
          },
          {
            label: "2 Additional Characters",
            percent: 180,
          },
          {
            label: "3 Additional Characters",
            percent: 270,
          },
          {
            label: "4+ Additional Characters",
            custom: true,
          },
        ],
      },
      "Additional Facial Expressions": {
        options: [
          {
            label: "Minor",
            amount: 5,
            description: "Small changes to the eyes, eyebrows or mouth.",
          },
          {
            label: "Moderate",
            amount: 8,
            description: "A noticeably different expression.",
          },
          {
            label: "Complex",
            amount: 12,
            description:
              "Exaggerated cartoon expressions requiring partial redrawing.",
          },
          {
            label: "Expression Pack",
            amount: 20,
            description: "Three additional minor or moderate expressions.",
          },
        ],
      },
      "Alternative Pose": {
        options: [
          {
            label: "Minor Variation",
            percent: 25,
            description: "Small changes to hand placement or posture.",
          },
          {
            label: "Moderate Variation",
            percent: 50,
            description: "Partial redrawing of the arms, legs or body.",
          },
          {
            label: "Completely New Pose",
            percent: 90,
            description: "A substantially different full-body pose.",
          },
          {
            label: "Complex Pose Variation",
            custom: true,
            description: "Elaborate poses or perspective changes.",
          },
        ],
      },
      "Alternative Outfit": {
        options: [
          {
            label: "Minor Outfit Variation",
            percent: 20,
            description: "Changes to selected clothing pieces.",
          },
          {
            label: "Moderate Outfit Variation",
            percent: 35,
            description: "Partial changes to the character's outfit.",
          },
          {
            label: "Alternative Outfit",
            percent: 50,
            description: "A different outfit based on existing references.",
          },
          {
            label: "Complex Alternative Outfit",
            percent: 75,
            description:
              "Elaborate clothing or armour requiring significant redrawing.",
          },
          {
            label: "Original Outfit Design",
            custom: true,
            description: "A new outfit designed from scratch.",
          },
        ],
      },
      "Alternative Hairstyle": {
        options: [
          {
            label: "Simple",
            amount: 8,
            description: "Small changes to the fringe or existing hairstyle.",
          },
          {
            label: "Moderate",
            amount: 12,
            description: "A different hairstyle requiring partial redrawing.",
          },
          {
            label: "Complex",
            amount: 18,
            description: "Elaborate braids, curls or intricate hairstyles.",
          },
          {
            label: "Original Hairstyle Design",
            amount: 25,
            from: true,
            description: "A new hairstyle developed from scratch.",
          },
        ],
      },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 10,
            description:
              "Layered clothing, distinctive markings or multiple details.",
          },
          {
            label: "Highly Detailed",
            amount: 20,
            description:
              "Intricate armour, elaborate clothing or complex features.",
          },
          {
            label: "Very Complex",
            amount: 30,
            description: "Extensive details or elaborate non-human anatomy.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring individual assessment.",
          },
        ],
      },
      "Props & Accessories": {
        options: [
          {
            label: "Simple Prop",
            amount: 5,
            description: "Books, bottles, food or small objects.",
          },
          {
            label: "Detailed Prop",
            amount: 10,
            description: "Decorative objects or elaborate accessories.",
          },
          {
            label: "Complex Props",
            amount: 20,
            description: "Multiple intricate objects or accessories.",
          },
        ],
      },
      "Miniature Weapons": {
        options: [
          {
            label: "Simple Weapon",
            amount: 8,
            description: "A simplified sword, dagger or staff.",
          },
          {
            label: "Detailed Weapon",
            amount: 15,
            description: "An ornamental weapon or magical artefact.",
          },
          {
            label: "Complex Weapon",
            amount: 25,
            description: "Intricate weapons or elaborate equipment.",
          },
        ],
      },
      "Pet or Familiar": {
        options: [
          {
            label: "Small & Simple",
            amount: 10,
            description: "Small birds, rodents or simplified creatures.",
          },
          {
            label: "Medium",
            amount: 15,
            description: "Cats, foxes or similarly sized companions.",
          },
          {
            label: "Large",
            amount: 25,
            description: "Larger stylised animals or creatures.",
          },
          {
            label: "Complex Creature",
            amount: 35,
            description: "Detailed monsters, dragons or magical creatures.",
          },
          {
            label: "Highly Complex Creature",
            custom: true,
            description: "Creatures requiring extensive additional work.",
          },
        ],
      },
      "Miniature Mount": {
        options: [
          {
            label: "Simple Mount",
            amount: 20,
            description: "A simplified animal or creature.",
          },
          {
            label: "Detailed Mount",
            amount: 35,
            description: "A mount featuring additional equipment or details.",
          },
          {
            label: "Complex Fantasy Mount",
            amount: 50,
            description: "A detailed fantasy creature with elaborate features.",
          },
          {
            label: "Highly Complex Mount",
            custom: true,
            description: "Particularly elaborate creatures or compositions.",
          },
        ],
      },
      "Magic & Special Effects": {
        options: [
          {
            label: "Subtle Effects",
            amount: 5,
            description: "Small sparks, glowing eyes or magical particles.",
          },
          {
            label: "Moderate Effects",
            amount: 10,
            description: "Magical auras, smoke or small flames.",
          },
          {
            label: "Complex Effects",
            amount: 15,
            description: "Elaborate magical or cartoon effects.",
          },
          {
            label: "Advanced Effects",
            amount: 25,
            description: "Effects requiring additional lighting and shading.",
          },
        ],
      },
      "Alternative Colour Palette": {
        options: [
          {
            label: "Minor Colour Variation",
            amount: 5,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            amount: 10,
            description:
              "An alternative colour scheme for the entire character.",
          },
          {
            label: "Complex Recolour",
            amount: 15,
            description:
              "A recolour requiring shading and lighting adjustments.",
          },
        ],
      },
      "Custom Text": {
        options: [
          {
            label: "Short Text",
            amount: 3,
            description: "A name, short word or initials.",
          },
          {
            label: "Phrase",
            amount: 5,
            description: "A short sentence or humorous phrase.",
          },
          {
            label: "Decorative Lettering",
            amount: 8,
            description: "Custom stylised lettering.",
          },
          {
            label: "Custom Typography",
            amount: 12,
            from: true,
            description: "More elaborate personalised typography.",
          },
        ],
      },
      "Decorative Outline": {
        options: [
          {
            label: "Standard Outline",
            amount: 3,
            description: "A simple white or coloured sticker-style border.",
          },
          {
            label: "Double Outline",
            amount: 5,
            description: "A two-colour decorative border.",
          },
          {
            label: "Themed Outline",
            amount: 8,
            description:
              "A decorative border featuring small thematic elements.",
          },
        ],
      },
    },
    note: estimateNote,
  },
  Emotes: {
    unit: "emote",
    finishes: { "Flat Colours": 15, "Cel Shading": 20 },
    finishDescriptions: {
      "Flat Colours": "Clean linework with solid colours.",
      "Cel Shading": "Defined shadows and highlights with a stylised finish.",
    },
    defaultFinish: "Cel Shading",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees apply only to designs and elements requiring work beyond standard emote complexity.",
      "Pack discounts apply to base emote prices only. Additional customisation fees are calculated individually.",
      "Personal, non-commercial and standard content creator usage rights are included. Commercial usage is available under Usage Rights; merchandise, resale and exclusive rights are quoted separately.",
    ],
    terms: [
      "Each emote is individually designed and optimised for readability at small display sizes.",
      "Every emote within a pack may feature a different character, expression, pose or gesture.",
      "Standard character features, simple props, basic lettering and reaction effects are included.",
      "Larger orders may be delivered in batches with intermediate approvals.",
      "High-resolution and platform-ready transparent PNG files are included.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // Pack prices for each art finish; a single emote costs the finish price
    packs: [
      {
        label: "Single Emote",
        size: 1,
        prices: { "Flat Colours": 15, "Cel Shading": 20 },
      },
      {
        label: "Pack of 3",
        size: 3,
        prices: { "Flat Colours": 42, "Cel Shading": 55 },
      },
      {
        label: "Pack of 5",
        size: 5,
        prices: { "Flat Colours": 65, "Cel Shading": 85 },
      },
      {
        label: "Pack of 10",
        size: 10,
        prices: { "Flat Colours": 125, "Cel Shading": 160 },
      },
      {
        label: "Pack of 15",
        size: 15,
        prices: { "Flat Colours": 185, "Cel Shading": 235 },
      },
      {
        label: "Pack of 20",
        size: 20,
        prices: { "Flat Colours": 240, "Cel Shading": 310 },
      },
      {
        label: "Pack of 30",
        size: 30,
        prices: { "Flat Colours": 350, "Cel Shading": 450 },
      },
      // Any number of emotes, priced between the packs above
      { label: "Emote Pack", chooseQuantity: true },
    ],
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      "Colour Variation": {
        options: [
          {
            label: "Minor Colour Variation",
            amount: 3,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            amount: 5,
            description: "A different colour scheme for the entire emote.",
          },
          {
            label: "Complex Recolour",
            amount: 8,
            description: "Colour changes requiring shading adjustments.",
          },
          {
            label: "Colour Variation Pack",
            amount: 12,
            description: "Three additional standard recolours.",
          },
        ],
      },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 5,
            description:
              "Additional markings, jewellery or distinctive features.",
          },
          {
            label: "Highly Detailed",
            amount: 8,
            description: "Elaborate hairstyles, headpieces or accessories.",
          },
          {
            label: "Very Complex",
            amount: 12,
            description:
              "Extensive details requiring significant simplification.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring individual assessment.",
          },
        ],
      },
      "Props & Accessories": {
        options: [
          {
            label: "Simple Prop",
            amount: 3,
            description: "Hearts, cups, food or small objects.",
          },
          {
            label: "Detailed Prop",
            amount: 5,
            description: "Books, weapons or magical objects.",
          },
          {
            label: "Complex Props",
            amount: 8,
            description: "Multiple objects or elaborate accessories.",
          },
        ],
      },
      "Custom Text": {
        options: [
          {
            label: "Short Text",
            amount: 3,
            description: "Short words such as GG, HI or RIP.",
          },
          {
            label: "Custom Lettering",
            amount: 5,
            description: "Personalised stylised lettering.",
          },
          {
            label: "Decorative Typography",
            amount: 8,
            description: "More elaborate lettering integrated into the design.",
          },
        ],
      },
      "Magic & Special Effects": {
        options: [
          {
            label: "Subtle Effects",
            amount: 3,
            description: "Small sparks, hearts or glowing elements.",
          },
          {
            label: "Moderate Effects",
            amount: 5,
            description: "Flames, smoke or magical particles.",
          },
          {
            label: "Complex Effects",
            amount: 8,
            description: "Elaborate magical or cartoon effects.",
          },
          {
            label: "Advanced Effects",
            amount: 12,
            description:
              "Effects requiring significant additional drawing and shading.",
          },
        ],
      },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity. A final quote will be provided before payment.",
  },
  Stickers: {
    unit: "sticker",
    finishes: {
      "Line Art": 15,
      "Flat Colours": 20,
      "Cel Shading": 25,
      "Full Rendering": 35,
    },
    finishDescriptions: {
      "Line Art": "Clean linework without colours or shading.",
      "Flat Colours": "Clean linework with solid colours.",
      "Cel Shading": "Defined shadows and highlights with a stylised finish.",
      "Full Rendering": "Refined shading, lighting, textures and details.",
    },
    defaultFinish: "Cel Shading",
    // These add-ons can only be picked with one of the colour finishes
    colourFinishes: ["Flat Colours", "Cel Shading", "Full Rendering"],
    colourOnly: ["Alternative Colour Palette"],
    packsDescription:
      "Each sticker can feature a different character, outfit, expression or pose at no additional cost for standard designs.",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees may apply to complex designs, decorative outlines, typography and visual effects.",
      "Physical printing, materials and shipping are not included.",
      "Personal, non-commercial and standard content creator usage rights are included. Commercial usage is available under Usage Rights; merchandise, resale and exclusive rights are quoted separately.",
    ],
    terms: [
      "Each sticker may feature a different character, pose, outfit, expression or design.",
      "Standard character features, simple props, basic lettering and a standard sticker outline are included.",
      "Pack discounts apply to base sticker prices only. Additional customisation fees are calculated individually.",
      "All stickers are delivered digitally as high-resolution PNG files with transparent backgrounds.",
      "Print-ready files and printable sticker sheet layouts are available as optional add-ons.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // Pack prices for each art finish; a single sticker costs the finish price
    packs: [
      {
        label: "Single Sticker",
        size: 1,
        prices: {
          "Line Art": 15,
          "Flat Colours": 20,
          "Cel Shading": 25,
          "Full Rendering": 35,
        },
      },
      {
        label: "Pack of 3",
        size: 3,
        prices: {
          "Line Art": 42,
          "Flat Colours": 55,
          "Cel Shading": 70,
          "Full Rendering": 95,
        },
      },
      {
        label: "Pack of 5",
        size: 5,
        prices: {
          "Line Art": 65,
          "Flat Colours": 85,
          "Cel Shading": 110,
          "Full Rendering": 150,
        },
      },
      {
        label: "Pack of 10",
        size: 10,
        prices: {
          "Line Art": 125,
          "Flat Colours": 160,
          "Cel Shading": 200,
          "Full Rendering": 280,
        },
      },
      {
        label: "Pack of 15",
        size: 15,
        prices: {
          "Line Art": 185,
          "Flat Colours": 235,
          "Cel Shading": 295,
          "Full Rendering": 410,
        },
      },
      {
        label: "Pack of 20",
        size: 20,
        prices: {
          "Line Art": 240,
          "Flat Colours": 310,
          "Cel Shading": 385,
          "Full Rendering": 540,
        },
      },
      {
        label: "Pack of 30",
        size: 30,
        prices: {
          "Line Art": 350,
          "Flat Colours": 450,
          "Cel Shading": 560,
          "Full Rendering": 780,
        },
      },
      // Any number of stickers, priced between the packs above
      { label: "Sticker Pack", chooseQuantity: true },
    ],
    addOns: {
      "Alternative Colour Palette": {
        options: [
          {
            label: "Minor Colour Variation",
            amount: 5,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            amount: 8,
            description: "A different colour scheme for the entire sticker.",
          },
          {
            label: "Complex Recolour",
            amount: 12,
            description:
              "Colour changes requiring shading and lighting adjustments.",
          },
          {
            label: "Colour Variation Pack",
            amount: 20,
            description: "Three additional standard recolours.",
          },
        ],
      },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 5,
            description:
              "Multiple markings, accessories or decorative details.",
          },
          {
            label: "Highly Detailed",
            amount: 10,
            description:
              "Intricate outfits, armour or elaborate character features.",
          },
          {
            label: "Very Complex",
            amount: 15,
            description: "Extensive details or complex non-human anatomy.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring individual assessment.",
          },
        ],
      },
      "Props & Accessories": {
        options: [
          {
            label: "Detailed Props",
            amount: 5,
            description: "Detailed weapons, books or magical artefacts.",
          },
          {
            label: "Complex Props",
            amount: 10,
            description: "Multiple intricate objects or elaborate equipment.",
          },
          {
            label: "Highly Complex Props",
            amount: 15,
            description:
              "Particularly detailed objects requiring additional work.",
          },
        ],
      },
      "Custom Text": {
        options: [
          {
            label: "Custom Lettering",
            amount: 5,
            description: "Personalised stylised lettering.",
          },
          {
            label: "Decorative Typography",
            amount: 8,
            description: "Elaborate lettering integrated into the design.",
          },
          {
            label: "Complex Typography",
            amount: 12,
            description:
              "Intricate lettering requiring significant additional work.",
          },
        ],
      },
      "Print-Ready Sticker": { amount: 5, perUnit: true },
      "Printable Sticker Sheet": {
        options: [
          {
            label: "Small",
            amount: 10,
            description: "Layout featuring up to 5 commissioned stickers.",
          },
          {
            label: "Medium",
            amount: 15,
            description: "Layout featuring up to 10 commissioned stickers.",
          },
          {
            label: "Large",
            amount: 25,
            description: "Layout featuring up to 20 commissioned stickers.",
          },
        ],
      },
      "Custom Print Layout": { custom: true },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity.",
  },
  "Twitch badges": {
    unit: "badge",
    finishes: { "Flat Colours": 10, "Cel Shading": 12 },
    finishDescriptions: {
      "Flat Colours": "Clean, simplified design with solid colours.",
      "Cel Shading": "Defined shadows and highlights for added depth.",
    },
    defaultFinish: "Cel Shading",
    types: [
      {
        label: "Colour Variations",
        description: "One design, different colours.",
        art: colourVariationsArt,
      },
      {
        label: "Evolution Badges",
        description: "One design evolving over time.",
        art: evolutionArt,
      },
      {
        label: "Unique Badges",
        description: "A different design for each badge.",
        art: uniqueBadgesArt,
      },
    ],
    packsDescription:
      "All badge packs include custom designs based on your chosen theme and visual identity.",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees apply only to elements requiring work beyond the standard design.",
      "Pack discounts apply to base badge prices only.",
      "Personal, non-commercial and standard content creator usage rights are included. Commercial usage is available under Usage Rights; merchandise, resale and exclusive rights are quoted separately.",
    ],
    terms: [
      "All badges are individually designed to match your chosen theme and visual identity.",
      "Designs are optimised for readability at small display sizes.",
      "Standard colour variations, evolution stages or unique designs are included according to your selected badge pack.",
      "For colour variation packs, shared design complexity fees are charged only once.",
      "High-resolution originals and Twitch-ready transparent PNG files are included.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // Pack prices for each badge type and art finish
    packs: [
      badgePack("Single Badge", 1, [10, 10, 10]),
      badgePack("Pack of 3", 3, [18, 25, 28]),
      badgePack("Pack of 6", 6, [30, 45, 55]),
      badgePack("Pack of 9", 9, [40, 65, 80]),
      badgePack("Pack of 12", 12, [50, 85, 100]),
      {
        label: "Custom Pack",
        custom: true,
        description: "For larger collections.",
      },
    ],
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      "Complex Badge Design": {
        options: [
          {
            label: "Detailed",
            amount: 3,
            description: "Additional distinctive or decorative details.",
          },
          {
            label: "Highly Detailed",
            amount: 5,
            description: "Intricate shapes or more elaborate designs.",
          },
          {
            label: "Very Complex",
            amount: 8,
            description:
              "Designs requiring extensive refinement and simplification.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring individual assessment.",
          },
        ],
      },
      "Decorative Elements": {
        options: [
          {
            label: "Detailed Decorations",
            amount: 3,
            description: "Small ornaments, floral elements or magical symbols.",
          },
          {
            label: "Complex Decorations",
            amount: 5,
            description: "Multiple elaborate decorative elements.",
          },
        ],
      },
      "Magic & Special Effects": {
        options: [
          {
            label: "Moderate Effects",
            amount: 3,
            description: "Magical flames, auras or glowing elements.",
          },
          {
            label: "Complex Effects",
            amount: 5,
            description:
              "More elaborate visual effects requiring additional drawing.",
          },
        ],
      },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity. A final quote will be provided before payment.",
  },
  PNGTuber: {
    // Percentages are listed without their euro amount
    hidePercentAmounts: true,
    finishDescriptions: {
      "Flat Colours": "Clean linework with solid colours.",
      "Cel Shading": "Defined shadows and highlights with a stylised finish.",
      "Full Rendering": "Refined shading, lighting, textures and details.",
    },
    defaultFinish: "Cel Shading",
    // The base price depends on the character format and the art finish
    formats: [
      {
        label: "Chibi",
        description: "Your PNGTuber drawn in a cute chibi style.",
        prices: { "Flat Colours": 60, "Cel Shading": 75, "Full Rendering": 95 },
      },
      {
        label: "Headshot",
        description: "Your PNGTuber framed from the shoulders up.",
        prices: {
          "Flat Colours": 65,
          "Cel Shading": 80,
          "Full Rendering": 100,
        },
      },
      {
        label: "Half-body",
        description: "Your PNGTuber framed from the waist up.",
        prices: {
          "Flat Colours": 90,
          "Cel Shading": 115,
          "Full Rendering": 145,
        },
      },
      {
        label: "Full-body",
        description: "Your PNGTuber shown from head to toe.",
        prices: {
          "Flat Colours": 130,
          "Cel Shading": 160,
          "Full Rendering": 200,
        },
      },
    ],
    // Conditions listed under the extras
    keyTerms: [
      "Additional expressions and alternative character versions are delivered as separate PNG files.",
      "Animation, rigging, physics, software configuration and streaming setup are not included.",
      "Personal, non-commercial and standard content creator usage rights are included. Commercial usage is available under Usage Rights; merchandise, resale and exclusive rights are quoted separately.",
    ],
    terms: [
      "Each PNGTuber commission includes one custom character with four standard reactive states: idle, speaking, blinking and speaking while blinking.",
      "Your initial character appearance, outfit, hairstyle, pose and facial expression are included.",
      "Combinations of multiple expressions, outfits, hairstyles and other variations are not automatically included.",
      "Optional accessories, effects and companion assets are delivered as separate transparent PNG files.",
      "Software compatibility must be confirmed before ordering additional reactive states or modular assets.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // Add-ons that can only be picked once one of the listed add-ons is ticked
    requires: {
      "Companion Reactive States": ["Pet or Familiar", "Mascot"],
    },
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      "Additional Expression Set": {
        options: [
          {
            label: "Simple Expression Set",
            amount: 15,
            description: "Minor facial changes, such as a smile or a frown.",
          },
          {
            label: "Standard Expression Set",
            amount: 20,
            description: "A different emotion with all four reactive states.",
          },
          {
            label: "Complex Expression Set",
            amount: 30,
            description:
              "An exaggerated expression requiring significant redrawing.",
          },
          {
            label: "Advanced Expression Set",
            amount: 40,
            description:
              "Complex facial changes with additional visual effects.",
          },
        ],
      },
      "Expression Pack": {
        options: [
          {
            label: "3 Standard Expression Sets",
            amount: 55,
            description:
              "Three different emotions, each with four reactive states.",
          },
          {
            label: "5 Standard Expression Sets",
            amount: 85,
            description:
              "Five different emotions, each with four reactive states.",
          },
          {
            label: "10 Standard Expression Sets",
            amount: 160,
            description:
              "Ten different emotions, each with four reactive states.",
          },
        ],
      },
      "Additional Mouth & Eye States": {
        options: [
          {
            label: "Additional Mouth Variation",
            amount: 8,
            description: "One additional mouth shape.",
          },
          {
            label: "Additional Eye Variation",
            amount: 8,
            description: "One additional eye state.",
          },
          {
            label: "Mouth & Eye State Set",
            amount: 15,
            description: "Additional coordinated eye and mouth variations.",
          },
          {
            label: "Complex Facial States",
            custom: true,
            description: "Advanced combinations requiring additional artwork.",
          },
        ],
      },
      "Special Reaction": {
        options: [
          {
            label: "Simple Reaction",
            amount: 10,
            description: "A single reaction image with minor changes.",
          },
          {
            label: "Detailed Reaction",
            amount: 20,
            description: "An expressive reaction requiring partial redrawing.",
          },
          {
            label: "Complex Reaction",
            amount: 30,
            description: "An elaborate reaction with major visual changes.",
          },
        ],
      },
      "Alternative Pose": {
        options: [
          {
            label: "Minor Pose Variation",
            percent: 25,
            description: "Small changes to posture or gestures.",
          },
          {
            label: "Moderate Pose Variation",
            percent: 50,
            description: "Partial redrawing of the character's body.",
          },
          {
            label: "Completely New Pose",
            percent: 90,
            description:
              "A substantially different pose with matching reactive states.",
          },
          {
            label: "Complex Pose Variation",
            custom: true,
            description: "Elaborate poses or perspective changes.",
          },
        ],
      },
      "Alternative Outfit": {
        options: [
          {
            label: "Minor Outfit Variation",
            percent: 20,
            description: "Changes to selected clothing pieces.",
          },
          {
            label: "Moderate Outfit Variation",
            percent: 40,
            description: "Partial changes to the character's outfit.",
          },
          {
            label: "Complete Alternative Outfit",
            percent: 60,
            description: "A different outfit based on existing references.",
          },
          {
            label: "Complex Alternative Outfit",
            percent: 80,
            description: "Elaborate clothing or armour.",
          },
          {
            label: "Original Outfit Design",
            custom: true,
            description: "A new outfit designed from scratch.",
          },
        ],
      },
      "Alternative Hairstyle": {
        options: [
          {
            label: "Minor Hairstyle Variation",
            percent: 15,
            description: "Small changes to existing hair.",
          },
          {
            label: "Moderate Hairstyle Variation",
            percent: 25,
            description: "A substantially different hairstyle.",
          },
          {
            label: "Complex Hairstyle Variation",
            percent: 40,
            description: "Elaborate braids, curls or intricate hairstyles.",
          },
          {
            label: "Original Hairstyle Design",
            custom: true,
            description: "A new hairstyle developed from scratch.",
          },
        ],
      },
      "Alternative Colour Palette": {
        options: [
          {
            label: "Minor Colour Variation",
            percent: 10,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            percent: 15,
            description: "An alternative overall colour scheme.",
          },
          {
            label: "Complex Recolour",
            percent: 25,
            description:
              "Colour changes requiring lighting and shading adjustments.",
          },
        ],
      },
      // The amount depends on the chosen character format
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            formatAmounts: {
              Chibi: 10,
              Headshot: 15,
              "Half-body": 20,
              "Full-body": 25,
            },
          },
          {
            label: "Highly Detailed",
            formatAmounts: {
              Chibi: 20,
              Headshot: 25,
              "Half-body": 35,
              "Full-body": 45,
            },
          },
          {
            label: "Very Complex",
            formatAmounts: {
              Chibi: 30,
              Headshot: 40,
              "Half-body": 50,
              "Full-body": 65,
            },
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring individual assessment.",
          },
        ],
      },
      "Accessories & Props": {
        options: [
          {
            label: "Simple Accessory",
            amount: 8,
            description: "Glasses, hats or small decorative accessories.",
          },
          {
            label: "Detailed Accessory",
            amount: 15,
            description: "Elaborate jewellery or headpieces.",
          },
          {
            label: "Simple Prop",
            amount: 10,
            description: "Cups, books or small objects.",
          },
          {
            label: "Detailed Prop",
            amount: 20,
            description: "Elaborate objects or magical artefacts.",
          },
          {
            label: "Simple Weapon",
            amount: 15,
            description: "A simplified weapon or magical staff.",
          },
          {
            label: "Detailed Weapon",
            amount: 25,
            description: "An ornamental weapon or intricate equipment.",
          },
          {
            label: "Complex Asset",
            custom: true,
            description:
              "Assets requiring extensive drawing or multiple layers.",
          },
        ],
      },
      "Optional Clothing Assets": {
        options: [
          {
            label: "Simple Clothing Asset",
            amount: 15,
            description: "A scarf, cape or similar removable garment.",
          },
          {
            label: "Detailed Clothing Asset",
            amount: 25,
            description: "A jacket, cloak or more elaborate garment.",
          },
          {
            label: "Complex Clothing Asset",
            amount: 40,
            from: true,
            description: "Clothing requiring significant adjustments.",
          },
          {
            label: "Multiple Layered Assets",
            custom: true,
            description: "Complex modular clothing systems.",
          },
        ],
      },
      "Pet or Familiar": {
        options: [
          {
            label: "Small & Simple",
            amount: 20,
            description: "A small bird, spirit or simplified creature.",
          },
          {
            label: "Detailed Familiar",
            amount: 30,
            description: "A more developed animal or magical companion.",
          },
          {
            label: "Complex Creature",
            amount: 45,
            description: "An elaborate fantasy creature or monster.",
          },
          {
            label: "Highly Complex Creature",
            custom: true,
            description: "Creatures requiring extensive artwork.",
          },
        ],
      },
      Mascot: {
        options: [
          { label: "Simple Mascot", amount: 25 },
          { label: "Detailed Mascot", amount: 40 },
          { label: "Complex Mascot", amount: 60 },
        ],
      },
      "Companion Reactive States": {
        options: [
          { label: "Additional Static Expression", amount: 8 },
          { label: "Idle & Speaking Set", amount: 15 },
          { label: "Full Four-State Set", amount: 25 },
          { label: "Complex Reactive Set", custom: true },
        ],
      },
      "Magic & Special Effects": {
        options: [
          {
            label: "Subtle Effects",
            amount: 5,
            description: "Glowing eyes or small magical particles.",
          },
          {
            label: "Moderate Effects",
            amount: 10,
            description: "Magical auras, smoke or small flames.",
          },
          {
            label: "Complex Effects",
            amount: 20,
            description: "Elaborate magical or decorative effects.",
          },
          {
            label: "Advanced Effects",
            amount: 35,
            description: "Effects requiring significant lighting adjustments.",
          },
        ],
      },
      "Separate Effect Assets": {
        options: [
          { label: "Simple Effect Asset", amount: 8 },
          { label: "Detailed Effect Asset", amount: 15 },
          { label: "Complex Effect Asset", amount: 25 },
          { label: "Multiple Reactive Effects", custom: true },
        ],
      },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity. Percentages are calculated from the price of your chosen character format and art finish. A final quote will be provided before payment.",
  },
  "Outfit design": {
    // Percentages are listed without their euro amount
    hidePercentAmounts: true,
    finishes: {
      Sketch: 45,
      "Clean Sketch": 55,
      "Line Art": 65,
      "Flat Colours": 80,
      "Cel Shading": 95,
      "Full Rendering": 120,
    },
    finishDescriptions: {
      Sketch: "An initial outfit concept with loose linework.",
      "Clean Sketch": "A refined outfit concept with clearer details.",
      "Line Art": "Clean and polished outfit design without colours.",
      "Flat Colours": "A complete outfit design with solid colours.",
      "Cel Shading": "Defined shadows and highlights with a stylised finish.",
      "Full Rendering": "Refined lighting, materials, textures and details.",
    },
    // Flat colours show colours, materials and clothing pieces most clearly
    defaultFinish: "Flat Colours",
    // These add-ons can only be picked with one of the colour finishes
    colourFinishes: ["Flat Colours", "Cel Shading", "Full Rendering"],
    colourOnly: ["Alternative Colour Palette"],
    presetsTitle: "Outfit Design Packages",
    presetsDescription:
      "Optional ready-made combinations. Pick one to fill in the options below, then adjust anything you like. Prices are the same as choosing each option yourself.",
    presets: [
      {
        label: "Essential Outfit Design",
        detail:
          "Flat Colours · Front View · Original Outfit Concept · Colour Palette",
        finish: "Flat Colours",
        extras: [],
      },
      {
        label: "Standard Outfit Design",
        detail: "Flat Colours · Front & Back Views · Colour Palette",
        finish: "Flat Colours",
        extras: ["Back View"],
      },
      {
        label: "Complete Outfit Design",
        detail: "Flat Colours · Four Outfit Views · Colour Palette",
        finish: "Flat Colours",
        extras: ["Complete Turnaround"],
      },
      {
        label: "Premium Outfit Design",
        detail:
          "Flat Colours · Complete Turnaround · Highly Detailed Outfit · Clothing Layer Breakdown · Material Close-up · Reference Sheet Layout",
        finish: "Flat Colours",
        extras: [
          "Complete Turnaround",
          "Outfit Complexity",
          "Clothing Layer Breakdown",
          "Material & Fabric Details",
          "Presentation Layout",
        ],
        variants: {
          "Outfit Complexity": 1,
          "Presentation Layout": 1,
        },
      },
    ],
    // Conditions listed under the extras
    keyTerms: [
      "Additional views, alternative concepts, clothing variations and detailed design studies are available as optional add-ons.",
      "This service provides artistic design references only. Physical garments, sewing patterns and technical manufacturing specifications are not included.",
      "Personal and non-commercial usage rights are included. Content creator, commercial and extended usage are available under Usage Rights.",
    ],
    terms: [
      "Each outfit design commission includes one original outfit concept for an existing character, presented in a full-body front view.",
      "Standard clothing details, accessories and design elements are included in the base price.",
      "A colour palette is included with coloured finishes.",
      "Alternative designs are presented in a front view unless otherwise specified.",
      "Original accessory, weapon and equipment designs may require additional design fees.",
      "Combinations of multiple alternative versions are not automatically included.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      "Back View": 30,
      "Side View": 25,
      "Three-Quarter View": 30,
      "Complete Turnaround": 75,
      "Additional Outfit Concept": {
        options: [
          {
            label: "Minor Design Variation",
            percent: 25,
            description:
              "Changes to selected clothing pieces or decorative details.",
          },
          {
            label: "Moderate Design Variation",
            percent: 50,
            description:
              "Significant changes while retaining the original concept.",
          },
          {
            label: "New Outfit Concept",
            percent: 85,
            description:
              "A completely different outfit for the same character.",
          },
          {
            label: "Multiple Complex Concepts",
            custom: true,
            description: "Several original or particularly elaborate designs.",
          },
        ],
      },
      "Alternative Colour Palette": {
        options: [
          {
            label: "Minor Colour Variation",
            amount: 10,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            amount: 15,
            description: "An alternative colour scheme for the entire outfit.",
          },
          {
            label: "Complex Recolour",
            amount: 25,
            description:
              "Colour changes requiring material and shading adjustments.",
          },
          {
            label: "Colour Palette Pack",
            amount: 35,
            description: "Three additional standard colour schemes.",
          },
        ],
      },
      "Seasonal Outfit Variation": {
        options: [
          {
            label: "Minor Seasonal Adaptation",
            amount: 15,
            description:
              "Small adjustments to fabrics, sleeves or accessories.",
          },
          {
            label: "Moderate Seasonal Adaptation",
            amount: 25,
            description:
              "Additional layers or changes to several clothing pieces.",
          },
          {
            label: "Complete Seasonal Adaptation",
            amount: 40,
            description: "Significant changes adapted to a different climate.",
          },
          {
            label: "Complex Seasonal Design",
            custom: true,
            description: "A substantially redesigned seasonal outfit.",
          },
        ],
      },
      "Alternative Clothing Pieces": {
        options: [
          {
            label: "Simple Clothing Piece",
            amount: 10,
            description: "An alternative belt, scarf, gloves or similar item.",
          },
          {
            label: "Standard Clothing Piece",
            amount: 15,
            description:
              "Alternative trousers, sleeves, boots or other garments.",
          },
          {
            label: "Complex Clothing Piece",
            amount: 25,
            description:
              "An alternative jacket, cloak, corset or elaborate garment.",
          },
          {
            label: "Multiple Clothing Pieces",
            custom: true,
            description: "Several coordinated alternative garments.",
          },
        ],
      },
      "Outfit Complexity": {
        options: [
          {
            label: "Detailed",
            amount: 15,
            description:
              "Layered clothing, multiple materials or decorative details.",
          },
          {
            label: "Highly Detailed",
            amount: 30,
            description:
              "Elaborate garments, complex armour or intricate construction.",
          },
          {
            label: "Very Complex",
            amount: 50,
            description:
              "Extensive ornamentation, multiple layers or elaborate armour.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description:
              "Designs requiring extensive research and development.",
          },
        ],
      },
      "Jewellery Design": {
        options: [
          {
            label: "Simple Jewellery",
            amount: 10,
            description: "One necklace, ring or pair of earrings.",
          },
          {
            label: "Detailed Jewellery",
            amount: 20,
            description: "An elaborate coordinated jewellery piece.",
          },
          {
            label: "Complex Jewellery Set",
            amount: 30,
            description: "Several coordinated intricate pieces.",
          },
        ],
      },
      "Headpiece Design": {
        options: [
          {
            label: "Simple Headpiece",
            amount: 15,
            description: "A hat, circlet or hair ornament.",
          },
          {
            label: "Detailed Headpiece",
            amount: 25,
            description: "A decorated crown or elaborate headpiece.",
          },
          {
            label: "Complex Headpiece",
            amount: 40,
            description: "Intricate ceremonial or fantasy headwear.",
          },
        ],
      },
      "Footwear Design": {
        options: [
          {
            label: "Simple Footwear",
            amount: 15,
            description: "Simple shoes or boots.",
          },
          {
            label: "Detailed Footwear",
            amount: 25,
            description: "Detailed boots or ornamental shoes.",
          },
          {
            label: "Complex Footwear",
            amount: 35,
            description: "Elaborate fantasy or armoured footwear.",
          },
        ],
      },
      "Weapon Design": {
        options: [
          {
            label: "Simple Weapon",
            amount: 25,
            description: "A simplified weapon or staff.",
          },
          {
            label: "Detailed Weapon",
            amount: 40,
            description: "An ornamental weapon or magical artefact.",
          },
          {
            label: "Complex Weapon",
            amount: 60,
            description: "Elaborate fantasy equipment.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring extensive development.",
          },
        ],
      },
      "Bag & Equipment Design": {
        options: [
          {
            label: "Simple Equipment",
            amount: 15,
            description: "A small bag, pouch or belt accessory.",
          },
          {
            label: "Detailed Equipment",
            amount: 25,
            description: "An ornamental bag or equipment piece.",
          },
          {
            label: "Complex Equipment",
            amount: 40,
            description: "Coordinated or elaborate gear.",
          },
        ],
      },
      "Hairstyle Design": {
        options: [
          {
            label: "Simple Hairstyle",
            amount: 20,
            description: "A simple original hairstyle.",
          },
          {
            label: "Detailed Hairstyle",
            amount: 30,
            description: "Braids or more elaborate styling.",
          },
          {
            label: "Complex Hairstyle",
            amount: 45,
            description: "Intricate styling or extensive ornamentation.",
          },
        ],
      },
      "Clothing Layer Breakdown": {
        options: [
          {
            label: "Simple Breakdown",
            amount: 25,
            description: "Up to three clothing layers.",
          },
          {
            label: "Detailed Breakdown",
            amount: 40,
            description: "Four to five clothing layers.",
          },
          {
            label: "Complex Breakdown",
            custom: true,
            description: "More than five layers or elaborate construction.",
          },
        ],
      },
      "Material & Fabric Details": {
        options: [
          {
            label: "Simple Detail",
            amount: 15,
            description: "One material close-up.",
          },
          {
            label: "Detailed Set",
            amount: 25,
            description: "Up to three material close-ups.",
          },
          {
            label: "Complex Set",
            custom: true,
            description: "Additional or elaborate material samples.",
          },
        ],
      },
      "Pattern & Embroidery Design": {
        options: [
          {
            label: "Simple Motif",
            amount: 15,
            description: "One simple pattern or symbol.",
          },
          {
            label: "Detailed Motif",
            amount: 25,
            description: "Ornamental patterns or embroidery.",
          },
          {
            label: "Complex Motif",
            amount: 40,
            description: "Elaborate coordinated decorative designs.",
          },
        ],
      },
      "Armour Detail Close-ups": {
        options: [
          {
            label: "Single Close-up",
            amount: 15,
            description: "One armour component.",
          },
          {
            label: "Detail Set",
            amount: 25,
            description: "Up to three armour components.",
          },
          {
            label: "Complex Detail Set",
            custom: true,
            description: "Multiple or particularly elaborate components.",
          },
        ],
      },
      "Accessory Close-ups": {
        options: [
          {
            label: "Single Close-up",
            amount: 10,
            description: "One accessory.",
          },
          {
            label: "Detail Set",
            amount: 20,
            description: "Up to three accessories.",
          },
          {
            label: "Complex Detail Set",
            custom: true,
            description: "Additional or elaborate accessories.",
          },
        ],
      },
      "Presentation Layout": {
        options: [
          {
            label: "Custom Sheet Layout",
            amount: 15,
            description: "Personalised arrangement and decorative styling.",
          },
          {
            label: "Outfit Reference Sheet",
            amount: 20,
            description:
              "An organised reference layout featuring the commissioned views and details.",
          },
        ],
      },
      "Design Annotations": {
        options: [
          {
            label: "Additional Labels",
            amount: 5,
            description: "Additional descriptive labels.",
          },
          {
            label: "Detailed Annotations",
            amount: 15,
            description: "More extensive notes on materials and construction.",
          },
        ],
      },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity and the selected art finish. Percentages are calculated from the price of your chosen art finish. A final quote will be provided before payment.",
  },
  "Reference sheet": {
    // Percentages are listed without their euro amount
    hidePercentAmounts: true,
    finishes: {
      Sketch: 80,
      "Clean Sketch": 90,
      "Line Art": 100,
      "Flat Colours": 110,
      "Cel Shading": 130,
    },
    finishDescriptions: {
      Sketch: "Loose character reference with simplified details.",
      "Clean Sketch": "Refined sketch with clearly defined character features.",
      "Line Art": "Clean linework showcasing the character's design.",
      "Flat Colours": "Accurate character colours without additional shading.",
      "Cel Shading": "Defined shadows and highlights with a stylised finish.",
    },
    // A reference sheet needs to be precise and legible, which flat colours suit
    defaultFinish: "Flat Colours",
    // These add-ons can only be picked with one of the colour finishes
    colourFinishes: ["Flat Colours", "Cel Shading"],
    colourOnly: ["Alternative Colour Palette"],
    presetsTitle: "Reference Sheet Packages",
    presetsDescription:
      "Optional ready-made combinations. Pick one to fill in the options below, then adjust anything you like. Prices are the same as choosing each option yourself.",
    presets: [
      {
        label: "Essential Reference Sheet",
        detail: "Flat Colours · Front View · Colour Palette · Standard Layout",
        finish: "Flat Colours",
        extras: [],
      },
      {
        label: "Standard Reference Sheet",
        detail:
          "Flat Colours · Front & Back Views · 3 Facial Expressions · Colour Palette",
        finish: "Flat Colours",
        extras: ["Back View", "Facial Expression Studies"],
        variants: { "Facial Expression Studies": 3 },
      },
      {
        label: "Complete Reference Sheet",
        detail:
          "Flat Colours · Complete Turnaround · 3 Facial Expressions · 3 Anatomical Details",
        finish: "Flat Colours",
        extras: [
          "Complete Turnaround",
          "Facial Expression Studies",
          "Anatomical Detail Close-ups",
        ],
        variants: {
          "Facial Expression Studies": 3,
          "Anatomical Detail Close-ups": 1,
        },
      },
      {
        label: "Premium Reference Sheet",
        detail:
          "Cel Shading · Complete Turnaround · Highly Detailed Character · 5 Expressions · 3 Anatomical Details · Detailed Weapon · Themed Layout · Simple Clothing Breakdown",
        finish: "Cel Shading",
        extras: [
          "Complete Turnaround",
          "Complex Character Design",
          "Facial Expression Studies",
          "Anatomical Detail Close-ups",
          "Weapon & Equipment Reference",
          "Custom Sheet Layout",
          "Clothing Layer Breakdown",
        ],
        variants: {
          "Complex Character Design": 1,
          "Facial Expression Studies": 4,
          "Anatomical Detail Close-ups": 1,
          "Weapon & Equipment Reference": 1,
        },
      },
    ],
    // Conditions listed under the extras
    keyTerms: [
      "Additional views, facial expressions, alternative forms, outfits and anatomical studies are available as optional add-ons.",
      "Original character or outfit design is not included in the base price and may require additional design fees.",
      "Personal and non-commercial usage rights are included. Content creator, commercial and extended usage are available under Usage Rights.",
    ],
    terms: [
      "Each reference sheet includes one full-body front view of an existing character, presented in a clean and organised reference layout.",
      "Standard character features, clothing, accessories and basic identification labels are included.",
      "A colour palette is included with coloured finishes.",
      "Alternative character versions include one reference view unless otherwise specified.",
      "Combinations of multiple alternative versions are not automatically included.",
      "Reference annotations concern visual character details. Original lore and character biography writing are not included.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      "Back View": 35,
      "Side View": 30,
      "Three-Quarter View": 35,
      "Complete Turnaround": 90,
      "Additional Custom View": { custom: true },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 20,
            description:
              "Layered clothing, distinctive markings or multiple accessories.",
          },
          {
            label: "Highly Detailed",
            amount: 40,
            description:
              "Elaborate armour, intricate clothing or complex anatomy.",
          },
          {
            label: "Very Complex",
            amount: 65,
            description:
              "Extensive details or particularly elaborate non-human features.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring extensive additional work.",
          },
        ],
      },
      "Original Character Design": {
        options: [
          {
            label: "Design Refinement",
            amount: 25,
            description: "Refinement of an existing character concept.",
          },
          {
            label: "Partial Character Design",
            amount: 50,
            description:
              "Creation of missing physical or visual characteristics.",
          },
          {
            label: "Original Character Design",
            amount: 90,
            from: true,
            description:
              "Development of a new character from written descriptions and references.",
          },
          {
            label: "Complex Original Design",
            custom: true,
            description:
              "Extensive visual development and concept exploration.",
          },
        ],
      },
      "Facial Expression Studies": {
        options: [
          {
            label: "Simple Expression",
            amount: 10,
            description: "One additional simplified facial expression.",
          },
          {
            label: "Detailed Expression",
            amount: 15,
            description: "One refined facial expression study.",
          },
          {
            label: "Complex Expression",
            amount: 20,
            description: "One exaggerated or anatomically complex expression.",
          },
          {
            label: "Pack of 3",
            amount: 40,
            description: "Three standard detailed facial expressions.",
          },
          {
            label: "Pack of 5",
            amount: 65,
            description: "Five standard detailed facial expressions.",
          },
          {
            label: "Pack of 8",
            amount: 100,
            description: "Eight standard detailed facial expressions.",
          },
        ],
      },
      "Head Views": {
        options: [
          {
            label: "Front Head View",
            amount: 15,
            description: "A detailed front-facing head study.",
          },
          {
            label: "Profile Head View",
            amount: 15,
            description: "A side view of the character's facial structure.",
          },
          {
            label: "Three-Quarter Head View",
            amount: 15,
            description: "An angled head study.",
          },
          {
            label: "Head Turnaround",
            amount: 40,
            description: "Front, profile and three-quarter head views.",
          },
        ],
      },
      "Detailed Character Portrait": {
        options: [
          { label: "Flat Colours Portrait", amount: 25 },
          { label: "Cel Shading Portrait", amount: 35 },
          { label: "Full Rendering Portrait", amount: 50 },
        ],
      },
      "Alternative Outfit": {
        options: [
          {
            label: "Minor Outfit Variation",
            percent: 25,
            description: "Small changes to clothing pieces.",
          },
          {
            label: "Moderate Outfit Variation",
            percent: 50,
            description: "Partial redrawing of the outfit.",
          },
          {
            label: "Complete Alternative Outfit",
            percent: 75,
            description: "A completely different existing outfit.",
          },
          {
            label: "Original Outfit Design",
            custom: true,
            description: "A new outfit designed from scratch.",
          },
        ],
      },
      "Alternative Hairstyle": {
        options: [
          {
            label: "Simple Variation",
            amount: 10,
            description: "Small changes to the fringe or existing hairstyle.",
          },
          {
            label: "Moderate Variation",
            amount: 20,
            description: "A different existing hairstyle.",
          },
          {
            label: "Complex Variation",
            amount: 30,
            description: "Intricate braids, curls or elaborate styling.",
          },
          {
            label: "Original Hairstyle Design",
            custom: true,
            description: "A new hairstyle developed from scratch.",
          },
        ],
      },
      "Alternative Colour Palette": {
        options: [
          {
            label: "Minor Colour Variation",
            amount: 10,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            amount: 15,
            description: "An alternative overall colour scheme.",
          },
          {
            label: "Complex Recolour",
            amount: 25,
            description:
              "Colour changes requiring shading and lighting adjustments.",
          },
          {
            label: "Colour Palette Pack",
            amount: 35,
            description: "Three additional standard recolours.",
          },
        ],
      },
      "Alternative Character Form": {
        options: [
          {
            label: "Minor Transformation",
            percent: 40,
            description: "Limited changes to physical features.",
          },
          {
            label: "Partial Transformation",
            percent: 70,
            description: "Significant anatomical changes.",
          },
          {
            label: "Complete Transformation",
            percent: 100,
            description: "A substantially different existing character form.",
          },
          {
            label: "Original or Complex Form",
            custom: true,
            description:
              "Original transformation design or extensive anatomical changes.",
          },
        ],
      },
      "Body Reference": {
        options: [
          {
            label: "Front Body Reference",
            amount: 30,
            description: "One anatomical front view in neutral base clothing.",
          },
          {
            label: "Front & Back Body Reference",
            amount: 55,
            description: "Two views showcasing body proportions and markings.",
          },
          {
            label: "Complex Anatomy Study",
            custom: true,
            description: "Specialised anatomy studies or multiple views.",
          },
        ],
      },
      "Anatomical Detail Close-ups": {
        options: [
          {
            label: "Single Detail",
            amount: 10,
            description: "One simple anatomical detail.",
          },
          {
            label: "Detail Set",
            amount: 25,
            description: "Up to three standard anatomical details.",
          },
          {
            label: "Complex Detail Set",
            amount: 40,
            description: "Up to three intricate anatomical details.",
          },
          {
            label: "Additional or Exceptional Details",
            custom: true,
            description: "Larger sets or particularly elaborate features.",
          },
        ],
      },
      "Markings & Tattoos": {
        options: [
          {
            label: "Simple Marking",
            amount: 10,
            description: "One small marking or scar.",
          },
          {
            label: "Detailed Marking Set",
            amount: 20,
            description: "Several markings or a larger tattoo.",
          },
          {
            label: "Complex Marking Map",
            amount: 35,
            description: "Extensive or intricate body markings.",
          },
        ],
      },
      "Clothing Layer Breakdown": {
        options: [
          {
            label: "Simple Breakdown",
            amount: 25,
            description: "Up to three clothing layers.",
          },
          {
            label: "Detailed Breakdown",
            amount: 40,
            description: "Four to five clothing layers.",
          },
          {
            label: "Complex Breakdown",
            custom: true,
            description: "More than five layers or elaborate construction.",
          },
        ],
      },
      "Accessory Close-ups": {
        options: [
          {
            label: "Single Close-up",
            amount: 10,
            description: "One accessory.",
          },
          {
            label: "Detail Set",
            amount: 25,
            description: "Up to three standard accessories.",
          },
          {
            label: "Complex Detail Set",
            amount: 40,
            description: "Up to three elaborate accessories.",
          },
        ],
      },
      "Weapon & Equipment Reference": {
        options: [
          {
            label: "Simple Reference",
            amount: 15,
            description: "One simple weapon or equipment item.",
          },
          {
            label: "Detailed Reference",
            amount: 25,
            description: "An elaborate weapon or equipment item.",
          },
          {
            label: "Multi-angle Reference",
            amount: 45,
            description: "Two views of the same item.",
          },
          {
            label: "Complex or Original Design",
            custom: true,
            description: "Extensive reference work or original design.",
          },
        ],
      },
      "Pet or Familiar Reference": {
        options: [
          {
            label: "Small & Simple",
            amount: 20,
            description: "A small bird, spirit or simplified creature.",
          },
          {
            label: "Detailed Companion",
            amount: 35,
            description: "A more developed animal or familiar.",
          },
          {
            label: "Complex Creature",
            amount: 55,
            description: "An elaborate fantasy creature.",
          },
          {
            label: "Multiple Views or New Design",
            custom: true,
            description: "Additional views or original creature design.",
          },
        ],
      },
      "Custom Sheet Layout": {
        options: [
          {
            label: "Themed Layout",
            amount: 15,
            description: "Personalised decorative styling.",
          },
          {
            label: "Elaborate Layout",
            amount: 25,
            description:
              "An elaborate ornamental presentation matching the character's aesthetic.",
          },
        ],
      },
      "Reference Annotations": {
        options: [
          {
            label: "Additional Labels",
            amount: 5,
            description: "Additional descriptive labels.",
          },
          {
            label: "Detailed Annotations",
            amount: 15,
            description:
              "Extended notes on character features, clothing and details.",
          },
        ],
      },
      "Additional Reference Page": {
        options: [
          {
            label: "Additional Page",
            amount: 20,
            from: true,
            description: "A further reference page.",
          },
          {
            label: "Complex Multi-page Layout",
            custom: true,
            description: "A layout spanning several pages.",
          },
        ],
      },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity and the selected art finish. Percentages are calculated from the price of your chosen art finish. A final quote will be provided before payment.",
  },
  "Full illustration": {
    // Percentages are listed without their euro amount
    hidePercentAmounts: true,
    finishes: { "Cel Shading": 100, "Full Rendering": 150 },
    finishDescriptions: {
      "Cel Shading":
        "A complete illustration with defined shadows, stylised lighting and a cohesive environment.",
      "Full Rendering":
        "A fully rendered illustration with refined lighting, textures, atmosphere and details.",
    },
    defaultFinish: "Cel Shading",
    // Conditions listed under the extras
    keyTerms: [
      "Additional fees may apply to complex environments, advanced perspectives, elaborate character designs, creatures, interactions and special effects.",
      "Alternative colour schemes, lighting arrangements and atmospheric variations are delivered as separate artwork.",
      "Personal and non-commercial usage rights are included. Content creator, commercial and extended usage are available under Usage Rights.",
    ],
    terms: [
      "Each full illustration includes one main character, a custom composition, a simple illustrated environment and cohesive lighting.",
      "Standard character details, poses, expressions and ordinary accessories are included in the base price.",
      "Additional characters are priced individually according to their framing, complexity and selected add-ons.",
      "Shared environmental elements are charged only once.",
      "Substantial changes to the composition or combinations of multiple variations may require a separate quote.",
      "All prices are estimates and are subject to final confirmation before payment.",
    ],
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      "Simple Scene": 0,
      "Moderately Detailed Scene": 25,
      "Detailed Scene": 50,
      "Highly Detailed Scene": 85,
      "Very Complex Scene": 130,
      "Exceptional Scene": { custom: true },
      "Complex Perspective": {
        options: [
          {
            label: "Dynamic Perspective",
            amount: 15,
            description:
              "An unusual viewpoint or moderately exaggerated perspective.",
          },
          {
            label: "Complex Perspective",
            amount: 30,
            description:
              "Significant foreshortening or challenging spatial arrangements.",
          },
          {
            label: "Advanced Perspective",
            amount: 50,
            description:
              "Extreme viewing angles or complex multi-level perspectives.",
          },
          {
            label: "Exceptional Perspective",
            custom: true,
            description: "Particularly demanding spatial compositions.",
          },
        ],
      },
      "Dynamic Action & Interaction": {
        options: [
          {
            label: "Dynamic Action",
            amount: 15,
            description:
              "Expressive movement or moderately challenging action poses.",
          },
          {
            label: "Complex Interaction",
            amount: 30,
            description:
              "Elaborate physical interactions or coordinated movement.",
          },
          {
            label: "Advanced Action Scene",
            amount: 50,
            description:
              "Intricate combat, choreography or dynamic group interactions.",
          },
          {
            label: "Exceptional Action Scene",
            custom: true,
            description:
              "Large-scale action sequences requiring extensive planning.",
          },
        ],
      },
      // Each additional character costs 90% of the Character Art price for its
      // framing in the chosen finish
      "Additional Headshot Characters": {
        options: additionalCharacterOptions("Headshot", {
          "Cel Shading": 35,
          "Full Rendering": 50,
        }),
      },
      "Additional Half-body Characters": {
        options: additionalCharacterOptions("Half-body", {
          "Cel Shading": 55,
          "Full Rendering": 75,
        }),
      },
      "Additional Full-body Characters": {
        options: additionalCharacterOptions("Full-body", {
          "Cel Shading": 80,
          "Full Rendering": 110,
        }),
      },
      "Background Characters & Crowds": {
        options: [
          {
            label: "Small Group",
            amount: 20,
            description: "Up to three simplified background figures.",
          },
          {
            label: "Medium Group",
            amount: 40,
            description: "Four to six simplified background figures.",
          },
          {
            label: "Large Crowd",
            amount: 70,
            description: "A crowd of simplified secondary figures.",
          },
          {
            label: "Detailed Crowd",
            custom: true,
            description: "Numerous individually recognisable characters.",
          },
        ],
      },
      "Complex Character Design": {
        options: [
          {
            label: "Detailed",
            amount: 20,
            description:
              "Layered clothing, distinctive markings or multiple details.",
          },
          {
            label: "Highly Detailed",
            amount: 35,
            description:
              "Intricate armour, elaborate clothing or complex features.",
          },
          {
            label: "Very Complex",
            amount: 55,
            description:
              "Extensive ornamentation or elaborate non-human anatomy.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Designs requiring extensive additional work.",
          },
        ],
      },
      "Wings & Additional Appendages": {
        options: [
          {
            label: "Moderate Complexity",
            amount: 15,
            description: "Simplified wings or additional anatomical features.",
          },
          {
            label: "Complex Appendages",
            amount: 30,
            description:
              "Detailed feathered wings, multiple tails or additional limbs.",
          },
          {
            label: "Highly Complex Appendages",
            amount: 50,
            description: "Elaborate wings or extensive additional anatomy.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Particularly demanding anatomical structures.",
          },
        ],
      },
      "Detailed Accessories": {
        options: [
          {
            label: "Detailed",
            amount: 10,
            description: "Elaborate jewellery or decorative accessories.",
          },
          {
            label: "Complex",
            amount: 20,
            description: "Intricate crowns, headpieces or ornaments.",
          },
          {
            label: "Highly Complex",
            amount: 35,
            description: "Extensive ornamental details.",
          },
        ],
      },
      "Weapons & Props": {
        options: [
          {
            label: "Moderate",
            amount: 15,
            description: "Standard weapons or prominent personal belongings.",
          },
          {
            label: "Detailed",
            amount: 25,
            description: "Ornamental weapons or elaborate magical artefacts.",
          },
          {
            label: "Highly Complex",
            amount: 40,
            description:
              "Intricate equipment or particularly detailed objects.",
          },
          {
            label: "Exceptional Complexity",
            custom: true,
            description: "Elaborate objects requiring extensive work.",
          },
        ],
      },
      "Pet or Familiar": {
        options: [
          {
            label: "Small & Simple",
            amount: 20,
            description: "Small birds, spirits or simplified creatures.",
          },
          {
            label: "Medium",
            amount: 30,
            description: "Cats, foxes or similarly sized companions.",
          },
          {
            label: "Large",
            amount: 45,
            description: "Larger animals or creatures.",
          },
          {
            label: "Complex Creature",
            amount: 65,
            description: "Elaborate fantasy creatures or monsters.",
          },
          {
            label: "Exceptional Creature",
            custom: true,
            description: "Particularly large or intricate creatures.",
          },
        ],
      },
      "Mounts & Large Creatures": {
        options: [
          {
            label: "Simple Mount",
            amount: 50,
            description: "A standard animal or simplified mount.",
          },
          {
            label: "Detailed Mount",
            amount: 75,
            description: "A detailed creature with additional equipment.",
          },
          {
            label: "Complex Fantasy Mount",
            amount: 100,
            description:
              "An elaborate dragon, magical beast or armoured creature.",
          },
          {
            label: "Exceptional Creature",
            custom: true,
            description:
              "Large-scale creatures requiring extensive anatomical work.",
          },
        ],
      },
      "Advanced Lighting": {
        options: [
          {
            label: "Additional Light Sources",
            amount: 15,
            description:
              "Multiple distinct light sources interacting with the character.",
          },
          {
            label: "Complex Lighting",
            amount: 30,
            description:
              "Coloured reflections, elaborate cast shadows or dramatic light interactions.",
          },
          {
            label: "Advanced Lighting",
            amount: 50,
            description:
              "Multiple interacting light sources and extensive environmental reflections.",
          },
          {
            label: "Exceptional Lighting",
            custom: true,
            description: "Particularly demanding lighting arrangements.",
          },
        ],
      },
      "Magic & Special Effects": {
        options: [
          {
            label: "Subtle Effects",
            amount: 10,
            description: "Localised magical effects or small auras.",
          },
          {
            label: "Moderate Effects",
            amount: 20,
            description: "Flames, smoke, magical energy or spell effects.",
          },
          {
            label: "Complex Effects",
            amount: 40,
            description:
              "Elaborate spells interacting with the characters and environment.",
          },
          {
            label: "Advanced Effects",
            amount: 65,
            description:
              "Large-scale magical phenomena or extensive supernatural effects.",
          },
          {
            label: "Exceptional Effects",
            custom: true,
            description: "Effects requiring extensive additional illustration.",
          },
        ],
      },
      "Weather & Atmospheric Effects": {
        options: [
          {
            label: "Moderate Weather",
            amount: 15,
            description: "Detailed rain, snowfall or wind effects.",
          },
          {
            label: "Complex Weather",
            amount: 30,
            description:
              "Heavy storms, blowing snow or elaborate environmental particles.",
          },
          {
            label: "Advanced Atmospheric Effects",
            amount: 50,
            description:
              "Severe weather or extensive atmospheric interactions.",
          },
        ],
      },
      "Decorative Frame": {
        options: [
          {
            label: "Simple Frame",
            amount: 15,
            description: "A simple decorative border.",
          },
          {
            label: "Detailed Ornamental Frame",
            amount: 30,
            description: "Gothic, floral or fantasy-inspired ornaments.",
          },
          {
            label: "Highly Detailed Frame",
            amount: 50,
            description: "An elaborate personalised frame.",
          },
        ],
      },
      "Alternative Colour Palette": {
        options: [
          {
            label: "Minor Colour Variation",
            percent: 10,
            description: "Changes to selected colours.",
          },
          {
            label: "Complete Recolour",
            percent: 20,
            description: "A different overall colour scheme.",
          },
          {
            label: "Complex Recolour",
            custom: true,
            description: "Extensive colour, lighting or material adjustments.",
          },
        ],
      },
      "Alternative Lighting & Atmosphere": {
        options: [
          {
            label: "Moderate Lighting Variation",
            percent: 25,
            description: "Changes to the mood or colour of existing lighting.",
          },
          {
            label: "Day / Night Variation",
            percent: 40,
            description: "Substantial changes to lighting and atmosphere.",
          },
          {
            label: "Complex Relighting",
            custom: true,
            description: "Extensive redrawing or changes to shadows.",
          },
        ],
      },
      "Alternative Composition": { custom: true },
    },
    note: "All add-on prices are starting prices and may vary depending on complexity and the selected art finish. Percentages are calculated from the price of your chosen art finish. A final quote will be provided before payment.",
  },
};
