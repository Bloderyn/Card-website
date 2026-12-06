import {
  Anchor,
  Button,
  FloatingIndicator,
  Modal,
  Tabs,
  Text,
  Tooltip,
} from "@mantine/core";
import { useEffect, useId, useRef, useState } from "react";
import { attachAvatarTilt, initializeEffects } from "./effects.js";
import avatarImage from "./images/bloderyn.jpg";
import artStationIcon from "./svg/artstation.svg";
import blueSkyIcon from "./svg/bluesky.svg";
import deviantArtIcon from "./svg/deviantart.svg";
import discordIcon from "./svg/discord.svg";
import githubIcon from "./svg/github.svg";
import instagramIcon from "./svg/instagram.svg";
import koFiIcon from "./svg/kofi.svg";
import patreonIcon from "./svg/patreon.svg";
import youTubeIcon from "./svg/youtube.svg";

const sections = [
  {
    title: "Social Presence",
    className: "links-section--social",
    rune: "◆",
    links: [
      {
        name: "BlueSky",
        description: "Posts and updates",
        href: "https://bsky.app/profile/bloderyn.bsky.social",
        color: "#5b94d6",
        icon: blueSkyIcon,
      },
      {
        name: "Instagram",
        description: "Finished artwork and illustrations",
        href: "https://www.instagram.com/bloderyn/",
        color: "#aa7b8a",
        icon: instagramIcon,
        className: "social-link--instagram",
      },
      {
        name: "Discord",
        description: "Community and announcements",
        href: "https://discord.gg/EYCjykdHks",
        color: "#7a7fc0",
        icon: discordIcon,
        className: "social-link--wide",
      },
    ],
  },
  {
    title: "Visual Archives",
    className: "links-section--visual",
    rune: "◇",
    links: [
      {
        name: "YouTube",
        description: "Videos and creative projects",
        href: "https://www.youtube.com/@Bloderyn",
        color: "#aa6a7a",
        icon: youTubeIcon,
      },
      {
        name: "ArtStation",
        description: "Artwork portfolio",
        href: "https://bloderyn.artstation.com/",
        color: "#6a9fb5",
        icon: artStationIcon,
      },
      {
        name: "GitHub",
        description: "Code and personal projects",
        href: "https://github.com/Bloderyn",
        color: "#9a7aaa",
        icon: githubIcon,
      },
      {
        name: "DeviantArt",
        description: "Artwork and community",
        href: "https://www.deviantart.com/bloderyn",
        color: "#6aaa8a",
        icon: deviantArtIcon,
      },
    ],
  },
  {
    title: "Commissions",
    className: "links-section--commissions",
    rune: "◇",
    links: [
      {
        name: "Ko-fi",
        description: "Details, pricing, and requests",
        href: "https://ko-fi.com/bloderyn",
        color: "#aa7a7a",
        icon: koFiIcon,
        disabled: true,
        badge: "Opens mid-December",
      },
      {
        name: "Patreon",
        description: "Subscriptions",
        color: "#b5846a",
        icon: patreonIcon,
        disabled: true,
        badge: "Coming soon",
      },
    ],
  },
];

const commissionTypes = [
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

const commissionDescriptions = {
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
const commissionDetails = {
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
const commissionIncludes = {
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
    "One character",
    "Custom composition and pose",
    "Basic background scenery",
    "Atmospheric lighting and visual storytelling",
    "High-resolution digital artwork",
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
    "One custom character avatar",
    "Idle and speaking states",
    "Open and closed eye variations",
    "Separate transparent PNG files",
  ],
  "Reference sheet": [
    "One character",
    "Front view",
    "Character colour palette",
    "Key design details",
    "Organised reference sheet layout",
  ],
  "Outfit design": [
    "One custom outfit concept",
    "Front view",
    "Custom colour palette",
    "Clothing and accessory details",
  ],
};

// "Optional add-ons" for the pop-up, as a list of names and descriptions per item.
const commissionAddOns = {
  Headshot: [
    {
      name: "Additional Character",
      description: "Add another character to the portrait.",
    },
    {
      name: "Additional Expression",
      description:
        "Receive additional versions of your commissioned artwork featuring different facial expressions. Your original expression choice is included in the base price.",
    },
    {
      name: "Alternative Hairstyle",
      description:
        "Receive an additional version of your commissioned artwork featuring a different hairstyle. Your original hairstyle choice is included in the base price.",
    },
    {
      name: "Complex Character Design",
      description:
        "Intricate horns, jewellery, armour, or other detailed features.",
    },
    {
      name: "Detailed Accessories",
      description: "Elaborate headpieces, jewellery, or decorative elements.",
    },
    {
      name: "Decorative Background",
      description: "Custom patterns, symbols, flowers, or abstract elements.",
    },
    {
      name: "Atmospheric Background",
      description: "Atmospheric lighting, particles, and visual effects.",
    },
    {
      name: "Detailed Background",
      description: "A more elaborate illustrated environment.",
    },
    {
      name: "Decorative Frame",
      description: "A custom ornamental border surrounding the portrait.",
    },
    {
      name: "Magic & Special Effects",
      description: "Magical auras, glowing eyes, flames, or other effects.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional version with different colours.",
    },
  ],
  "Half-body": [
    {
      name: "Transparent",
      description: "No background.",
    },
    {
      name: "Solid Colour",
      description: "A single flat colour.",
    },
    {
      name: "Gradient",
      description: "A simple colour gradient.",
    },
    {
      name: "Decorative Background",
      description: "Simple shapes, patterns or symbols.",
    },
    {
      name: "Complex Decorative Background",
      description: "Elaborate patterns and ornamental elements.",
    },
    {
      name: "Atmospheric Background",
      description: "Soft lighting, particles or silhouettes.",
    },
    {
      name: "Complex Atmospheric Background",
      description: "Elaborate lighting and atmospheric effects.",
    },
    {
      name: "Simple Scenery",
      description: "A simplified, recognisable environment.",
    },
    {
      name: "Semi-detailed Scenery",
      description: "An environment with several illustrated elements.",
    },
    {
      name: "Detailed Background",
      description: "A detailed illustrated environment.",
    },
    {
      name: "Highly Detailed Background",
      description: "An environment with intricate scenery and textures.",
    },
    {
      name: "Complex Background",
      description: "Elaborate architecture, interiors or landscapes.",
    },
    {
      name: "Additional Character",
      description:
        "Include additional characters in the same illustration. Each character can be customised individually.",
    },
    {
      name: "Additional Facial Expressions",
      description:
        "Receive additional versions of your commissioned artwork featuring different facial expressions. Your initial expression choice is included.",
    },
    {
      name: "Alternative Pose",
      description:
        "Receive an additional version of your illustration featuring a different pose or gesture.",
    },
    {
      name: "Alternative Hairstyle",
      description:
        "Receive an additional version of your artwork featuring a different hairstyle.",
    },
    {
      name: "Alternative Outfit",
      description:
        "Receive an additional version of your illustration featuring different clothing or armour.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for character designs requiring significantly more detail and drawing time than a standard commission.",
    },
    {
      name: "Detailed Accessories",
      description:
        "Enhance your character with intricate jewellery, ornaments or decorative accessories.",
    },
    {
      name: "Weapons & Props",
      description:
        "Include weapons, magical artefacts or personal belongings in your illustration.",
    },
    {
      name: "Pet or Familiar",
      description:
        "Include an animal companion, magical familiar or fantastical creature alongside your character.",
    },
    {
      name: "Magic & Special Effects",
      description:
        "Enhance your illustration with additional magical or decorative visual effects.",
    },
    {
      name: "Alternative Colour Palette",
      description:
        "Receive an additional version of your illustration featuring a different colour scheme.",
    },
    {
      name: "Decorative Frame",
      description:
        "Surround your illustration with a custom decorative or ornamental frame.",
    },
  ],
  "Full-body": [
    {
      name: "Additional Character",
      description: "Include another full-body character.",
    },
    {
      name: "Alternative Pose",
      description: "An additional version with a different body pose.",
    },
    {
      name: "Alternative Outfit",
      description: "An additional version featuring different clothing.",
    },
    {
      name: "Alternative Hairstyle",
      description: "An additional hairstyle variation.",
    },
    {
      name: "Complex Character Design",
      description:
        "Intricate anatomy, armour, clothing, or character features.",
    },
    {
      name: "Weapons & Props",
      description: "Elaborate weapons, equipment, or personal belongings.",
    },
    {
      name: "Complex Wings & Appendages",
      description: "Particularly complex wings, tails, or additional limbs.",
    },
    {
      name: "Pet or Familiar",
      description: "Include an animal companion or fantastical creature.",
    },
    {
      name: "Mount",
      description: "Include a mount or rideable creature.",
    },
    {
      name: "Decorative Background",
      description: "Custom patterns and decorative elements.",
    },
    {
      name: "Atmospheric Background",
      description: "Environmental lighting and atmospheric effects.",
    },
    {
      name: "Detailed Background",
      description: "A more elaborate illustrated environment.",
    },
    {
      name: "Magic & Special Effects",
      description: "Complex spells, magical auras, and visual effects.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional colour variation.",
    },
  ],
  "Full illustration": [
    {
      name: "Additional Character",
      description: "Include another character in the scene.",
    },
    {
      name: "Complex Environment",
      description:
        "An intricate environment featuring architecture, landscapes, or detailed interiors.",
    },
    {
      name: "Complex Character Design",
      description:
        "Particularly detailed character features, outfits, or armour.",
    },
    {
      name: "Dynamic Action Scene",
      description: "Elaborate action poses, interactions, or combat sequences.",
    },
    {
      name: "Advanced Lighting",
      description:
        "Complex lighting involving multiple light sources or dramatic effects.",
    },
    {
      name: "Advanced Magic & Special Effects",
      description:
        "Elaborate spells, magical transformations, or environmental effects.",
    },
    {
      name: "Pets & Creatures",
      description:
        "Include animals, familiars, monsters, or fantastical creatures.",
    },
    {
      name: "Alternative Scene",
      description: "An additional composition or scene variation.",
    },
    {
      name: "Decorative Frame",
      description: "A custom ornamental frame surrounding the artwork.",
    },
    {
      name: "Custom Typography",
      description: "Character names, titles, quotes, or decorative lettering.",
    },
    {
      name: "Additional Format",
      description: "An adapted composition for another screen or print format.",
    },
  ],
  Avatar: [
    {
      name: "Additional Facial Expressions",
      description:
        "Receive additional versions of your commissioned avatar featuring different facial expressions. Your initial expression choice is included.",
    },
    {
      name: "Alternative Hairstyle",
      description:
        "Receive an additional version of your avatar featuring a different hairstyle. Your initial hairstyle choice is included.",
    },
    {
      name: "Detailed Accessories",
      description:
        "Enhance your avatar with intricate jewellery, ornaments or decorative accessories. Ordinary accessories are included.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for character designs requiring significantly more detail and drawing time than a standard avatar.",
    },
    {
      name: "Decorative Frame",
      description:
        "Surround your avatar with a personalised decorative border that complements your character's aesthetic.",
    },
    {
      name: "Magic & Special Effects",
      description:
        "Enhance your avatar with additional magical or decorative visual effects.",
    },
    {
      name: "Matching Trio Avatars",
      description: "Three coordinated avatars.",
    },
    {
      name: "Matching Group Avatars — 4",
      description: "Four coordinated avatars.",
    },
    {
      name: "Matching Group Avatars — 5",
      description: "Five coordinated avatars.",
    },
    {
      name: "Matching Group Avatars — 6+",
      description: "Six or more coordinated avatars.",
    },
    {
      name: "Custom Background",
      description: "A decorative or thematic background.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional colour variation.",
    },
    {
      name: "Custom Text",
      description: "A username, initials, or short personalised text.",
    },
  ],
  Chibis: [
    {
      name: "Transparent",
      description: "No background.",
    },
    {
      name: "Solid Colour",
      description: "A single flat colour.",
    },
    {
      name: "Gradient",
      description: "A simple colour gradient.",
    },
    {
      name: "Decorative Background",
      description: "Simple shapes, patterns or symbols.",
    },
    {
      name: "Complex Decorative Background",
      description: "More elaborate decorative elements.",
    },
    {
      name: "Simple Themed Background",
      description: "A background matching the character's aesthetic.",
    },
    {
      name: "Detailed Themed Background",
      description: "Multiple thematic and decorative elements.",
    },
    {
      name: "Simple Miniature Scenery",
      description: "A small illustrated environment.",
    },
    {
      name: "Detailed Miniature Scenery",
      description: "A miniature environment with several detailed elements.",
    },
    {
      name: "Complex Miniature Scenery",
      description: "An elaborate miniature setting.",
    },
    {
      name: "Custom Background",
      description: "A specific environment requiring individual assessment.",
    },
    {
      name: "Additional Character",
      description:
        "Include additional chibi characters in the same illustration. Each character can be customised individually.",
    },
    {
      name: "Additional Facial Expressions",
      description:
        "Receive additional versions of your chibi featuring different facial expressions. Your initial expression choice is included.",
    },
    {
      name: "Alternative Pose",
      description:
        "Receive an additional version of your chibi featuring a different pose or gesture.",
    },
    {
      name: "Alternative Outfit",
      description:
        "Receive an additional version of your chibi featuring different clothing or accessories.",
    },
    {
      name: "Alternative Hairstyle",
      description:
        "Receive an additional version of your chibi featuring a different hairstyle.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for character designs requiring more detail and drawing time than a standard chibi.",
    },
    {
      name: "Props & Accessories",
      description:
        "Include additional objects, jewellery or decorative accessories in your chibi illustration.",
    },
    {
      name: "Miniature Weapons",
      description:
        "Include a stylised miniature weapon designed to complement your chibi character.",
    },
    {
      name: "Pet or Familiar",
      description:
        "Include an adorable animal companion or magical familiar alongside your chibi.",
    },
    {
      name: "Miniature Mount",
      description: "Include a miniature rideable creature or fantasy mount.",
    },
    {
      name: "Magic & Special Effects",
      description:
        "Enhance your chibi with playful magical or decorative visual effects.",
    },
    {
      name: "Alternative Colour Palette",
      description:
        "Receive an additional version of your chibi featuring a different colour scheme. Available for colour finishes only.",
    },
    {
      name: "Custom Text",
      description:
        "Personalise your illustration with a character name, short phrase or decorative lettering.",
    },
    {
      name: "Decorative Outline",
      description:
        "Enhance your chibi with a decorative outline surrounding the character.",
    },
    {
      name: "Sticker Version",
      description: "An additional version with a sticker-style outline.",
    },
  ],
  Emotes: [
    {
      name: "Colour Variation",
      description:
        "Receive an additional version of your emote featuring a different colour scheme.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for character designs requiring more refinement while maintaining readability at small sizes.",
    },
    {
      name: "Props & Accessories",
      description:
        "Include additional objects or accessories that complement your emote's expression or gesture.",
    },
    {
      name: "Custom Text",
      description: "Personalise your emote with short, readable lettering.",
    },
    {
      name: "Magic & Special Effects",
      description:
        "Enhance your emote with additional magical or decorative visual effects.",
    },
  ],
  Stickers: [
    {
      name: "Alternative Colour Palette",
      description:
        "Receive additional versions of an existing sticker featuring different colour schemes. Your initial palette choice is included.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for character designs requiring significantly more detail than a standard sticker. Ordinary clothing, hairstyles and character features are included.",
    },
    {
      name: "Props & Accessories",
      description:
        "Include elaborate objects or accessories in your sticker design. Hearts, cups, food and small everyday objects are included.",
    },
    {
      name: "Custom Text",
      description:
        "Personalise your sticker with custom lettering or decorative typography. A name, short word or simple phrase is included.",
    },
    {
      name: "Print-Ready Sticker",
      description:
        "A file prepared according to agreed printing specifications, priced for each sticker in your order.",
    },
    {
      name: "Printable Sticker Sheet",
      description: "A printable layout featuring your commissioned stickers.",
    },
    {
      name: "Custom Print Layout",
      description: "A layout prepared for specific printing requirements.",
    },
  ],
  "Twitch badges": [
    {
      name: "Complex Badge Design",
      description:
        "Additional fees for badge designs requiring significant refinement while maintaining readability at small sizes. Simple symbols, objects or creatures are included.",
    },
    {
      name: "Decorative Elements",
      description:
        "Enhance your badge with additional decorative or ornamental elements. Simple stars, sparkles or decorative shapes are included.",
    },
    {
      name: "Magic & Special Effects",
      description:
        "Enhance your badge with additional magical or decorative visual effects. Simple sparkles or highlights are included.",
    },
    {
      name: "Matching Emote",
      description: "A custom emote inspired by the badge design.",
    },
    {
      name: "Matching Sticker",
      description: "A sticker designed to match your artwork.",
    },
    {
      name: "Matching Channel Point Icon",
      description: "A channel point icon matching the badge collection.",
    },
  ],
  PNGTuber: [
    {
      name: "Additional Expression",
      description:
        "An extra expression with its corresponding reactive states.",
    },
    {
      name: "Additional Mouth State",
      description: "An extra mouth variation for compatible software.",
    },
    {
      name: "Alternative Pose",
      description: "An additional body pose with matching reactive states.",
    },
    {
      name: "Alternative Outfit",
      description: "An additional outfit with matching reactive states.",
    },
    {
      name: "Alternative Hairstyle",
      description: "An additional hairstyle variation.",
    },
    {
      name: "Toggleable Accessories",
      description:
        "A separate accessory asset for compatible PNGTuber software.",
    },
    {
      name: "Toggleable Props",
      description:
        "A separate prop that can be displayed or hidden in compatible software.",
    },
    {
      name: "Pet or Familiar",
      description: "An additional companion asset.",
    },
    {
      name: "Complex Character Design",
      description: "Intricate clothing, anatomy, or character features.",
    },
    {
      name: "Magic & Special Effects",
      description: "Separate magical or decorative visual assets.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional colour variation of the model.",
    },
  ],
  "Reference sheet": [
    {
      name: "Back View",
      description: "An additional full-body view from behind.",
    },
    {
      name: "Side View",
      description: "An additional full-body side view.",
    },
    {
      name: "Three-Quarter View",
      description: "An additional three-quarter character view.",
    },
    {
      name: "Expression Sheet",
      description: "A selection of additional facial expressions.",
    },
    {
      name: "Alternative Outfit",
      description: "An additional outfit displayed on the reference sheet.",
    },
    {
      name: "Alternative Hairstyle",
      description: "Additional hairstyle references.",
    },
    {
      name: "Detail Close-ups",
      description: "Close-up illustrations of specific character features.",
    },
    {
      name: "Weapons & Equipment Sheet",
      description:
        "Additional references for weapons, equipment, or belongings.",
    },
    {
      name: "Accessory Sheet",
      description:
        "Detailed references for jewellery and personal accessories.",
    },
    {
      name: "Anatomical Details",
      description:
        "Additional references for scars, markings, tattoos, or unusual anatomy.",
    },
    {
      name: "Alternative Form",
      description: "An additional transformation or alternate character form.",
    },
    {
      name: "Pet or Familiar Reference",
      description: "An additional reference for the character's companion.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional colour scheme for the character.",
    },
    {
      name: "Character Design from Scratch",
      description:
        "Original character development based on written descriptions and inspiration.",
    },
    {
      name: "Custom Sheet Layout",
      description: "A personalised decorative reference sheet layout.",
    },
  ],
  "Outfit design": [
    {
      name: "Additional Outfit Concept",
      description: "An entirely new outfit concept for the same character.",
    },
    {
      name: "Back View",
      description: "An additional view showing the back of the outfit.",
    },
    {
      name: "Side View",
      description: "An additional side view of the outfit.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional colour variation of the outfit.",
    },
    {
      name: "Complex Armour Design",
      description: "Particularly intricate armour or protective equipment.",
    },
    {
      name: "Detailed Accessories",
      description:
        "Custom jewellery, headpieces, belts, or decorative accessories.",
    },
    {
      name: "Weapon Design",
      description: "A custom weapon designed to complement the outfit.",
    },
    {
      name: "Clothing Layer Breakdown",
      description:
        "Separate illustrations showing the outfit's individual layers.",
    },
    {
      name: "Material & Fabric Details",
      description: "Close-up references for fabrics, textures, and materials.",
    },
    {
      name: "Pattern & Embroidery Design",
      description: "Custom decorative patterns, embroidery, or symbols.",
    },
    {
      name: "Seasonal Outfit Variation",
      description: "An adapted version of the outfit for another season.",
    },
    {
      name: "Hairstyle Design",
      description: "A custom hairstyle designed to complement the outfit.",
    },
    {
      name: "Footwear Design",
      description: "A detailed standalone footwear design.",
    },
    {
      name: "Outfit Reference Sheet",
      description:
        "An organised reference sheet featuring the outfit and its details.",
    },
  ],
};

const backgroundAddOnGroup = {
  title: "Background Options",
  // Only one option can be chosen at a time
  single: true,
  icon: "M3 3h18v18H3zM3 17l5-5 4 4M14 8h3v3",
  items: [
    "Transparent",
    "Solid Colour",
    "Gradient",
    "Decorative Background",
    "Atmospheric Background",
    "Detailed Background",
  ],
};

const visualAddOnGroup = {
  title: "Visual Enhancements",
  icon: "M10 5l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM18 3v6M15 6h6",
  items: [
    "Decorative Frame",
    "Magic & Special Effects",
    "Alternative Colour Palette",
  ],
};

const characterAddOnIcon =
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21a7 7 0 0 1 14 0";

const peopleAddOnIcon =
  "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 7M18 14a7 7 0 0 1 4 7";

const stickerAddOnIcon = "M4 4h16v10l-6 6H4zM20 14h-6v6M8 12c1 2 4 2 5 0";

const packAddOnIcon = "M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10";

const variationAddOnIcon =
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14c2 3 6 3 8 0";

const pawAddOnIcon =
  "M12 12c-3 0-6 4-5 7s3 1 5 1 4 2 5-1-2-7-5-7zM5 12a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4zM9 8a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4zM15 8a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4zM19 12a1.5 2 0 1 0 0-4 1.5 2 0 0 0 0 4z";

const layersAddOnIcon = "M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5";

const viewsAddOnIcon = "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5";

const outfitAddOnIcon = "M8 3L3 7l3 4 2-1v11h8V10l2 1 3-4-5-4c-1 3-7 3-8 0z";

const sheetAddOnIcon = "M4 4h16v16H4zM4 10h16M12 10v10";

const propsAddOnIcon =
  "M4 4l12 12M20 4L8 16M6 14l4 4M14 18l4-4M8 16l-4 4M16 16l4 4";

// Items listed here show their add-ons as grouped bullet points. Descriptions
// come from commissionAddOns, matched by name, and appear on hover or tap.
const commissionAddOnGroups = {
  Headshot: [
    backgroundAddOnGroup,
    {
      title: "Character Add-ons",
      icon: characterAddOnIcon,
      items: [
        "Additional Character",
        "Additional Expression",
        "Alternative Hairstyle",
        "Complex Character Design",
        "Detailed Accessories",
      ],
    },
    visualAddOnGroup,
  ],
  "Half-body": [
    {
      ...backgroundAddOnGroup,
      items: [
        "Transparent",
        "Solid Colour",
        "Gradient",
        "Decorative Background",
        "Complex Decorative Background",
        "Atmospheric Background",
        "Complex Atmospheric Background",
        "Simple Scenery",
        "Semi-detailed Scenery",
        "Detailed Background",
        "Highly Detailed Background",
        "Complex Background",
      ],
    },
    {
      title: "Character Add-ons",
      icon: characterAddOnIcon,
      items: [
        "Additional Character",
        "Additional Facial Expressions",
        "Alternative Pose",
        "Alternative Hairstyle",
        "Alternative Outfit",
        "Complex Character Design",
      ],
    },
    {
      title: "Props & Companions",
      icon: propsAddOnIcon,
      items: ["Detailed Accessories", "Weapons & Props", "Pet or Familiar"],
    },
    visualAddOnGroup,
  ],
  "Full-body": [
    {
      ...backgroundAddOnGroup,
      items: [
        "Transparent",
        "Solid Colour",
        "Gradient",
        "Decorative Background",
        "Atmospheric Background",
        "Simple Scenery",
        "Detailed Background",
      ],
    },
    {
      title: "Character Add-ons",
      icon: characterAddOnIcon,
      items: [
        "Additional Character",
        "Additional Expression",
        "Alternative Pose",
        "Alternative Outfit",
        "Alternative Hairstyle",
        "Complex Character Design",
        "Complex Wings & Appendages",
      ],
    },
    {
      title: "Props & Companions",
      icon: propsAddOnIcon,
      items: [
        "Detailed Accessories",
        "Weapons & Props",
        "Pet or Familiar",
        "Mount",
      ],
    },
    visualAddOnGroup,
  ],
  "Full illustration": [
    {
      title: "Environment & Background",
      icon: backgroundAddOnGroup.icon,
      items: [
        "Detailed Scenery",
        "Complex Architecture",
        "Complex Interior",
        "Detailed Landscape",
      ],
    },
    {
      title: "Character Add-ons",
      icon: peopleAddOnIcon,
      items: [
        "Additional Character",
        "Complex Character Design",
        "Complex Outfit & Armour",
        "Character Interactions",
      ],
    },
    {
      title: "Composition & Storytelling",
      icon: "M3 10h18v10H3zM3 10l1-5 17 1v4M9 5l3 5M15 6l3 4",
      items: [
        "Dynamic Action Scene",
        "Combat Scene",
        "Complex Composition",
        "Alternative Scene",
      ],
    },
    {
      title: "Props & Creatures",
      icon: propsAddOnIcon,
      items: [
        "Detailed Weapons & Props",
        "Pets & Familiars",
        "Mounts",
        "Monsters & Creatures",
      ],
    },
    {
      title: "Visual Enhancements",
      icon: visualAddOnGroup.icon,
      items: [
        "Advanced Lighting",
        "Advanced Magic & Special Effects",
        "Environmental Effects",
        "Decorative Frame",
        "Custom Typography",
      ],
    },
    {
      title: "Additional Formats",
      icon: "M3 20h18l-6-9-4 6-2-3zM8 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
      items: [
        "Desktop Wallpaper",
        "Mobile Wallpaper",
        "Print-Ready Version",
        "Alternative Aspect Ratio",
      ],
    },
  ],
  Avatar: [
    {
      ...backgroundAddOnGroup,
      items: [
        "Transparent",
        "Solid Colour",
        "Gradient",
        "Decorative Background",
        "Themed Background",
      ],
    },
    {
      title: "Character Add-ons",
      icon: characterAddOnIcon,
      items: [
        "Additional Facial Expressions",
        "Alternative Hairstyle",
        "Detailed Accessories",
        "Complex Character Design",
      ],
    },
    {
      title: "Visual Enhancements",
      icon: visualAddOnGroup.icon,
      items: [
        "Decorative Frame",
        "Magic & Special Effects",
        "Alternative Colour Palette",
        "Custom Text",
      ],
    },
    {
      title: "Matching Avatars",
      icon: peopleAddOnIcon,
      single: true,
      description:
        "Receive a coordinated set of individual avatars designed to complement one another through matching colours, poses, themes or decorative elements.",
      items: [
        "Single Avatar",
        "Matching Couple Avatars",
        "Matching Friendship Avatars",
        "Matching Trio Avatars",
        "Matching Group Avatars — 4",
        "Matching Group Avatars — 5",
        "Matching Group Avatars — 6+",
      ],
    },
  ],
  Chibis: [
    {
      ...backgroundAddOnGroup,
      items: [
        "Transparent",
        "Solid Colour",
        "Gradient",
        "Decorative Background",
        "Complex Decorative Background",
        "Simple Themed Background",
        "Detailed Themed Background",
        "Simple Miniature Scenery",
        "Detailed Miniature Scenery",
        "Complex Miniature Scenery",
        "Custom Background",
      ],
    },
    {
      title: "Character Add-ons",
      icon: characterAddOnIcon,
      items: [
        "Additional Character",
        "Additional Facial Expressions",
        "Alternative Pose",
        "Alternative Outfit",
        "Alternative Hairstyle",
        "Complex Character Design",
      ],
    },
    {
      title: "Props & Companions",
      icon: pawAddOnIcon,
      items: [
        "Props & Accessories",
        "Miniature Weapons",
        "Pet or Familiar",
        "Miniature Mount",
      ],
    },
    {
      title: "Visual Enhancements",
      icon: visualAddOnGroup.icon,
      items: [
        "Magic & Special Effects",
        "Alternative Colour Palette",
        "Custom Text",
        "Decorative Outline",
      ],
    },
    {
      title: "Additional Versions",
      icon: stickerAddOnIcon,
      items: ["Sticker Version", "Avatar Version", "Emote Version"],
    },
  ],
  Emotes: [
    {
      title: "Emote Variations",
      icon: variationAddOnIcon,
      items: ["Colour Variation"],
    },
    {
      title: "Design Enhancements",
      icon: visualAddOnGroup.icon,
      items: [
        "Complex Character Design",
        "Props & Accessories",
        "Custom Text",
        "Magic & Special Effects",
      ],
    },
    {
      title: "Additional Assets",
      icon: stickerAddOnIcon,
      items: ["High-Resolution Version"],
    },
  ],
  Stickers: [
    {
      title: "Colour Variations",
      icon: variationAddOnIcon,
      items: ["Alternative Colour Palette"],
    },
    {
      title: "Design Enhancements",
      icon: visualAddOnGroup.icon,
      items: ["Complex Character Design", "Props & Accessories", "Custom Text"],
    },
    {
      title: "Print & File Options",
      description: "A high-resolution, transparent PNG is already included.",
      icon: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z",
      items: [
        "Print-Ready Sticker",
        "Printable Sticker Sheet",
        "Custom Print Layout",
      ],
    },
  ],
  "Twitch badges": [
    {
      title: "Design Enhancements",
      description:
        "Ornaments and effects that form a badge's normal evolution are already included with Evolution Badges. Extra fees only apply to work beyond that.",
      icon: visualAddOnGroup.icon,
      items: [
        "Complex Badge Design",
        "Decorative Elements",
        "Magic & Special Effects",
      ],
    },
    {
      title: "Matching Assets",
      icon: layersAddOnIcon,
      items: [
        "Matching Emote",
        "Matching Sticker",
        "Matching Channel Point Icon",
      ],
    },
  ],
  PNGTuber: [
    {
      title: "Character Format",
      icon: characterAddOnIcon,
      items: ["Headshot", "Half-body", "Full-body", "Chibi"],
    },
    {
      title: "Expressions & Reactive States",
      icon: variationAddOnIcon,
      items: [
        "Additional Expression",
        "Additional Mouth State",
        "Alternative Eye State",
        "Special Reaction",
      ],
    },
    {
      title: "Character Customisation",
      icon: outfitAddOnIcon,
      items: [
        "Alternative Pose",
        "Alternative Outfit",
        "Alternative Hairstyle",
        "Alternative Colour Palette",
        "Complex Character Design",
      ],
    },
    {
      title: "Toggleable Assets",
      icon: layersAddOnIcon,
      items: [
        "Toggleable Accessories",
        "Toggleable Props",
        "Toggleable Clothing",
        "Toggleable Weapons",
        "Toggleable Magic Effects",
      ],
    },
    {
      title: "Companion Assets",
      icon: pawAddOnIcon,
      items: ["Pet or Familiar", "Mascot", "Additional Companion Expression"],
    },
    {
      title: "Visual Enhancements",
      icon: visualAddOnGroup.icon,
      items: [
        "Magic & Special Effects",
        "Decorative Effects",
        "Glowing Elements",
      ],
    },
  ],
  "Reference sheet": [
    {
      title: "Character Views",
      icon: viewsAddOnIcon,
      items: [
        "Back View",
        "Side View",
        "Three-Quarter View",
        "Additional Headshot",
      ],
    },
    {
      title: "Character Variations",
      icon: characterAddOnIcon,
      items: [
        "Alternative Outfit",
        "Alternative Hairstyle",
        "Alternative Colour Palette",
        "Alternative Form",
        "Character Transformation",
      ],
    },
    {
      title: "Expressions & Anatomy",
      icon: variationAddOnIcon,
      items: [
        "Expression Sheet",
        "Anatomical Details",
        "Scars & Markings",
        "Tattoo Details",
        "Horns, Wings & Tail Details",
      ],
    },
    {
      title: "Equipment & Accessories",
      icon: propsAddOnIcon,
      items: [
        "Weapons & Equipment Sheet",
        "Accessory Sheet",
        "Clothing Details",
        "Personal Belongings",
        "Pet or Familiar Reference",
      ],
    },
    {
      title: "Character Development",
      icon: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4",
      items: [
        "Character Design from Scratch",
        "Existing Character Redesign",
        "Additional Design Concepts",
        "Colour Palette Exploration",
      ],
    },
    {
      title: "Sheet Customisation",
      icon: sheetAddOnIcon,
      items: [
        "Custom Sheet Layout",
        "Decorative Elements",
        "Character Name & Information",
        "Lore & Description",
        "Additional Reference Page",
      ],
    },
  ],
  "Outfit design": [
    {
      title: "Outfit Views",
      icon: viewsAddOnIcon,
      items: ["Back View", "Side View", "Three-Quarter View"],
    },
    {
      title: "Design Variations",
      icon: outfitAddOnIcon,
      items: [
        "Additional Outfit Concept",
        "Alternative Colour Palette",
        "Seasonal Outfit Variation",
        "Alternative Clothing Pieces",
        "Complex Armour Design",
      ],
    },
    {
      title: "Accessories & Equipment",
      icon: "M6 4h12l4 5-10 11L2 9zM2 9h20M9 4L8 9l4 11 4-11-1-5",
      items: [
        "Jewellery Design",
        "Headpiece Design",
        "Footwear Design",
        "Weapon Design",
        "Bag & Equipment Design",
        "Hairstyle Design",
      ],
    },
    {
      title: "Clothing Details",
      icon: layersAddOnIcon,
      items: [
        "Clothing Layer Breakdown",
        "Material & Fabric Details",
        "Pattern & Embroidery Design",
        "Armour Detail Close-ups",
        "Accessory Close-ups",
      ],
    },
    {
      title: "Presentation Options",
      icon: sheetAddOnIcon,
      items: [
        "Outfit Reference Sheet",
        "Custom Sheet Layout",
        "Design Annotations",
        "Additional Reference Page",
      ],
    },
  ],
};

// Used for grouped add-ons that have no description of their own above.
const sharedAddOnDescriptions = {
  "Single Avatar": "One avatar for one character.",
  Transparent: "Your artwork with no background, ready to place anywhere.",
  "Solid Colour": "A single flat colour behind the artwork.",
  Gradient: "A soft blend of colours behind the artwork.",
  "Decorative Background": "Custom patterns, symbols, or decorative shapes.",
  "Themed Background": "A background designed around a theme of your choice.",
  "Simple Scenery":
    "A light setting that gives your character a sense of place.",
  "Miniature Scenery": "A small themed setting around your chibi.",
  "Detailed Scenery": "A richer environment with more depth and detail.",
  "Complex Architecture": "Intricate buildings or structures in the scene.",
  "Complex Interior": "A detailed indoor setting.",
  "Detailed Landscape": "An elaborate natural or fantasy landscape.",
  "Additional Expression": "An alternative facial expression.",
  "Alternative Hairstyle": "An additional version with a different hairstyle.",
  "Alternative Outfit": "An additional version featuring a different outfit.",
  "Complex Character Design":
    "Intricate character features, clothing, or accessories.",
  "Complex Outfit & Armour": "Particularly intricate clothing or armour.",
  "Character Interactions":
    "Characters interacting with one another in the scene.",
  "Detailed Accessories":
    "Elaborate jewellery, headpieces, or decorative accessories.",
  "Decorative Frame": "A custom ornamental border around the artwork.",
  "Decorative Outline": "A stylised outline around the artwork.",
  "Decorative Elements": "Small details such as symbols, ornaments, or shapes.",
  "Decorative Effects":
    "Ornamental visual details added around your character.",
  "Magic & Special Effects": "Magical effects, glowing elements, or particles.",
  "Glowing Elements": "Glowing details such as eyes, markings, or accessories.",
  "Environmental Effects":
    "Effects such as weather, mist, or drifting particles.",
  "Combat Scene": "A battle or fight scene full of action.",
  "Complex Composition": "A layered composition with many elements.",
  "Detailed Weapons & Props":
    "Elaborate weapons, books, artefacts, or other objects.",
  "Miniature Weapons": "Tiny versions of your character's weapons.",
  "Miniature Mount": "A small, cute version of a mount or rideable creature.",
  "Pets & Familiars": "Include animal companions or familiars.",
  Mounts: "Include mounts or rideable creatures.",
  "Monsters & Creatures": "Include monsters or fantastical creatures.",
  "Desktop Wallpaper": "A version adapted to a desktop screen.",
  "Mobile Wallpaper": "A version adapted to a phone screen.",
  "Print-Ready Version": "A file prepared for printing.",
  "Alternative Aspect Ratio": "The composition adapted to a different shape.",
  "High-Resolution Version": "A larger export of your artwork.",
  "Matching Couple Avatars": "Coordinated avatars designed for a couple.",
  "Matching Friendship Avatars": "Coordinated avatars designed for friends.",
  "Matching Group Avatars": "A coordinated set of avatars for a group.",
  "Avatar Version": "A version composed for use as a profile picture.",
  "Emote Version": "A version adapted to stay readable at emote size.",
  "Single Emote": "One custom emote.",
  "Pose Variation":
    "An alternative pose or gesture based on an existing emote.",
  "Matching Sticker": "A sticker designed to match your artwork.",
  "Matching Twitch Badge": "A Twitch badge designed to match your emotes.",
  Headshot: "Your PNGTuber framed from the shoulders up.",
  "Half-body": "Your PNGTuber framed from the waist up.",
  "Full-body": "Your PNGTuber shown from head to toe.",
  Chibi: "Your PNGTuber drawn in a cute chibi style.",
  "Alternative Eye State": "An extra variation for your character's eyes.",
  "Special Reaction": "A unique reaction state for special moments.",
  "Toggleable Clothing":
    "Separate clothing pieces that can be shown or hidden.",
  "Toggleable Weapons": "Separate weapons that can be shown or hidden.",
  "Toggleable Magic Effects":
    "Separate magical effects that can be shown or hidden.",
  Mascot: "A mascot character to accompany your PNGTuber.",
  "Additional Companion Expression": "An extra expression for your companion.",
  "Additional Headshot": "An extra close-up of your character's head.",
  "Character Transformation":
    "A reference of your character in a transformed state.",
  "Scars & Markings": "Detailed references for scars and body markings.",
  "Tattoo Details": "Close-up references of your character's tattoos.",
  "Horns, Wings & Tail Details":
    "Detailed references for horns, wings, and tails.",
  "Clothing Details": "Close-up references of your character's clothing.",
  "Personal Belongings": "References for the objects your character carries.",
  "Existing Character Redesign":
    "A fresh take on a character you already have.",
  "Additional Design Concepts":
    "Extra design ideas to explore and choose from.",
  "Colour Palette Exploration":
    "Several colour schemes to help find the right palette.",
  "Character Name & Information":
    "Your character's name and key facts added to the sheet.",
  "Lore & Description": "Space on the sheet for your character's story.",
  "Additional Reference Page": "An extra page for more views or details.",
  "Three-Quarter View": "An additional three-quarter view of the outfit.",
  "Alternative Clothing Pieces":
    "Alternative options for individual parts of the outfit.",
  "Jewellery Design": "Custom jewellery designed to complement the outfit.",
  "Headpiece Design": "A custom headpiece designed to complement the outfit.",
  "Bag & Equipment Design": "Custom bags or equipment to go with the outfit.",
  "Armour Detail Close-ups": "Close-up views of armour details.",
  "Accessory Close-ups": "Close-up views of individual accessories.",
  "Custom Sheet Layout": "A personalised decorative sheet layout.",
  "Design Annotations": "Written notes explaining details of the design.",
};

// Prices are in euros. "from" is shown on the buttons of available commissions;
// "summary" is shown in the pop-up.
const commissionPrices = {
  Headshot: { from: 15, summary: "€15–50" },
  "Half-body": { from: 25, summary: "€25–75" },
  Avatar: { from: 20, summary: "€20–40" },
  "Full-body": { summary: "€35–110" },
  Chibis: { summary: "€20–50" },
  Emotes: { from: 15, summary: "From €15" },
  Stickers: { from: 15, summary: "From €15" },
  "Twitch badges": { from: 10, summary: "From €10" },
  PNGTuber: { summary: "From €60" },
  "Reference sheet": { summary: "From €80" },
  "Outfit design": { summary: "From €45" },
  "Full illustration": { summary: "From €100" },
};

const artFinishIcon = "M4 20c4 0 6-1 6-4a3 3 0 0 0-6 0zM10 14L20 4M13 11l-3-3";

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

// Commissions listed here get a price estimate in their pop-up. Amounts are in
// euros; 0 means included, and "percent" is a share of the chosen art finish.
// Add-ons with "options" open a list of sizes once ticked, where "custom" marks
// a size that needs a personalised quote.
const commissionEstimates = {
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
    terms: [
      "Pack discounts apply to base sticker prices only. Additional customisation fees are calculated individually for each sticker.",
      "All commissions are delivered digitally. Physical printing, materials and shipping are not included. Merchandise and resale rights require a separate licence.",
      "All requests are reviewed individually, and the final price will be confirmed before payment.",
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
    terms: [
      "Standard colour variations, evolution stages and individual badge designs are included according to the selected pack type. Additional fees apply only to elements requiring work beyond the standard design.",
      "All badges are delivered digitally in Twitch-compatible PNG formats. Standard content creator usage rights are included, while merchandise and resale rights require a separate licence.",
      "All requests are reviewed individually, and the final price will be confirmed before payment.",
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
};

const tabs = ["home", "portfolio", "commissions"];

function getTabFromHash() {
  const hash = window.location.hash.slice(1);
  return tabs.includes(hash) ? hash : "home";
}

function LinkCard({ link }) {
  return (
    <Anchor
      aria-disabled={link.disabled || undefined}
      className={`social-link ${link.className ?? ""} ${
        link.disabled ? "social-link--disabled" : ""
      }`
        .replace(/\s+/g, " ")
        .trim()}
      href={link.disabled ? undefined : link.href}
      rel="noopener noreferrer"
      style={{ "--link-color": link.color }}
      tabIndex={link.disabled ? -1 : undefined}
      target="_blank"
      underline="never"
    >
      <span className="link-icon">
        <img alt="" src={link.icon} />
      </span>
      <span className="link-text">
        <Text component="span" className="link-title">
          {link.name}
        </Text>
        <Text component="span" className="link-desc">
          {link.description}
        </Text>
      </span>
      {link.badge ? (
        <span className="link-badge">{link.badge}</span>
      ) : (
        <span aria-hidden="true" className="link-arrow">
          ›
        </span>
      )}
    </Anchor>
  );
}

function LinkSection({ section }) {
  return (
    <section className={`links-section ${section.className}`}>
      <div className="section-header">
        <div className="section-header-top">
          <span aria-hidden="true" className="section-rune">
            {section.rune}
          </span>
          <h2 className="section-title">{section.title}</h2>
          <div className="section-line" />
        </div>
      </div>
      <div className="links-grid">
        {section.links.map((link) => (
          <LinkCard key={link.name} link={link} />
        ))}
      </div>
    </section>
  );
}

function ArtPortfolio() {
  return (
    <section aria-labelledby="art-portfolio-title" className="art-portfolio">
      <div className="section-header">
        <div className="section-header-top">
          <span aria-hidden="true" className="section-rune">
            ✦
          </span>
          <h1 className="section-title" id="art-portfolio-title">
            Art Portfolio
          </h1>
          <div className="section-line" />
        </div>
        <p className="section-subtitle">Selected works and studies</p>
      </div>

      <div className="art-gallery-empty">
        <span aria-hidden="true" className="art-gallery-ornament">
          ✧
        </span>
        <h2>Artwork coming soon</h2>
        <Text component="p">
          A selection of illustrations and character designs will be added here.
        </Text>
        <Anchor
          className="art-gallery-link"
          href="https://bloderyn.artstation.com/"
          rel="noopener noreferrer"
          target="_blank"
          underline="never"
        >
          Explore my art on ArtStation <span aria-hidden="true">↗</span>
        </Anchor>
      </div>
    </section>
  );
}

function CommissionItem({ name, later, onSelect }) {
  const from = later ? undefined : commissionPrices[name]?.from;

  return (
    <li>
      <Tooltip
        classNames={{ tooltip: "commission-tooltip" }}
        events={{ hover: true, focus: true, touch: false }}
        label={commissionDescriptions[name]}
        multiline
        w={220}
        withArrow
      >
        <button
          aria-haspopup="dialog"
          className={`commission-item${later ? " commission-item--later" : ""}`}
          onClick={() => onSelect(name)}
          type="button"
        >
          {name}
          {from && <span className="commission-item-price">€{from}+</span>}
        </button>
      </Tooltip>
    </li>
  );
}

function CommissionList({ title, lines }) {
  return (
    <>
      <h3 className="commission-modal-label commission-modal-label--spaced">
        {title}
      </h3>
      {lines ? (
        <ul className="commission-modal-description commission-modal-list">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : (
        <Text className="commission-modal-description" component="p">
          Details coming soon
        </Text>
      )}
    </>
  );
}

function getAddOnDescription(name, item) {
  return (
    commissionAddOns[name].find((addOn) => addOn.name === item)?.description ??
    sharedAddOnDescriptions[item]
  );
}

function AddOnGroup({
  title,
  icon,
  listClassName,
  collapsible = false,
  selectedCount = 0,
  selection,
  description,
  children,
}) {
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
      <details className="commission-addon-group commission-addon-group--collapsible">
        <summary className="commission-addon-group-title">
          {heading}
          <span className="commission-group-selection">
            {selectedCount
              ? `${selectedCount} selected`
              : (selection ?? "Optional")}
          </span>
          <svg
            aria-hidden="true"
            className="commission-chevron"
            viewBox="0 0 24 24"
          >
            <path d="m7 10 5 5 5-5" />
          </svg>
        </summary>
        {description && <p className="commission-group-intro">{description}</p>}
        {options}
      </details>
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

function InfoHint() {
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

function GroupedAddOns({ name, groups }) {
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

function EstimateOption({
  label,
  price,
  description,
  detail,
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

function AddOnVariants({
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

// Percentage add-ons also show what they come to for the chosen art finish
function formatAddOnPrice(price, basePrice, hidePercentAmounts) {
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

function formatOptionPrice(option, basePrice) {
  if (option.custom) return "Custom Quote";
  if (!option.percent) {
    return option.from ? `From +€${option.amount}` : `+€${option.amount}`;
  }
  return `+${option.percent}% (${formatEuros(getPercentAmount(option, basePrice))})`;
}

const getPercentAmount = (price, basePrice) =>
  (basePrice * price.percent) / 100;

const formatEuros = (amount) => `€${amount.toFixed(2)}`;

// Leaves the cents off whole amounts
const formatShortEuros = (amount) =>
  Number.isInteger(amount) ? `€${amount}` : formatEuros(amount);

const maxPackSize = 100;

// Prices any number of items along the fixed packs, so that each extra one
// lowers the price of one. Past the largest pack, its price per emote applies.
function getQuantityPrice(packs, finish, count) {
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

function getPackDetail(price, size, singlePrice) {
  const each = price / size;
  const saving = Math.round((1 - each / singlePrice) * 100);
  return `${formatEuros(each)} each${saving ? ` · save ${saving}%` : ""}`;
}

function PackQuantity({ unit, value, onChange, onBlur }) {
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

function CommissionEstimate({ name, groups, estimate }) {
  const [finish, setFinish] = useState(estimate.defaultFinish);
  // Single-choice groups start on their first item
  const initialChoices = () =>
    Object.fromEntries(
      groups
        .filter((group) => group.single)
        .map((group) => [group.title, group.items[0]]),
    );
  const [choices, setChoices] = useState(initialChoices);
  const [extras, setExtras] = useState([]);
  // Index of the option picked for each add-on that has several
  const [variants, setVariants] = useState({});
  const [packIndex, setPackIndex] = useState(0);
  const [type, setType] = useState(estimate.types?.[0].label);
  const [quantity, setQuantity] = useState("2");
  const [breakdownOpened, setBreakdownOpened] = useState(false);
  const breakdownId = useId();

  const basePrice = estimate.finishes[finish];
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
  const getPriceAmount = (price) => {
    if (!price || price.custom) return 0;
    if (price.perUnit) return price.amount * unitCount;
    if (price.percent) return getPercentAmount(price, basePrice);
    return price.amount ?? price;
  };
  const getVariant = (item) =>
    variants[item] ?? estimate.addOns[item].defaultOption ?? 0;
  // The price that applies to an add-on, following the size picked for it
  const getPrice = (item) => {
    const price = estimate.addOns[item];
    return price?.options ? price.options[getVariant(item)] : price;
  };
  const getAmount = (item) => getPriceAmount(getPrice(item));
  // Add-ons with options show their lowest price until ticked
  const getPriceLabel = (item) => {
    const price = estimate.addOns[item];
    if (price?.perUnit) {
      return extras.includes(item)
        ? `+${formatEuros(getAmount(item))}`
        : `+€${price.amount} per ${estimate.unit}`;
    }
    if (!price?.options) {
      return formatAddOnPrice(price, basePrice, estimate.hidePercentAmounts);
    }
    if (extras.includes(item)) {
      const { custom, from } = getPrice(item);
      if (custom) return "Custom Quote";
      return `${from ? "From " : ""}+${formatEuros(getAmount(item))}`;
    }
    const priced = price.options.filter((option) => !option.custom);
    return `From +${formatEuros(Math.min(...priced.map(getPriceAmount)))}`;
  };
  const isUnavailable = (item) =>
    Boolean(estimate.colourOnly?.includes(item)) &&
    !estimate.colourFinishes.includes(finish);
  const isPicked = (item) => extras.includes(item) && !isUnavailable(item);
  const sumAmounts = (items) =>
    items.reduce((sum, item) => sum + getAmount(item), 0);
  const { [backgroundAddOnGroup.title]: background, ...otherChoices } = choices;
  const addOnItems = [
    ...Object.values(otherChoices),
    ...extras.filter(isPicked),
  ];
  const backgroundPrice = getAmount(background);
  const addOnsPrice = sumAmounts(addOnItems);
  const hasUnpriced = [background, ...addOnItems].some(
    (item) =>
      item && (estimate.addOns[item] === undefined || getPrice(item)?.custom),
  );

  function getLineValue(item) {
    if (estimate.addOns[item] === undefined || getPrice(item)?.custom) {
      return "On request";
    }
    return formatEuros(getAmount(item));
  }

  function resetOptions() {
    setFinish(estimate.defaultFinish);
    setChoices(initialChoices());
    setExtras([]);
    setVariants({});
    setPackIndex(0);
    setType(estimate.types?.[0].label);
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
      <CommissionLayout name={name}>
        <div className="commission-config-heading">
          <h3 className="commission-config-title">Make it yours</h3>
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
        <AddOnGroup
          icon={artFinishIcon}
          listClassName="commission-options commission-finish-options"
          title="Art Finish"
        >
          {Object.entries(estimate.finishes).map(([item, price]) => (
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
                const options = estimate.addOns[item]?.options;
                const checked = group.single
                  ? choices[group.title] === item
                  : isPicked(item);
                const unavailable = isUnavailable(item);

                return (
                  <EstimateOption
                    checked={checked}
                    className={!group.single ? "commission-option--check" : ""}
                    description={getAddOnDescription(name, item)}
                    disabled={unavailable}
                    key={item}
                    label={item}
                    name={group.title}
                    onChange={() =>
                      group.single ? choose(item) : toggleExtra(item)
                    }
                    price={
                      unavailable ? "Colour finishes only" : getPriceLabel(item)
                    }
                    type={group.single ? "radio" : "checkbox"}
                  >
                    {options && checked && (
                      <AddOnVariants
                        basePrice={basePrice}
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
            </AddOnGroup>
          );
        })}

        {estimate.terms && (
          <div className="commission-terms">
            {estimate.terms.map((term) => (
              <p key={term}>{term}</p>
            ))}
          </div>
        )}
      </CommissionLayout>

      <footer className="commission-estimate-bar">
        <div className="commission-estimate-bar-main">
          <div>
            <p className="commission-modal-label">Estimated starting price</p>
            <p
              aria-atomic="true"
              aria-live="polite"
              className="commission-estimate-amount"
            >
              {pack?.custom
                ? "Custom Quote"
                : formatEuros(startingPrice + backgroundPrice + addOnsPrice)}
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
        {hasUnpriced && (
          <p className="commission-unpriced-note">
            Plus selected extras priced on request.
          </p>
        )}
        <div
          className="commission-breakdown"
          hidden={!breakdownOpened}
          id={breakdownId}
        >
          <dl className="commission-estimate-lines">
            <div>
              <dt>
                {pack && `${pack.label} · `}
                {pack?.chooseQuantity && `${packCount} ${estimate.unit}s · `}
                {type && `${type} · `}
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
                  {estimate.addOns[item]?.options &&
                    ` · ${getPrice(item).label}`}
                  {estimate.addOns[item]?.perUnit &&
                    ` · ${unitCount} × €${estimate.addOns[item].amount}`}
                </dt>
                <dd>{getLineValue(item)}</dd>
              </div>
            ))}
          </dl>
          <p className="commission-addon-note">{estimate.note}</p>
        </div>
        <p className="commission-estimate-disclaimer">
          Final quote confirmed before payment.
        </p>
      </footer>
    </>
  );
}

function CommissionOptions({ name }) {
  const groups = commissionAddOnGroups[name];
  const estimate = commissionEstimates[name];

  if (estimate) {
    return (
      <CommissionEstimate
        estimate={estimate}
        groups={groups}
        key={name}
        name={name}
      />
    );
  }

  return (
    <>
      <CommissionLayout name={name}>
        <CommissionPrice price={commissionPrices[name]} />
        {groups ? (
          <GroupedAddOns groups={groups} name={name} />
        ) : (
          <CommissionList title="Optional add-ons" />
        )}
      </CommissionLayout>
      {commissionPrices[name] && (
        <footer className="commission-estimate-bar">
          <p className="commission-modal-label">Base pricing</p>
          <p className="commission-estimate-amount">
            {commissionPrices[name].summary}
          </p>
          <p className="commission-estimate-disclaimer">
            Final quote confirmed before payment.
          </p>
        </footer>
      )}
    </>
  );
}

function CommissionPrice({ price }) {
  if (!price) return null;

  return (
    <>
      <h3 className="commission-modal-label commission-modal-label--spaced">
        Price
      </h3>
      <p className="commission-price-summary">{price.summary}</p>
    </>
  );
}

function CommissionLayout({ name, children }) {
  return (
    <Modal.Body>
      <div className="commission-modal-grid">
        <aside className="commission-overview" aria-label={`${name} details`}>
          <div className="commission-carousel">
            <span aria-hidden="true" className="art-gallery-ornament">
              ✧
            </span>
            <div>
              <p>Examples coming soon</p>
              <span>A little space for future artwork</span>
            </div>
          </div>
          <div className="commission-included">
            <CommissionList
              lines={commissionIncludes[name]}
              title="What's included"
            />
          </div>
          <details className="commission-more-details">
            <summary>
              More details <span aria-hidden="true">+</span>
            </summary>
            <Text className="commission-modal-description" component="p">
              {commissionDetails[name] ?? commissionDescriptions[name]}
            </Text>
          </details>
        </aside>
        <section
          className="commission-configuration"
          aria-label={`${name} options`}
        >
          {children}
        </section>
      </div>
    </Modal.Body>
  );
}

function CommissionModal({ name, opened, onClose }) {
  const category = commissionTypes.find(
    (type) => type.available.includes(name) || type.later.includes(name),
  )?.title;
  return (
    <Modal.Root
      centered
      classNames={{
        content: "commission-modal",
        header: "commission-modal-header",
        body: "commission-modal-body",
        title: "commission-modal-title",
        close: "commission-modal-close",
      }}
      onClose={onClose}
      opened={opened}
      size={960}
    >
      <Modal.Overlay backgroundOpacity={0.7} blur={3} />
      <Modal.Content>
        <Modal.Header>
          <div className="commission-modal-heading">
            <Modal.Title>
              <span className="commission-modal-category">{category}</span>{" "}
              {name}
            </Modal.Title>
            <p className="commission-modal-intro">
              {commissionDescriptions[name]}
            </p>
          </div>
          <Modal.CloseButton aria-label="Close" data-autofocus />
        </Modal.Header>
        <CommissionOptions key={name} name={name} />
      </Modal.Content>
    </Modal.Root>
  );
}

function CommissionType({ type, onSelect }) {
  return (
    <li className="commission-type">
      <h3 className="commission-type-title">{type.title}</h3>
      {type.available.length > 0 && (
        <ul className="commission-items">
          {type.available.map((item) => (
            <CommissionItem key={item} name={item} onSelect={onSelect} />
          ))}
        </ul>
      )}
      <p className="commission-later-label">Coming later</p>
      <ul className="commission-items">
        {type.later.map((item) => (
          <CommissionItem key={item} later name={item} onSelect={onSelect} />
        ))}
      </ul>
    </li>
  );
}

function CommissionsInfo() {
  // The name is kept after closing so the text stays during the exit transition.
  const [selected, setSelected] = useState(null);
  const [opened, setOpened] = useState(false);

  function openItem(name) {
    setSelected(name);
    setOpened(true);
  }

  return (
    <section aria-labelledby="commissions-title" className="art-portfolio">
      <div className="section-header">
        <div className="section-header-top">
          <span aria-hidden="true" className="section-rune">
            ◇
          </span>
          <h1 className="section-title" id="commissions-title">
            Commissions
          </h1>
          <div className="section-line" />
        </div>
        <p className="section-subtitle">Custom artwork requests</p>
      </div>

      <div className="art-gallery-empty">
        <span aria-hidden="true" className="art-gallery-ornament">
          ✧
        </span>
        <h2>Coming soon</h2>
        <Text component="p">
          This tab is a work in progress for the next few weeks. Commissions
          will come to the website once it is done. For now, they will be on
          Ko-fi, opening around mid-December.
        </Text>
        <Anchor
          className="art-gallery-link"
          href="https://ko-fi.com/bloderyn"
          rel="noopener noreferrer"
          target="_blank"
          underline="never"
        >
          Visit my Ko-fi <span aria-hidden="true">↗</span>
        </Anchor>
        <Anchor
          className="art-gallery-link"
          href="https://discord.gg/EYCjykdHks"
          rel="noopener noreferrer"
          target="_blank"
          underline="never"
        >
          Commission updates and news on Discord&nbsp;
          <span aria-hidden="true">↗</span>
        </Anchor>
      </div>

      <h2 className="commission-types-heading" id="commission-types-title">
        What will come in my commissions
      </h2>
      <p className="commission-types-hint">Select an item for more details</p>
      <ul aria-labelledby="commission-types-title" className="commission-types">
        {commissionTypes.map((type) => (
          <CommissionType key={type.title} onSelect={openItem} type={type} />
        ))}
      </ul>

      <CommissionModal
        name={selected}
        onClose={() => setOpened(false)}
        opened={opened}
      />
    </section>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [navRoot, setNavRoot] = useState(null);
  const navTabs = useRef({});
  const [indicatorMoving, setIndicatorMoving] = useState(false);

  const setNavTab = (value) => (node) => {
    navTabs.current[value] = node;
  };

  useEffect(() => initializeEffects(), []);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  function selectTab(value) {
    if (value === activeTab) return;
    const { pathname, search } = window.location;
    const hash = value === "home" ? "" : `#${value}`;
    window.history.pushState(null, "", `${pathname}${search}${hash}`);
    setActiveTab(value);
  }

  return (
    <div className="page">
      <canvas id="particles" />

      <Tabs
        className="site-tabs"
        keepMounted={false}
        onChange={selectTab}
        value={activeTab}
      >
        <header className="site-header">
          <span className="site-brand">BLODERYN</span>
          <Tabs.List
            aria-label="Main navigation"
            className="site-nav"
            ref={setNavRoot}
          >
            <FloatingIndicator
              className="site-nav-indicator"
              mod={{ moving: indicatorMoving }}
              onTransitionEnd={() => setIndicatorMoving(false)}
              onTransitionStart={() => setIndicatorMoving(true)}
              parent={navRoot}
              target={navTabs.current[activeTab]}
              transitionDuration={550}
            />
            <Tabs.Tab
              className="site-nav-tab"
              ref={setNavTab("home")}
              value="home"
            >
              Home
            </Tabs.Tab>
            <Tabs.Tab
              className="site-nav-tab"
              ref={setNavTab("portfolio")}
              value="portfolio"
            >
              Portfolio
            </Tabs.Tab>
            <Tabs.Tab
              className="site-nav-tab"
              ref={setNavTab("commissions")}
              value="commissions"
            >
              Commissions
            </Tabs.Tab>
          </Tabs.List>
        </header>

        <main className="content">
          <Tabs.Panel className="site-tab-panel" value="home">
            <div className="home-content">
              <header className="hero">
                <div className="avatar-frame" ref={attachAvatarTilt}>
                  <svg
                    aria-hidden="true"
                    className="avatar-ring-svg"
                    viewBox="0 0 220 220"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle className="ring-track" cx="110" cy="110" r="102" />
                    <circle className="ring-moving" cx="110" cy="110" r="102" />
                    {[
                      [110, 8],
                      [198, 59],
                      [198, 161],
                      [110, 212],
                      [22, 161],
                      [22, 59],
                    ].map(([cx, cy]) => (
                      <circle
                        className="ring-dot"
                        cx={cx}
                        cy={cy}
                        key={`${cx}-${cy}`}
                        r="3"
                      />
                    ))}
                  </svg>
                  <div className="avatar-wrapper">
                    <div className="avatar-img-wrap">
                      <img
                        alt="Bloderyn"
                        className="avatar-img"
                        src={avatarImage}
                      />
                    </div>
                    <div aria-hidden="true" className="avatar-inner-glow" />
                  </div>
                </div>

                <div className="title-block">
                  <span aria-hidden="true" className="title-ornament">
                    ✦
                  </span>
                  <h1 className="title">BLODERYN</h1>
                  <div className="subtitle-row">
                    <span className="divider-line divider-left" />
                    <span className="subtitle">
                      Archivist of the Forbidden &amp; Digital
                    </span>
                    <span className="divider-line divider-right" />
                  </div>
                  <Text className="hero-intro" component="p">
                    Digital art, character design, and dark fantasy.
                  </Text>
                  <nav aria-label="Featured links" className="hero-actions">
                    <Button
                      className="hero-action hero-action--primary"
                      component="a"
                      href="https://bloderyn.artstation.com/"
                      rel="noopener noreferrer"
                      target="_blank"
                      variant="filled"
                    >
                      Explore my art <span aria-hidden="true">↗</span>
                    </Button>
                    <Button
                      className="hero-action hero-action--secondary"
                      onClick={() => selectTab("commissions")}
                      variant="default"
                    >
                      Commission info
                    </Button>
                  </nav>
                  <Text className="hero-note" component="p">
                    Commissions open around mid-December
                  </Text>
                </div>
              </header>

              <div className="links-container">
                {sections.map((section) => (
                  <LinkSection key={section.title} section={section} />
                ))}
              </div>
            </div>
          </Tabs.Panel>

          <Tabs.Panel className="site-tab-panel" value="portfolio">
            <ArtPortfolio />
          </Tabs.Panel>

          <Tabs.Panel className="site-tab-panel" value="commissions">
            <CommissionsInfo />
          </Tabs.Panel>

          <footer className="footer">
            <div aria-hidden="true" className="footer-divider">
              <div className="footer-line-wide" />
              <div className="footer-line-center" />
            </div>
            <div className="footer-inner">
              <p className="footer-copy">
                &copy; 2026 Blod Coven &mdash; All rites reserved
              </p>
              <p className="footer-note">
                Work in progress &mdash; new sections coming soon
              </p>
            </div>
          </footer>
        </main>
      </Tabs>
    </div>
  );
}
