import {
  Anchor,
  Button,
  FloatingIndicator,
  Modal,
  Tabs,
  Text,
  Tooltip,
  VisuallyHidden,
} from "@mantine/core";
import { useEffect, useId, useRef, useState } from "react";
import CommissionDisclosure, {
  CommissionCollapse,
} from "./CommissionDisclosure.jsx";
import CommissionNavigation from "./CommissionNavigation.jsx";
import {
  attachAvatarTilt,
  attachCommissionReveals,
  initializeEffects,
} from "./effects.js";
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
        badge: "Opens early January",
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
      name: "Simple Scene",
      description:
        "A simplified but recognisable environment with a cohesive atmosphere.",
    },
    {
      name: "Moderately Detailed Scene",
      description:
        "An environment featuring several distinct elements and additional depth.",
    },
    {
      name: "Detailed Scene",
      description:
        "A developed environment with detailed scenery and perspective.",
    },
    {
      name: "Highly Detailed Scene",
      description: "Elaborate architecture, interiors or natural environments.",
    },
    {
      name: "Very Complex Scene",
      description:
        "Extensive environmental details, intricate structures or multiple depth layers.",
    },
    {
      name: "Exceptional Scene",
      description:
        "Large-scale environments or exceptionally intricate compositions.",
    },
    {
      name: "Complex Perspective",
      description:
        "Additional fees for compositions requiring advanced perspective or challenging viewing angles. Conventional angles are included.",
    },
    {
      name: "Dynamic Action & Interaction",
      description:
        "Additional fees for elaborate action sequences or complex physical interactions between characters and their surroundings. Natural poses and ordinary interactions are included.",
    },
    {
      name: "Additional Headshot Characters",
      description:
        "Include additional characters framed as headshots within the same scene. Each one is priced at 90% of the Headshot rate for your art finish.",
    },
    {
      name: "Additional Half-body Characters",
      description:
        "Include additional half-body characters within the same scene. Each one is priced at 90% of the Half-body rate for your art finish.",
    },
    {
      name: "Additional Full-body Characters",
      description:
        "Include additional full-body characters within the same scene. Each one is priced at 90% of the Full-body rate for your art finish.",
    },
    {
      name: "Background Characters & Crowds",
      description:
        "Include simplified secondary figures to bring your environment to life. Indistinct background silhouettes are included. For detailed main characters, choose additional characters instead.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for particularly elaborate character designs requiring significant additional drawing time. Ordinary clothing, hairstyles and fantasy features are included.",
    },
    {
      name: "Wings & Additional Appendages",
      description:
        "Include elaborate wings or additional anatomical features requiring substantial drawing work. Simple horns, tails, ears and minor appendages are included. Not combined with Complex Character Design when the wings are the only reason for the complexity.",
    },
    {
      name: "Detailed Accessories",
      description:
        "Include elaborate character accessories that require additional illustration work. Ordinary jewellery and clothing accessories are included.",
    },
    {
      name: "Weapons & Props",
      description:
        "Include weapons, magical artefacts or significant objects within your illustration. Small objects and ordinary environmental accessories are included.",
    },
    {
      name: "Pet or Familiar",
      description:
        "Include an animal companion or magical familiar within the illustrated scene.",
    },
    {
      name: "Mounts & Large Creatures",
      description:
        "Include a rideable creature or large animal interacting with your character.",
    },
    {
      name: "Advanced Lighting",
      description:
        "Enhance your illustration with particularly elaborate lighting arrangements. Cohesive lighting appropriate to the scene and your art finish is included.",
    },
    {
      name: "Magic & Special Effects",
      description:
        "Enhance your scene with additional magical or supernatural effects. Small sparks, glowing eyes and minor particles are included.",
    },
    {
      name: "Weather & Atmospheric Effects",
      description:
        "Include elaborate environmental effects that contribute to the atmosphere of your scene. Ordinary haze or simple fog is included.",
    },
    {
      name: "Decorative Frame",
      description:
        "Surround your illustration with a custom decorative or ornamental frame.",
    },
    {
      name: "Alternative Colour Palette",
      description:
        "Receive an additional version of your illustration featuring a different colour scheme while retaining the original composition.",
    },
    {
      name: "Alternative Lighting & Atmosphere",
      description:
        "Receive an additional version of your illustration featuring a different atmosphere or lighting arrangement.",
    },
    {
      name: "Alternative Composition",
      description:
        "Receive an alternative interpretation of the original scene with substantial changes to the composition.",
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
      name: "Additional Expression Set",
      description:
        "Receive additional facial expression sets for your PNGTuber, including the corresponding reactive states.",
    },
    {
      name: "Expression Pack",
      description:
        "Save on several standard expression sets, each with all four reactive states.",
    },
    {
      name: "Additional Mouth & Eye States",
      description:
        "Add extra facial states beyond the four standard reactive images, for compatible PNGTuber software. Best for software that accepts additional states.",
    },
    {
      name: "Special Reaction",
      description:
        "Receive additional reaction artwork for use during streams or videos. A one-off reaction, such as surprise or embarrassment, doesn't need four reactive states.",
    },
    {
      name: "Alternative Pose",
      description:
        "Receive an additional four-state version of your PNGTuber featuring a different pose.",
    },
    {
      name: "Alternative Outfit",
      description:
        "Receive an additional version of your PNGTuber featuring different clothing, including all four standard reactive states.",
    },
    {
      name: "Alternative Hairstyle",
      description:
        "Receive an additional four-state version of your PNGTuber featuring a different hairstyle.",
    },
    {
      name: "Alternative Colour Palette",
      description:
        "Receive an additional version of your PNGTuber featuring an alternative colour scheme across all four standard states.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for particularly elaborate character designs requiring more drawing time. Standard designs and ordinary fantasy features are included.",
    },
    {
      name: "Accessories & Props",
      description:
        "Receive separate transparent PNG assets designed to complement your PNGTuber.",
    },
    {
      name: "Optional Clothing Assets",
      description:
        "Receive separate clothing assets aligned with your existing PNGTuber model.",
    },
    {
      name: "Pet or Familiar",
      description:
        "Include a separate animal companion or magical familiar designed to accompany your PNGTuber.",
    },
    {
      name: "Mascot",
      description:
        "Receive a separate mascot designed to complement your PNGTuber's visual identity.",
    },
    {
      name: "Companion Reactive States",
      description:
        "Add reactive facial states to a commissioned companion or mascot. Choose a companion first, as its price is added before these extras.",
    },
    {
      name: "Magic & Special Effects",
      description:
        "Enhance your PNGTuber with additional magical or decorative visual effects. Small highlights and simple decorative details are included.",
    },
    {
      name: "Separate Effect Assets",
      description:
        "Receive independent transparent PNG effects for use with compatible software.",
    },
  ],
  "Reference sheet": [
    {
      name: "Back View",
      description: "A full-body view showing the character from behind.",
    },
    { name: "Side View", description: "A full-body profile view." },
    {
      name: "Three-Quarter View",
      description: "An additional angled view of the character.",
    },
    {
      name: "Complete Turnaround",
      description:
        "Front, back, side and three-quarter views. No need to add those views individually.",
    },
    {
      name: "Additional Custom View",
      description: "An additional angle or specialised reference view.",
    },
    {
      name: "Complex Character Design",
      description:
        "Additional fees for character designs requiring significantly more detail than a standard reference sheet. Ordinary clothing, hairstyles and fantasy features are included.",
    },
    {
      name: "Original Character Design",
      description:
        "Develop a new character design or refine an existing concept before creating the reference sheet. A character with clear visual references is included.",
    },
    {
      name: "Facial Expression Studies",
      description:
        "Receive additional head studies showcasing your character's facial expressions.",
    },
    {
      name: "Head Views",
      description:
        "Receive additional head studies showing your character's facial structure from different angles.",
    },
    {
      name: "Detailed Character Portrait",
      description:
        "Include a polished portrait of your character alongside the main reference views.",
    },
    {
      name: "Alternative Outfit",
      description:
        "Receive an additional full-body front view of your character wearing a different existing outfit.",
    },
    {
      name: "Alternative Hairstyle",
      description:
        "Receive an additional head study showcasing your character with a different hairstyle.",
    },
    {
      name: "Alternative Colour Palette",
      description:
        "Receive additional versions of your character featuring different colour schemes. Available for colour finishes only.",
    },
    {
      name: "Alternative Character Form",
      description:
        "Receive an additional full-body reference of your character in an alternative form or transformation.",
    },
    {
      name: "Body Reference",
      description:
        "Receive an additional simplified body reference showcasing your character's anatomy, proportions and physical characteristics, including markings usually hidden by clothing.",
    },
    {
      name: "Anatomical Detail Close-ups",
      description:
        "Receive enlarged reference drawings of your character's distinctive physical features, such as eyes, ears, horns, fangs, claws, hands, wings or tails.",
    },
    {
      name: "Markings & Tattoos",
      description:
        "Receive separate reference drawings documenting your character's existing markings, tattoos or scars.",
    },
    {
      name: "Clothing Layer Breakdown",
      description:
        "Receive separate reference illustrations showing the different layers of your character's existing outfit.",
    },
    {
      name: "Accessory Close-ups",
      description:
        "Receive enlarged reference illustrations of your character's existing accessories.",
    },
    {
      name: "Weapon & Equipment Reference",
      description:
        "Receive a standalone reference illustration of your character's existing weapon or equipment.",
    },
    {
      name: "Pet or Familiar Reference",
      description:
        "Include a standalone reference illustration of your character's existing animal companion or familiar.",
    },
    {
      name: "Custom Sheet Layout",
      description:
        "Personalise the visual presentation of your character reference sheet. A clean, organised layout is included.",
    },
    {
      name: "Reference Annotations",
      description:
        "Receive additional written annotations highlighting important character features. A character name and simple labels are included.",
    },
    {
      name: "Additional Reference Page",
      description:
        "Receive an additional reference page featuring previously commissioned illustrations and details.",
    },
  ],
  "Outfit design": [
    {
      name: "Back View",
      description: "An additional view showing the back of the outfit.",
    },
    {
      name: "Side View",
      description:
        "An additional profile view showing the outfit's silhouette.",
    },
    {
      name: "Three-Quarter View",
      description: "An additional angled view of the outfit.",
    },
    {
      name: "Complete Turnaround",
      description:
        "Back, side and three-quarter views in addition to the front view. No need to add those views individually.",
    },
    {
      name: "Additional Outfit Concept",
      description:
        "Receive an additional original outfit concept designed for the same character. Minor adjustments made during the included revisions are not charged as new concepts.",
    },
    {
      name: "Alternative Colour Palette",
      description:
        "Receive additional versions of your commissioned outfit featuring different colour schemes. Available for colour finishes only.",
    },
    {
      name: "Seasonal Outfit Variation",
      description:
        "Receive a variation of your outfit adapted to a different season or climate.",
    },
    {
      name: "Alternative Clothing Pieces",
      description:
        "Receive alternative versions of individual clothing pieces without redesigning the entire outfit.",
    },
    {
      name: "Outfit Complexity",
      description:
        "Additional fees for outfit designs requiring significantly more research, detail and construction work. Simple clothing, ordinary accessories and standard materials are included.",
    },
    {
      name: "Jewellery Design",
      description:
        "Receive a separate jewellery design tailored to your character's outfit.",
    },
    {
      name: "Headpiece Design",
      description:
        "Receive an original headpiece designed to complement your outfit.",
    },
    {
      name: "Footwear Design",
      description:
        "Receive a standalone footwear concept matching your character's outfit.",
    },
    {
      name: "Weapon Design",
      description:
        "Receive an original weapon concept designed to complement your character's aesthetic.",
    },
    {
      name: "Bag & Equipment Design",
      description:
        "Receive a separate design for your character's bag, equipment or personal belongings.",
    },
    {
      name: "Hairstyle Design",
      description:
        "Receive an original hairstyle concept designed to complement the commissioned outfit.",
    },
    {
      name: "Clothing Layer Breakdown",
      description:
        "Receive separate illustrations showing how the different layers of your outfit are constructed and worn.",
    },
    {
      name: "Material & Fabric Details",
      description:
        "Receive additional illustrated close-ups showcasing the materials and fabrics used in your outfit.",
    },
    {
      name: "Pattern & Embroidery Design",
      description:
        "Receive an original decorative pattern, embroidery design or ornamental motif.",
    },
    {
      name: "Armour Detail Close-ups",
      description:
        "Receive additional close-up illustrations of specific armour components.",
    },
    {
      name: "Accessory Close-ups",
      description:
        "Receive additional close-up illustrations of accessories already featured in your commissioned outfit. To invent a new accessory, choose its design instead.",
    },
    {
      name: "Presentation Layout",
      description:
        "Receive your commissioned artwork in a personalised presentation layout. A simple, clean layout is included.",
    },
    {
      name: "Design Annotations",
      description:
        "Receive additional written annotations explaining specific outfit details. Simple names and labels are included.",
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
      title: "Scene Complexity",
      icon: backgroundAddOnGroup.icon,
      // Only one level can be chosen at a time
      single: true,
      description:
        "Choose the level of environmental detail and complexity for your illustration. A simple illustrated environment is included.",
      items: [
        "Simple Scene",
        "Moderately Detailed Scene",
        "Detailed Scene",
        "Highly Detailed Scene",
        "Very Complex Scene",
        "Exceptional Scene",
      ],
    },
    {
      title: "Composition & Perspective",
      icon: "M3 10h18v10H3zM3 10l1-5 17 1v4M9 5l3 5M15 6l3 4",
      description:
        "Your initial framing, pose and standard composition are included. Extra fees only apply to particular technical difficulties.",
      items: ["Complex Perspective", "Dynamic Action & Interaction"],
    },
    {
      title: "Characters",
      icon: peopleAddOnIcon,
      description:
        "Additional characters are priced from the Character Art rates for their framing, so you never pay twice for the scene, perspective or composition.",
      items: [
        "Additional Headshot Characters",
        "Additional Half-body Characters",
        "Additional Full-body Characters",
        "Background Characters & Crowds",
        "Complex Character Design",
        "Wings & Additional Appendages",
      ],
    },
    {
      title: "Props, Creatures & Companions",
      icon: propsAddOnIcon,
      description:
        "Objects already part of the scene's complexity are not charged separately.",
      items: [
        "Detailed Accessories",
        "Weapons & Props",
        "Pet or Familiar",
        "Mounts & Large Creatures",
      ],
    },
    {
      title: "Lighting & Visual Enhancements",
      icon: visualAddOnGroup.icon,
      description:
        "General lighting is already included, especially with Full Rendering. Extras are for effects that are genuinely harder to achieve.",
      items: [
        "Advanced Lighting",
        "Magic & Special Effects",
        "Weather & Atmospheric Effects",
        "Decorative Frame",
      ],
    },
    {
      title: "Alternative Scene Versions",
      icon: variationAddOnIcon,
      description:
        "Percentages are calculated from the price of your art finish, without the other variations you have ordered.",
      items: [
        "Alternative Colour Palette",
        "Alternative Lighting & Atmosphere",
        "Alternative Composition",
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
      title: "Expressions & Reactive States",
      icon: variationAddOnIcon,
      items: [
        "Additional Expression Set",
        "Expression Pack",
        "Additional Mouth & Eye States",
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
      title: "Optional Assets",
      icon: layersAddOnIcon,
      items: ["Accessories & Props", "Optional Clothing Assets"],
    },
    {
      title: "Companion Assets",
      icon: pawAddOnIcon,
      items: ["Pet or Familiar", "Mascot", "Companion Reactive States"],
    },
    {
      title: "Visual Enhancements",
      icon: visualAddOnGroup.icon,
      items: ["Magic & Special Effects", "Separate Effect Assets"],
    },
  ],
  "Reference sheet": [
    {
      title: "Character Views",
      icon: viewsAddOnIcon,
      description:
        "The main full-body front view is already included. Extra views show the same character, in the same outfit and with the same physical features.",
      items: [
        "Back View",
        "Side View",
        "Three-Quarter View",
        "Complete Turnaround",
        "Additional Custom View",
      ],
    },
    {
      title: "Complexity & Design",
      icon: "M4 20l1-5L16 4l4 4L9 19zM14 6l4 4",
      items: ["Complex Character Design", "Original Character Design"],
    },
    {
      title: "Expressions & Portraits",
      icon: variationAddOnIcon,
      items: [
        "Facial Expression Studies",
        "Head Views",
        "Detailed Character Portrait",
      ],
    },
    {
      title: "Alternative Versions",
      icon: characterAddOnIcon,
      description:
        "Document several appearances of the same character. A new outfit designed from scratch is available through the Outfit design commission.",
      items: [
        "Alternative Outfit",
        "Alternative Hairstyle",
        "Alternative Colour Palette",
        "Alternative Character Form",
      ],
    },
    {
      title: "Anatomy & Detail Studies",
      icon: layersAddOnIcon,
      items: [
        "Body Reference",
        "Anatomical Detail Close-ups",
        "Markings & Tattoos",
        "Clothing Layer Breakdown",
      ],
    },
    {
      title: "Accessories & Companions",
      icon: propsAddOnIcon,
      items: [
        "Accessory Close-ups",
        "Weapon & Equipment Reference",
        "Pet or Familiar Reference",
      ],
    },
    {
      title: "Presentation Options",
      icon: sheetAddOnIcon,
      items: [
        "Custom Sheet Layout",
        "Reference Annotations",
        "Additional Reference Page",
      ],
    },
  ],
  "Outfit design": [
    {
      title: "Outfit Views",
      icon: viewsAddOnIcon,
      description: "The main full-body front view is already included.",
      items: [
        "Back View",
        "Side View",
        "Three-Quarter View",
        "Complete Turnaround",
      ],
    },
    {
      title: "Design Variations",
      icon: outfitAddOnIcon,
      items: [
        "Additional Outfit Concept",
        "Alternative Colour Palette",
        "Seasonal Outfit Variation",
        "Alternative Clothing Pieces",
        "Outfit Complexity",
      ],
    },
    {
      title: "Accessories & Equipment",
      description:
        "Ordinary accessories are already part of your outfit. These are original designs for additional pieces, delivered as individual illustrations.",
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
      description:
        "Views and extra illustrations are not included in the price of a layout.",
      icon: sheetAddOnIcon,
      items: ["Presentation Layout", "Design Annotations"],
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
  "Additional Expression": "An alternative facial expression.",
  "Alternative Hairstyle": "An additional version with a different hairstyle.",
  "Alternative Outfit": "An additional version featuring a different outfit.",
  "Complex Character Design":
    "Intricate character features, clothing, or accessories.",
  "Detailed Accessories":
    "Elaborate jewellery, headpieces, or decorative accessories.",
  "Decorative Frame": "A custom ornamental border around the artwork.",
  "Decorative Outline": "A stylised outline around the artwork.",
  "Decorative Elements": "Small details such as symbols, ornaments, or shapes.",
  "Magic & Special Effects": "Magical effects, glowing elements, or particles.",
  "Miniature Weapons": "Tiny versions of your character's weapons.",
  "Miniature Mount": "A small, cute version of a mount or rideable creature.",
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
  PNGTuber: { summary: "€60–200" },
  "Reference sheet": { summary: "€80–130" },
  "Outfit design": { summary: "€45–120" },
  "Full illustration": { summary: "€100–150" },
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

// Usage licences. Personal and non-commercial use is always included; content
// creator use costs 30% of the base price unless the commission already covers
// it, and commercial use costs 100%. Merchandise starts at 200%, while
// exclusive licences and copyright transfers are always a custom quote.
const licenceTiers = [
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

const usageGroupTitle = "Usage Rights";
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

// What commissions cover, shown on the page and in every pop-up
const drawingScopeNote =
  "If you’re unsure whether your idea is something I can draw, feel free to contact me before ordering. I reserve the right to decline a request that I’m not comfortable with or that doesn’t fit my style.";

const drawingScope = {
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

const commissionPhases = [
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

const productionNote =
  "Changes requested after you approve a stage may require an additional fee or may not be possible. Corrections needed because of a mistake on my part won’t count as a revision.";

const termsOfService = [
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

const commissionPolicyGroups = [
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
const generalTerms = [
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

const commissionModalPolicyGroups = [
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

// FAQ estimates: type, cel-shaded, fully rendered
const turnaroundTimes = [
  ["Headshot", "3–7 days", "6–12 days"],
  ["Half-body", "5–15 days", "12–20 days"],
  ["Avatar", "2–7 days", "5–10 days"],
  ["Stickers", "2–7 days", "5–10 days"],
];

const tabs = ["home", "portfolio", "commissions"];

const commissionAvailability = {
  status: "Opening soon",
  expected: "Early January",
};

const commissionSections = [
  { id: "commission-types-title", label: "Explore commissions" },
  { id: "commission-scope-title", label: "What I draw" },
  { id: "commission-stages-title", label: "How it works" },
  { id: "commission-tos-title", label: "Terms of Service" },
  { id: "commission-faq-title", label: "FAQ" },
  { id: "commission-upcoming-title", label: "Coming later" },
];

function getTabFromHash() {
  const hash = window.location.hash.slice(1);
  if (
    hash === "commission-status" ||
    commissionSections.some((section) => section.id === hash)
  ) {
    return "commissions";
  }
  return tabs.includes(hash) ? hash : "home";
}

// A commission's own page keeps the chosen options in its address, so they
// survive a new tab or a reload and can be sent to someone else
function getCommissionUrl(name, draft) {
  const url = new URL(window.location.href);
  url.searchParams.set("commission", name);
  if (draft) url.searchParams.set("options", JSON.stringify(draft));
  else url.searchParams.delete("options");
  url.hash = "commissions";
  return url.href;
}

function getPageCommission() {
  const name = new URLSearchParams(window.location.search).get("commission");
  const known = commissionTypes.some(
    (type) => type.available.includes(name) || type.later.includes(name),
  );
  return known ? name : null;
}

// Links can be edited or outlive a price list, so only choices that still
// exist are restored
function readLinkedDraft(name) {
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

function CommissionItem({ name, category, later, onSelect }) {
  const from = later ? undefined : commissionPrices[name]?.from;
  const id = useId();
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
          <span className="commission-card-visual">Images coming soon</span>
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

// Gives add-ons priced by character format or art finish the amount that
// applies to the current choice
function resolveAmounts(addOns, format, finish) {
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

function CommissionEstimate({ name, groups, estimate, drafts, pageMode }) {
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

// Keep the essentials visible and let clients open the policy topic they need.
function CommissionTerms({ keyTerms, terms }) {
  const [policiesOpen, setPoliciesOpen] = useState(false);
  const policiesId = useId();

  return (
    <>
      {keyTerms && (
        <div className="commission-terms">
          <h3 className="commission-modal-label commission-terms-heading">
            Good to know
          </h3>
          <ul className="commission-terms-highlights">
            {keyTerms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      )}
      <section className="commission-general-terms" data-open={policiesOpen}>
        <button
          type="button"
          className="commission-general-terms-toggle"
          aria-expanded={policiesOpen}
          aria-controls={policiesId}
          onClick={() => setPoliciesOpen((open) => !open)}
        >
          <span className="commission-modal-label commission-terms-heading">
            Full terms and policies
          </span>
          <span className="commission-terms-toggle" aria-hidden="true">
            +
          </span>
        </button>
        <CommissionCollapse open={policiesOpen} id={policiesId}>
          <div className="commission-terms-topics">
            {terms?.length > 0 && (
              <CommissionPolicyTopic title="This commission">
                <ul className="commission-terms-list">
                  {terms.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
              </CommissionPolicyTopic>
            )}
            {commissionModalPolicyGroups.map((group) => (
              <CommissionPolicyTopic key={group.title} title={group.title}>
                {group.sections.map((title) => {
                  const section = generalTerms.find(
                    (item) => item.title === title,
                  );
                  return (
                    <section className="commission-terms-section" key={title}>
                      {group.sections.length > 1 && (
                        <h4>
                          {title === "Terms of Service"
                            ? "Before you proceed"
                            : title}
                        </h4>
                      )}
                      {section.steps && (
                        <ol className="commission-terms-timeline">
                          {section.steps.map((step) => (
                            <li key={step.title}>
                              <strong>{step.title}</strong>
                              <p>{step.text}</p>
                            </li>
                          ))}
                        </ol>
                      )}
                      <ul className="commission-terms-list">
                        {section.paragraphs.map((paragraph) => (
                          <li key={paragraph}>{paragraph}</li>
                        ))}
                      </ul>
                      {section.licences && (
                        <div className="commission-licences">
                          {section.licences.map((licence) => (
                            <CommissionPolicyTopic
                              key={licence.name}
                              title={licence.name}
                              price={licence.price}
                            >
                              <p>{licence.summary}</p>
                              {licence.uses.length > 0 && (
                                <ul className="commission-terms-list">
                                  {licence.uses.map((use) => (
                                    <li key={use}>{use}</li>
                                  ))}
                                </ul>
                              )}
                              {licence.note && <p>{licence.note}</p>}
                            </CommissionPolicyTopic>
                          ))}
                        </div>
                      )}
                    </section>
                  );
                })}
                {termsOfService
                  .filter((item) => group.labels.includes(item.label))
                  .map((item) => (
                    <section
                      className="commission-terms-section"
                      key={item.label}
                    >
                      <h4>{item.label}</h4>
                      <p>{item.text}</p>
                    </section>
                  ))}
              </CommissionPolicyTopic>
            ))}
          </div>
        </CommissionCollapse>
      </section>
    </>
  );
}

function CommissionPolicyTopic({ title, price, children }) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const className = price ? "commission-licence" : "commission-terms-topic";

  return (
    <section className={className} data-open={expanded}>
      <button
        className={`${className}-toggle`}
        type="button"
        aria-expanded={expanded}
        aria-controls={contentId}
        onClick={() => setExpanded((open) => !open)}
      >
        <span className={price ? "commission-licence-name" : undefined}>
          {title}
        </span>
        {price && <span className="commission-licence-price">{price}</span>}
        <span className="commission-terms-toggle" aria-hidden="true">
          +
        </span>
      </button>
      <CommissionCollapse open={expanded} id={contentId}>
        <div className={`${className}-body`}>{children}</div>
      </CommissionCollapse>
    </section>
  );
}

function CommissionOptions({ name, drafts, pageMode = false }) {
  const groups = commissionAddOnGroups[name];
  const estimate = commissionEstimates[name];

  if (estimate) {
    return (
      <CommissionEstimate
        drafts={drafts}
        estimate={estimate}
        groups={groups}
        key={name}
        name={name}
        pageMode={pageMode}
      />
    );
  }

  return (
    <>
      <CommissionLayout name={name} pageMode={pageMode}>
        <CommissionPrice price={commissionPrices[name]} />
        {groups ? (
          <GroupedAddOns groups={groups} name={name} />
        ) : (
          <CommissionList title="Optional add-ons" />
        )}
        <CommissionTerms />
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

function CommissionLayout({ name, children, pageMode = false }) {
  const [artworkOpen, setArtworkOpen] = useState(
    () => !window.matchMedia("(max-width: 900px)").matches,
  );

  const Body = pageMode ? "div" : Modal.Body;

  return (
    <Body className="commission-modal-body">
      <div className="commission-modal-grid">
        <CommissionDisclosure
          className="commission-overview"
          onOpenChange={setArtworkOpen}
          open={artworkOpen}
        >
          <summary className="commission-overview-toggle">
            <span className="commission-chapter">
              01 &middot; Artwork details
            </span>
            <span aria-hidden="true" className="commission-overview-state">
              {artworkOpen ? "Hide" : "Show"}
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m7 10 5 5 5-5" />
              </svg>
            </span>
          </summary>
          <div className="commission-overview-content">
            <div className="commission-carousel">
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
            <CommissionDisclosure className="commission-more-details">
              <summary>
                More details <span aria-hidden="true">+</span>
              </summary>
              <Text className="commission-modal-description" component="p">
                {commissionDetails[name] ?? commissionDescriptions[name]}
              </Text>
            </CommissionDisclosure>
          </div>
        </CommissionDisclosure>
        <section
          className="commission-configuration"
          aria-label={`${name} options`}
        >
          <p className="commission-chapter commission-config-chapter">
            02 &middot; Configuration
          </p>
          {children}
        </section>
      </div>
    </Body>
  );
}

function CommissionPage({ name, drafts, onBack }) {
  const folioNumber =
    commissionTypes
      .flatMap((type) => type.available)
      .concat(commissionTypes.flatMap((type) => type.later))
      .indexOf(name) + 1;
  const category = commissionTypes.find(
    (type) => type.available.includes(name) || type.later.includes(name),
  );
  const later = category?.later.includes(name);

  useEffect(() => {
    const siteTitle = document.title;
    document.title = `${name} commission · Bloderyn`;
    return () => {
      document.title = siteTitle;
    };
  }, [name]);

  return (
    <section className="commission-modal commission-page-detail">
      <header className="commission-modal-header commission-page-detail-header">
        <a
          className="commission-page-back"
          href={`${window.location.pathname}#commissions`}
          onClick={onBack}
        >
          All commissions &rarr;
        </a>
        <div className="commission-modal-heading">
          <span className="commission-modal-category">
            Folio {String(folioNumber).padStart(2, "0")} &middot;{" "}
            {category?.title}
          </span>
          <span className="commission-modal-title-row">
            <h1 className="commission-modal-title commission-page-detail-title">
              {name}
            </h1>
            {category && (
              <span
                className={`commission-modal-availability${later ? " commission-modal-availability--later" : ""}`}
              >
                {later ? "Coming later · Preview only" : "Planned for launch"}
              </span>
            )}
          </span>
          <p className="commission-modal-intro">
            {commissionDescriptions[name]}
          </p>
        </div>
      </header>
      <CommissionOptions drafts={drafts} key={name} name={name} pageMode />
    </section>
  );
}

function CommissionModal({ name, opened, onClose, drafts }) {
  const folioNumber =
    commissionTypes
      .flatMap((type) => type.available)
      .concat(commissionTypes.flatMap((type) => type.later))
      .indexOf(name) + 1;
  const category = commissionTypes.find(
    (type) => type.available.includes(name) || type.later.includes(name),
  );
  const later = category?.later.includes(name);
  // The pop-up doesn't re-render as options change, so the link is brought up
  // to date just before it is followed or copied
  const updateNewTabUrl = (event) => {
    event.currentTarget.href = getCommissionUrl(name, drafts.get(name));
  };
  return (
    <Modal.Root
      centered
      keepMounted
      classNames={{
        content: "commission-modal",
        header: "commission-modal-header",
        body: "commission-modal-body",
        title: "commission-modal-title",
        close: "commission-modal-close",
        overlay: "commission-modal-overlay",
      }}
      onClose={onClose}
      opened={opened}
      size={1100}
      xOffset={12}
    >
      <Modal.Overlay backgroundOpacity={0.7} blur={3} />
      <Modal.Content>
        <Modal.Header>
          <div className="commission-modal-heading">
            <Modal.Title>
              <span className="commission-modal-category">
                Folio {String(folioNumber).padStart(2, "0")} &middot;{" "}
                {category?.title}
              </span>
              <span className="commission-modal-title-row">
                <span>{name}</span>
                {category && (
                  <span
                    className={`commission-modal-availability${later ? " commission-modal-availability--later" : ""}`}
                  >
                    {later
                      ? "Coming later · Preview only"
                      : "Planned for launch"}
                  </span>
                )}
              </span>
            </Modal.Title>
            <p className="commission-modal-intro">
              {commissionDescriptions[name]}
            </p>
          </div>
          <div className="commission-modal-actions">
            <a
              className="commission-modal-new-tab"
              href={getCommissionUrl(name, drafts.get(name))}
              onClick={updateNewTabUrl}
              onContextMenu={updateNewTabUrl}
              onPointerDown={updateNewTabUrl}
              rel="noreferrer"
              target="_blank"
              title="Open in a new tab"
            >
              <VisuallyHidden>Open commission in a new tab</VisuallyHidden>
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M14 4h6v6M20 4l-9 9" />
                <path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
              </svg>
            </a>
            <Modal.CloseButton aria-label="Close" data-autofocus />
          </div>
        </Modal.Header>
        <CommissionOptions drafts={drafts} key={name} name={name} />
      </Modal.Content>
    </Modal.Root>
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

function CommissionCatalog({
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

function CommissionProcess() {
  const id = useId();

  return (
    <div className="commission-process-content">
      <ol className="commission-timeline">
        {commissionPhases.map((phase, index) => (
          <li className="commission-phase" key={phase.title}>
            <section
              aria-labelledby={`${id}-phase-${index}`}
              className="commission-phase-panel"
            >
              <header className="commission-phase-heading">
                <p className="commission-chapter">
                  Stage {["I", "II", "III"][index]} &middot; {phase.caption}
                </p>
                <h3 id={`${id}-phase-${index}`}>{phase.title}</h3>
              </header>
              <ol className="commission-phase-steps">
                {phase.steps.map((step) => (
                  <li className="commission-phase-step" key={step.title}>
                    <h4>{step.title}</h4>
                    {step.approval && (
                      <span className="commission-approval-label">
                        Your approval needed
                      </span>
                    )}
                    <p>{step.summary ?? step.text}</p>
                    {step.summary && (
                      <CommissionDisclosure className="commission-stage-details">
                        <summary>
                          {step.detailsLabel}
                          <span aria-hidden="true">+</span>
                        </summary>
                        <p>{step.text}</p>
                      </CommissionDisclosure>
                    )}
                  </li>
                ))}
              </ol>
              {index === commissionPhases.length - 1 && (
                <p className="commission-process-note">
                  <strong>Please note:</strong> {productionNote}
                </p>
              )}
            </section>
          </li>
        ))}
      </ol>
    </div>
  );
}

function CommissionPolicies() {
  return (
    <div className="commission-policies">
      <aside
        aria-label="Terms at a glance"
        className="commission-policy-overview"
      >
        <ul className="commission-policy-highlights">
          <li>
            <span>Payment</span>
            <strong>Before work begins</strong>
            <p>Full payment after your final quote is confirmed.</p>
          </li>
          <li>
            <span>Revisions</span>
            <strong>Up to 2 sketch revision rounds</strong>
            <p>Minor colour adjustments before rendering.</p>
          </li>
          <li>
            <span>Usage</span>
            <strong>Choose the right licence</strong>
            <p>
              Personal use is included; commercial rights are agreed before
              ordering.
            </p>
          </li>
        </ul>
      </aside>
      <div className="commission-policy-groups">
        {commissionPolicyGroups.map((group) => (
          <CommissionDisclosure
            className="commission-policy-group"
            key={group.title}
          >
            <summary>
              <span className="commission-policy-summary">
                <strong>{group.title}</strong>
                <span>{group.summary}</span>
              </span>
              <span aria-hidden="true" className="commission-policy-toggle">
                +
              </span>
            </summary>
            <div className="commission-policy-body">
              {termsOfService
                .filter((item) => group.labels.includes(item.label))
                .map((item) => (
                  <section key={item.label}>
                    <h3>{item.label}</h3>
                    <p>{item.text}</p>
                  </section>
                ))}
            </div>
          </CommissionDisclosure>
        ))}
      </div>
    </div>
  );
}

function CommissionSectionHeading({ id, chapter, label, title, description }) {
  return (
    <div className="commission-section-intro">
      <p className="commission-chapter">
        Chapter {chapter} &middot; {label}
      </p>
      <h2 id={id} tabIndex={-1}>
        {title}
      </h2>
      {description && (
        <p className="commissions-section-description">{description}</p>
      )}
    </div>
  );
}

function CommissionsInfo({ drafts }) {
  const [pageName, setPageName] = useState(getPageCommission);
  const [selected, setSelected] = useState(null);
  const [opened, setOpened] = useState(false);
  const [catalogFilter, setCatalogFilter] = useState("all");

  useEffect(() => {
    const onPopState = () => setPageName(getPageCommission());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Leaves a commission's page without reloading, so its options are kept
  function showCatalog(event) {
    // Modified clicks still open the link in a new tab or window
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    window.history.pushState(null, "", event.currentTarget.href);
    setPageName(null);
    window.scrollTo(0, 0);
  }

  if (pageName) {
    if (!drafts.has(pageName)) {
      const linked = readLinkedDraft(pageName);
      if (linked) drafts.set(pageName, linked);
    }
    return (
      <section className="commissions-page">
        <CommissionPage drafts={drafts} name={pageName} onBack={showCatalog} />
      </section>
    );
  }

  function openItem(name) {
    setSelected(name);
    setOpened(true);
  }

  return (
    <section
      aria-labelledby="commissions-title"
      className="commissions-page"
      ref={attachCommissionReveals}
    >
      <header className="commissions-intro">
        <div className="commissions-section-inner commissions-intro-grid">
          <div className="commissions-intro-copy">
            <p className="commissions-eyebrow">
              <span aria-hidden="true">&#9670;</span> Commissions &middot; Folio
              2026
            </p>
            <h1 id="commissions-title">Services &amp; pricing</h1>
            <p className="commissions-intro-description">
              Character art, expressive emotes, and custom creator assets.
              Explore the options and find the right fit for your next idea.
            </p>
            <div className="commissions-intro-actions">
              <Anchor
                className="commissions-secondary-link commissions-secondary-link--primary"
                href="https://ko-fi.com/bloderyn"
                rel="noopener noreferrer"
                target="_blank"
                underline="never"
              >
                <img alt="" aria-hidden="true" src={koFiIcon} /> Visit my Ko-fi{" "}
                <span aria-hidden="true">↗</span>
              </Anchor>
              <Anchor
                className="commissions-secondary-link"
                href="https://discord.gg/EYCjykdHks"
                rel="noopener noreferrer"
                target="_blank"
                underline="never"
              >
                Updates on Discord&nbsp;
                <span aria-hidden="true">↗</span>
              </Anchor>
            </div>
          </div>
          <div className="commission-directory" id="commission-status">
            <aside
              className="commission-directory-heading"
              aria-label="Commission overview"
            >
              <div className="commission-status-copy">
                <span className="commission-chapter">Studio status</span>
                <span className="commissions-status">
                  {commissionAvailability.status}
                </span>
              </div>
              <span className="commissions-status-date">
                <span>Expected</span>
                <span>{commissionAvailability.expected}</span>
              </span>
            </aside>
            <CommissionNavigation sections={commissionSections} />
          </div>
        </div>
      </header>

      <section
        className="commissions-section commissions-section--catalog"
        aria-labelledby="commission-types-title"
      >
        <div className="commissions-section-inner">
          <div className="commission-catalog-heading">
            <CommissionSectionHeading
              id="commission-types-title"
              chapter="01"
              label="Planned for launch"
              title="Explore commissions"
              description="Choose a type to see finishes, extras, and an estimated price."
            />
            <fieldset
              className="commission-catalog-filters"
              aria-label="Filter commission types"
            >
              {[
                { value: "all", label: "All offerings" },
                { value: "Character art", label: "Character art" },
                { value: "Emotes & creator assets", label: "Creator assets" },
              ].map(({ value, label }) => (
                <button
                  aria-pressed={catalogFilter === value}
                  onClick={() => setCatalogFilter(value)}
                  key={value}
                  type="button"
                >
                  {label}
                </button>
              ))}
            </fieldset>
          </div>
          <CommissionCatalog
            labelledBy="commission-types-title"
            onSelect={openItem}
            filter={catalogFilter}
          />
        </div>
      </section>

      <section
        className="commissions-section commissions-section--scope"
        aria-labelledby="commission-scope-title"
      >
        <div className="commissions-section-inner commission-split-section">
          <CommissionSectionHeading
            id="commission-scope-title"
            chapter="02"
            label="Boundaries"
            title="What I draw"
            description={drawingScopeNote}
          />
          <div className="commission-scope">
            {Object.entries(drawingScope).map(([key, group]) => (
              <div
                className={`commission-scope-card commission-scope-card--${key}`}
                key={key}
              >
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="commissions-section commissions-section--process"
        aria-labelledby="commission-stages-title"
      >
        <div className="commissions-section-inner">
          <CommissionSectionHeading
            id="commission-stages-title"
            chapter="03"
            label="Workflow"
            title="How it works"
            description="From choosing your options to approving your sketch and receiving your artwork."
          />
          <CommissionProcess />
        </div>
      </section>

      <section
        className="commissions-section commissions-section--policies"
        aria-labelledby="commission-tos-title"
      >
        <div className="commissions-section-inner">
          <CommissionSectionHeading
            id="commission-tos-title"
            chapter="04"
            label="Agreements"
            title="Terms of Service"
            description="The essentials at a glance. Open a topic for the full policy."
          />
          <CommissionPolicies />
        </div>
      </section>

      <section
        className="commissions-section commissions-section--faq"
        aria-labelledby="commission-faq-title"
      >
        <div className="commissions-section-inner commission-split-section">
          <div className="commission-faq-intro">
            <CommissionSectionHeading
              id="commission-faq-title"
              chapter="05"
              label="Commission FAQ"
              title="A few things to know"
              description="Quick answers before you send your inquiry."
            />
            <aside className="commission-faq-contact">
              <span className="commission-chapter">
                {commissionAvailability.status}
              </span>
              <h3>Still have a question?</h3>
              <p>
                You’re welcome to ask about your idea while commissions prepare
                to open. Join Discord for questions and opening announcements.
              </p>
              <a
                className="commissions-secondary-link"
                href="https://discord.gg/EYCjykdHks"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ask on Discord <span aria-hidden="true">↗</span>
              </a>
            </aside>
          </div>
          <div className="commission-faq">
            <section
              className="commission-faq-group"
              aria-labelledby="commission-faq-start-title"
            >
              <h3 id="commission-faq-start-title">Getting started</h3>
              <CommissionDisclosure>
                <summary>
                  Where can I request a commission?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Requests will be handled through Ko-fi.</strong>{" "}
                  Commissions are {commissionAvailability.status.toLowerCase()}.
                  Check the <a href="#commission-status">studio status</a> for
                  the expected opening, then send your request through{" "}
                  <a
                    href="https://ko-fi.com/bloderyn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    my Ko-fi
                  </a>
                  . Follow{" "}
                  <a
                    href="https://discord.gg/EYCjykdHks"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Discord
                  </a>{" "}
                  for announcements.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  What should I include in my commission request?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Tell me what you’d like me to create.</strong> These
                  details help me understand your idea and prepare a quote:
                </p>
                <ul className="commission-faq-checklist">
                  <li>Commission type and preferred finish</li>
                  <li>Character description and any reference images</li>
                  <li>Pose, expression, and mood</li>
                  <li>Clothing, accessories, and important colors</li>
                  <li>Background preferences</li>
                  <li>
                    Intended use, such as a personal icon or a stream asset
                  </li>
                </ul>
                <p>
                  A reference image is helpful, especially for original
                  characters, but it isn’t required if you can provide a clear
                  description. If you have several references, please explain
                  what details you’d like me to use from each one.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Can I request something that isn’t listed?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Yes—feel free to ask about your idea.</strong> Contact
                  me before ordering so I can confirm whether I can take it on
                  and provide a quote if needed.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Can I explore the coming-later options?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Yes, you can preview the planned options and pricing.
                  </strong>{" "}
                  The{" "}
                  <a href="#commission-upcoming-title">coming-later cards</a>{" "}
                  are future offerings and will launch after the initial
                  selection.
                </p>
              </CommissionDisclosure>
            </section>
            <section
              className="commission-faq-group"
              aria-labelledby="commission-faq-delivery-title"
            >
              <h3 id="commission-faq-delivery-title">Pricing &amp; delivery</h3>
              <CommissionDisclosure>
                <summary>
                  Is the estimate the final price?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Your final price is confirmed before payment.</strong>{" "}
                  The calculator shows a starting estimate; complexity and your
                  chosen finish may affect the quote. Extras marked “Price on
                  request” need a custom quote.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  What is included in my commission?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Each commission card lists what’s included.</strong>{" "}
                  <a href="#commission-types-title">
                    Explore the commission types
                  </a>{" "}
                  to see the artwork, finish choices, and file details. Optional
                  extras are listed separately.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  How long will my commission take?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Timing depends on the type and complexity of your request.
                  </strong>{" "}
                  The estimates below include the sketch, line art, colors, and
                  final rendering. The exact time also depends on the details
                  provided.
                </p>
                <div className="commission-faq-table-scroll">
                  <table aria-label="Estimated turnaround times">
                    <thead>
                      <tr>
                        <th scope="col">Commission type</th>
                        <th scope="col">Cel-shaded</th>
                        <th scope="col">Fully rendered</th>
                      </tr>
                    </thead>
                    <tbody>
                      {turnaroundTimes.map(([type, celShaded, rendered]) => (
                        <tr key={type}>
                          <th scope="row">{type}</th>
                          <td>{celShaded}</td>
                          <td>{rendered}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  I can usually complete around{" "}
                  <strong>1–2 emotes per day</strong>. Twitch badges take about
                  the same amount of time as emotes. The total turnaround for a
                  pack depends on the number and complexity of the designs.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Can I commission multiple characters or a complex outfit?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Yes—multiple characters and detailed outfits are welcome.
                  </strong>{" "}
                  These requests may cost more and take longer, depending on the
                  amount of detail involved. Please contact me before ordering
                  so I can confirm the price and estimated turnaround time.
                </p>
              </CommissionDisclosure>
            </section>
            <section
              className="commission-faq-group"
              aria-labelledby="commission-faq-policies-title"
            >
              <h3 id="commission-faq-policies-title">Usage &amp; policies</h3>
              <CommissionDisclosure>
                <summary>
                  Can I use the artwork on social media?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Yes, with credit to me as the artist.</strong> You may
                  share the finished artwork on your personal social media
                  accounts. Commercial use requires a separate licence; see the{" "}
                  <a href="#commission-tos-title">Terms of Service</a> for
                  details.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Do commercial rights come with the commission?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Commercial rights must be agreed before ordering.
                  </strong>{" "}
                  They are not included in the standard commission price. This
                  includes use for merchandise, branding, advertising, or other
                  business purposes. Please contact me for a quote and review
                  the <a href="#commission-tos-title">usage policies</a>.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  Will you share my commission publicly?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>Only with your permission.</strong> Please let me know
                  whether you’re happy for me to feature it in my portfolio or
                  on social media.
                </p>
              </CommissionDisclosure>
              <CommissionDisclosure>
                <summary>
                  What is your refund policy?
                  <span aria-hidden="true">+</span>
                </summary>
                <p>
                  <strong>
                    Please contact me as soon as possible if you need to cancel.
                  </strong>{" "}
                  If I haven’t started work, you may request a refund. Once work
                  has begun, any refund depends on the work completed and
                  applicable consumer rights. See the{" "}
                  <a href="#commission-tos-title">
                    cancellation and refund policy
                  </a>
                  .
                </p>
              </CommissionDisclosure>
            </section>
          </div>
        </div>
      </section>

      <section
        className="commissions-section commissions-upcoming"
        aria-labelledby="commission-upcoming-title"
      >
        <div className="commissions-section-inner">
          <CommissionSectionHeading
            id="commission-upcoming-title"
            chapter="06"
            label="Future editions"
            title="Coming later"
            description="More ways to bring your ideas to life. Preview these future offerings while they take shape."
          />
          <CommissionCatalog
            labelledBy="commission-upcoming-title"
            later
            onSelect={openItem}
          />
        </div>
      </section>
      <CommissionModal
        drafts={drafts}
        name={selected}
        onClose={() => setOpened(false)}
        opened={opened}
      />
    </section>
  );
}

function AtelierFlourish({ mirrored = false }) {
  return (
    <svg
      aria-hidden="true"
      className={`hero-flourish${mirrored ? " hero-flourish--right" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1"
      viewBox="0 0 90 150"
    >
      <path d="M72 142C23 123 17 76 41 24c4-9 10-15 17-17-1 13-9 24-19 27M48 128C27 104 32 67 52 47" />
      <path d="M29 79C11 73 9 59 12 50c13 3 19 14 17 29Zm3-23C20 47 21 34 27 26c11 9 13 19 5 30Zm8-23C36 19 42 9 50 5c6 12 2 22-10 28ZM29 98c-15-1-24-11-25-22 15 0 24 8 25 22Zm9 18c-1-17 8-29 20-31 1 15-6 26-20 31Zm-5-42c6-14 17-19 28-16-5 13-15 19-28 16Z" />
      <path d="M66 142h13m-6-6v13" />
    </svg>
  );
}

export default function App() {
  // Keep each type's draft while browsing cards and site tabs during this visit.
  const commissionDrafts = useRef(new Map());
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [navRoot, setNavRoot] = useState(null);
  const navTabs = useRef({});

  const setNavTab = (value) => (node) => {
    navTabs.current[value] = node;
  };

  useEffect(() => initializeEffects(), []);

  useEffect(() => {
    // Back and forward don't always fire hashchange, so popstate is needed too
    const onLocationChange = () => setActiveTab(getTabFromHash());
    window.addEventListener("hashchange", onLocationChange);
    window.addEventListener("popstate", onLocationChange);
    return () => {
      window.removeEventListener("hashchange", onLocationChange);
      window.removeEventListener("popstate", onLocationChange);
    };
  }, []);

  function selectTab(value) {
    if (value === activeTab) return;
    // A commission's page is left behind along with its tab
    const url = new URL(window.location.href);
    url.searchParams.delete("commission");
    url.searchParams.delete("options");
    url.hash = value === "home" ? "" : value;
    window.history.pushState(null, "", url);
    setActiveTab(value);
  }

  return (
    <div
      className={`page${activeTab === "commissions" ? " page--commissions" : ""}`}
    >
      <canvas id="particles" />

      <Tabs
        className="site-tabs"
        keepMounted={false}
        onChange={selectTab}
        value={activeTab}
      >
        <header className="site-header">
          <div className="site-header-inner">
            <button
              aria-label="Bloderyn home"
              className="site-brand"
              onClick={() => selectTab("home")}
              type="button"
            >
              <span className="site-brand-name">BLODERYN</span>
            </button>
            <Tabs.List
              aria-label="Main navigation"
              className="site-nav"
              ref={setNavRoot}
            >
              <FloatingIndicator
                className="site-nav-indicator"
                parent={navRoot}
                target={navTabs.current[activeTab]}
                transitionDuration={400}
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
          </div>
        </header>

        <main className="content">
          <Tabs.Panel className="site-tab-panel" value="home">
            <div className="home-content">
              <header className="hero">
                <AtelierFlourish />
                <AtelierFlourish mirrored />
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
                  <span className="hero-eyebrow">The enchanted atelier</span>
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
                    Commissions open in early January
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
            <CommissionsInfo drafts={commissionDrafts.current} />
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
