export const commissionTypes = [
  {
    title: "Character art",
    available: ["Headshot", "Half-body", "Avatar"],
    later: ["Full-body", "Chibis"],
  },
  {
    title: "Emotes & creator assets",
    available: ["Emotes", "Stickers", "Twitch badges"],
    later: ["PNGTuber"],
  },
  {
    title: "Character design",
    available: [],
    later: ["Reference sheet", "Outfit design"],
  },
  {
    title: "Scene Commissions",
    available: [],
    later: ["Full illustration"],
  },
];

export const commissionDescriptions = {
  Headshot:
    "An expressive portrait focusing on your character's face and personality.",
  "Half-body":
    "A waist-up illustration highlighting your character's personality, outfit, and expression.",
  "Full-body":
    "A complete character illustration showcasing their appearance, outfit, and pose.",
  Emotes: "Expressive custom emotes that bring personality to your community.",
  Stickers: "Playful character stickers filled with personality and charm.",
  "Twitch badges": "Unique custom badges that reflect your channel's identity.",
  Avatar: "A personalised icon designed to represent you or your character.",
  Chibis:
    "An adorable miniature version of your character with exaggerated features.",
  PNGTuber: "A custom reactive character avatar for your streams and videos.",
  "Reference sheet":
    "A detailed visual guide showcasing your character's unique design.",
  "Outfit design":
    "A unique outfit tailored to your character's personality and story.",
  "Full illustration":
    "A complete illustrated scene with your character and a more detailed atmosphere.",
};

// Longer text for the pop-up. Items without an entry show their short description.
export const commissionDetails = {
  Headshot:
    "A character illustration from the shoulders up, focusing on facial features, expressions, personality, and distinctive details such as hairstyles, jewellery, or accessories. Perfect for profile pictures, character profiles, or simply bringing your favourite character to life.",
  "Half-body":
    "A character illustration from the waist up, offering more room for expressive poses, gestures, clothing, and accessories. An ideal choice for showcasing your character's personality, aesthetic, and unique design while allowing for a more dynamic composition.",
  "Full-body":
    "A complete head-to-toe illustration of your character, capturing their silhouette, outfit, accessories, and body language. This option offers the greatest creative freedom for dynamic poses and detailed character designs, making it ideal for fully showcasing your character's identity.",
  Emotes:
    "Custom emotes designed around your character, mascot, or personal brand. Each emote captures a specific emotion, reaction, or gesture while remaining clear and recognisable at small sizes. Perfect for Twitch, Discord, and YouTube communities.",
  Stickers:
    "Custom digital stickers featuring your character, mascot, or favourite creature in expressive poses and situations. Designed with clear silhouettes, distinctive details, and transparent backgrounds, perfect for messaging apps, Discord, or personal collections.",
  "Twitch badges":
    "Custom Twitch badges designed to complement your channel's theme and visual identity. Whether you prefer magical symbols, cute creatures, or evolving designs, each badge is created to remain recognisable at small sizes and reward your community's loyalty.",
  Avatar:
    "A stylised character portrait specifically designed for use as a profile picture. With a strong composition, expressive features, and a clear silhouette, your avatar remains recognisable across social media, gaming platforms, and online communities.",
  Chibis:
    "A cute and stylised interpretation of your character featuring exaggerated proportions, playful expressions, and simplified details. Each chibi preserves the character's distinctive appearance and personality while adding a touch of charm and humour.",
  PNGTuber:
    "A personalised character avatar designed for PNGTuber content creation. Featuring different facial expressions and speaking states, your character can react to your voice through compatible software. A creative alternative to traditional VTuber models, without the need for complex rigging.",
  "Reference sheet":
    "A personalised character reference sheet showcasing their appearance, proportions, colour palette, and distinctive features. Depending on your needs, it can include multiple views, expressions, accessories, and close-up details. Ideal for character development, roleplay, and future art commissions.",
  "Outfit design":
    "A custom outfit designed around your character's personality, background, aesthetic, and fictional universe. From everyday clothing and elaborate armour to ceremonial garments and fantasy costumes, each design aims to complement your character's identity through thoughtful shapes, colours, and details.",
  "Full illustration":
    "A detailed illustration showing your character in a complete scene, with background elements, mood, lighting, and a stronger sense of storytelling. This option is ideal if you want a more elaborate and immersive artwork rather than a simple portrait or character pose.",
};

// "What's included" lines for the pop-up, as a list of strings per item.
export const commissionIncludes = {
  Headshot: [
    "One character, shoulders-up",
    "Selected art finish",
    "Transparent or simple background",
    "High-resolution digital artwork",
  ],
  "Half-body": [
    "One character, waist-up",
    "Selected art finish",
    "Simple pose and gestures",
    "Transparent or simple background",
    "High-resolution digital artwork",
  ],
  "Full-body": [
    "One character, head-to-toe",
    "Selected art finish",
    "Full outfit and character details",
    "Transparent or simple background",
    "High-resolution digital artwork",
  ],
  "Full illustration": [
    "One main character",
    "Custom composition, pose and facial expression",
    "Simple illustrated environment",
    "Cohesive lighting and atmosphere",
    "Standard character details and accessories",
    "Selected art finish",
    "Two minor revisions during the sketch phase",
    "High-resolution digital artwork",
    "Personal usage rights",
  ],
  Emotes: [
    "One custom emote per unit",
    "Custom character, expression or gesture",
    "Selected art finish",
    "Small-size optimised design",
    "Transparent background",
    "High-resolution PNG file",
    "Platform-ready PNG files",
    "Standard content creator usage rights",
  ],
  Stickers: [
    "One custom digital sticker per unit",
    "Custom character, pose and facial expression",
    "Selected art finish",
    "Standard sticker outline, if requested",
    "Simple props and accessories",
    "Basic text and decorative effects",
    "Transparent background",
    "High-resolution PNG file",
    "Standard personal and content creator usage rights",
  ],
  "Twitch badges": [
    "One custom badge per unit",
    "Custom symbol, creature or object",
    "Selected art finish",
    "Small-size optimised design",
    "Transparent background",
    "High-resolution original PNG",
    "Twitch-ready PNG files (18 × 18, 36 × 36 and 72 × 72 px)",
    "Standard content creator usage rights",
  ],
  Avatar: [
    "One character icon",
    "Profile picture-optimised composition",
    "Transparent or simple background",
    "Square high-resolution artwork",
  ],
  Chibis: [
    "One full-body chibi character",
    "Custom pose and facial expression",
    "Simplified character features and outfit",
    "Selected art finish",
    "Transparent or simple background",
    "High-resolution digital artwork",
  ],
  PNGTuber: [
    "One custom PNGTuber character",
    "Selected character format and art finish",
    "Custom character appearance, outfit and pose",
    "One standard facial expression",
    "Four reactive states: idle, speaking, blinking, and speaking & blinking",
    "Transparent background",
    "Separate high-resolution PNG files",
    "Standard content creator usage rights",
  ],
  "Reference sheet": [
    "One existing character",
    "One full-body front view",
    "Selected art finish",
    "Accurate character features and proportions",
    "Standard clothing and accessories",
    "Colour palette for coloured finishes",
    "Character name and basic identification labels",
    "Clean reference sheet layout",
    "Two minor revisions during the sketch phase",
    "High-resolution digital artwork",
    "Personal usage rights",
  ],
  "Outfit design": [
    "One original outfit concept for an existing character",
    "One full-body front view",
    "Custom clothing design based on your character's personality and aesthetic",
    "Standard accessories and clothing details",
    "Selected art finish",
    "Custom colour palette for coloured finishes",
    "Simple presentation layout",
    "Two design revisions during the sketch phase",
    "High-resolution digital artwork",
    "Personal usage rights",
  ],
};

// Prices are in euros. "from" is shown on the buttons of available commissions;
// "summary" is shown in the pop-up.
export const commissionPrices = {
  Headshot: { from: 15, summary: "€15–50" },
  "Half-body": { from: 25, summary: "€25–75" },
  Avatar: { from: 20, summary: "€20–40" },
  "Full-body": { summary: "€35–110" },
  Chibis: { summary: "€20–50" },
  Emotes: { from: 15, summary: "From €15" },
  Stickers: { from: 15, summary: "From €15" },
  "Twitch badges": { from: 10, summary: "From €10" },
  PNGTuber: { summary: "€60–200" },
  "Reference sheet": { summary: "€80–130" },
  "Outfit design": { summary: "€45–120" },
  "Full illustration": { summary: "€100–150" },
};
