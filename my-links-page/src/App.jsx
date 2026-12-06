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
    "One expression or reaction",
    "Transparent background",
    "Platform-ready PNG files",
  ],
  Stickers: [
    "One custom digital sticker per unit",
    "Custom pose or expression",
    "Transparent background",
    "High-resolution PNG file",
  ],
  "Twitch badges": [
    "One custom badge per unit",
    "Small-size optimised design",
    "Transparent background",
    "Twitch-compatible PNG files",
  ],
  Avatar: [
    "One character icon",
    "Profile picture-optimised composition",
    "Transparent or simple background",
    "Square high-resolution artwork",
  ],
  Chibis: [
    "One full-body chibi character",
    "Custom pose and expression",
    "Simplified character details",
    "Transparent or simple background",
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
      name: "Additional Character",
      description: "Include another character in the composition.",
    },
    {
      name: "Additional Expression",
      description: "An alternative facial expression.",
    },
    {
      name: "Alternative Pose",
      description: "An additional version with a different pose.",
    },
    {
      name: "Alternative Outfit",
      description: "An additional version featuring a different outfit.",
    },
    {
      name: "Complex Character Design",
      description: "Intricate character features, armour, or clothing.",
    },
    {
      name: "Weapons & Props",
      description:
        "Elaborate weapons, books, magical artefacts, or other objects.",
    },
    {
      name: "Pet or Familiar",
      description: "Include an animal companion or magical creature.",
    },
    {
      name: "Decorative Background",
      description: "Custom decorative shapes, symbols, or patterns.",
    },
    {
      name: "Atmospheric Background",
      description: "Additional atmosphere and environmental lighting.",
    },
    {
      name: "Detailed Background",
      description: "A more elaborate illustrated setting.",
    },
    {
      name: "Magic & Special Effects",
      description: "Spells, magical effects, flames, or particles.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An alternative colour scheme for the illustration.",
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
      name: "Additional Expression",
      description: "An alternative facial expression.",
    },
    {
      name: "Alternative Hairstyle",
      description: "An additional hairstyle variation.",
    },
    {
      name: "Matching Avatar",
      description: "A matching profile picture for another character.",
    },
    {
      name: "Decorative Frame",
      description: "A personalised border surrounding the avatar.",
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
      name: "Magic & Special Effects",
      description: "Glowing elements, magical effects, or particles.",
    },
    {
      name: "Custom Text",
      description: "A username, initials, or short personalised text.",
    },
  ],
  Chibis: [
    {
      name: "Additional Character",
      description: "Include another chibi character.",
    },
    {
      name: "Additional Expression",
      description: "An alternative facial expression.",
    },
    {
      name: "Alternative Pose",
      description: "An additional playful or expressive pose.",
    },
    {
      name: "Alternative Outfit",
      description: "An additional costume or outfit variation.",
    },
    {
      name: "Complex Character Design",
      description: "More intricate clothing, armour, or character features.",
    },
    {
      name: "Props & Accessories",
      description: "Additional objects, weapons, or decorative accessories.",
    },
    {
      name: "Pet or Familiar",
      description: "Include a miniature animal or magical companion.",
    },
    {
      name: "Decorative Background",
      description: "A playful or thematic background.",
    },
    {
      name: "Sticker Version",
      description: "An additional version with a sticker-style outline.",
    },
    {
      name: "Custom Text",
      description: "A name, short phrase, or decorative lettering.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional colour variation.",
    },
  ],
  Emotes: [
    {
      name: "Additional Emote",
      description: "An extra custom emote added to your order.",
    },
    {
      name: "Expression Variation",
      description: "An alternative expression based on an existing emote.",
    },
    {
      name: "Colour Variation",
      description: "An alternative colour scheme for an existing emote.",
    },
    {
      name: "Custom Text",
      description: "Short text or lettering incorporated into the emote.",
    },
    {
      name: "Complex Character Design",
      description: "Additional character details requiring more refinement.",
    },
    {
      name: "Props & Accessories",
      description: "Small objects or accessories incorporated into the emote.",
    },
    {
      name: "Matching Character Variation",
      description:
        "A variation of an existing emote featuring another character.",
    },
  ],
  Stickers: [
    {
      name: "Additional Sticker",
      description: "An extra custom sticker added to your order.",
    },
    {
      name: "Additional Expression",
      description: "An alternative facial expression.",
    },
    {
      name: "Alternative Pose",
      description: "An additional pose or gesture.",
    },
    {
      name: "Alternative Colour Palette",
      description: "An additional colour variation.",
    },
    {
      name: "Custom Text",
      description: "Personalised text or decorative lettering.",
    },
    {
      name: "Custom Outline",
      description: "A personalised sticker border or outline.",
    },
    {
      name: "Props & Accessories",
      description: "Additional objects or decorative elements.",
    },
    {
      name: "Complex Character Design",
      description: "More intricate character details.",
    },
    {
      name: "Matching Sticker",
      description: "A complementary sticker featuring another character.",
    },
    {
      name: "Print-Ready Version",
      description:
        "An additional file prepared according to agreed printing specifications.",
    },
  ],
  "Twitch badges": [
    {
      name: "Additional Badge",
      description: "An extra custom badge added to your order.",
    },
    {
      name: "Colour Variation",
      description: "An alternative colour scheme based on an existing badge.",
    },
    {
      name: "Progression Stage",
      description: "An additional evolution stage of an existing badge design.",
    },
    {
      name: "Unique Badge Design",
      description: "An entirely different badge concept.",
    },
    {
      name: "Seasonal Variation",
      description: "A themed variation for holidays or special events.",
    },
    {
      name: "Matching Emote",
      description: "A custom emote inspired by the badge design.",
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
    backgroundAddOnGroup,
    {
      title: "Character Add-ons",
      icon: characterAddOnIcon,
      items: [
        "Additional Character",
        "Additional Expression",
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
        "Additional Expression",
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
      items: [
        "Single Avatar",
        "Matching Couple Avatars",
        "Matching Friendship Avatars",
        "Matching Group Avatars",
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
        "Themed Background",
        "Miniature Scenery",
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
      title: "Emote Packs",
      icon: packAddOnIcon,
      items: [
        "Single Emote",
        "Pack of 3",
        "Pack of 5",
        "Pack of 10",
        "Custom Pack",
      ],
    },
    {
      title: "Emote Variations",
      icon: variationAddOnIcon,
      items: [
        "Additional Emote",
        "Expression Variation",
        "Pose Variation",
        "Colour Variation",
        "Matching Character Variation",
      ],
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
      items: [
        "Matching Sticker",
        "Matching Twitch Badge",
        "High-Resolution Version",
      ],
    },
  ],
  Stickers: [
    {
      title: "Sticker Packs",
      icon: packAddOnIcon,
      items: [
        "Single Sticker",
        "Pack of 3",
        "Pack of 5",
        "Pack of 10",
        "Custom Sticker Pack",
      ],
    },
    {
      title: "Sticker Variations",
      icon: variationAddOnIcon,
      items: [
        "Additional Sticker",
        "Additional Expression",
        "Alternative Pose",
        "Alternative Outfit",
        "Alternative Colour Palette",
        "Matching Sticker",
      ],
    },
    {
      title: "Design Enhancements",
      icon: visualAddOnGroup.icon,
      items: [
        "Complex Character Design",
        "Props & Accessories",
        "Custom Text",
        "Custom Outline",
        "Decorative Elements",
      ],
    },
    {
      title: "Additional Formats",
      icon: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z",
      items: [
        "Print-Ready Version",
        "Printable Sticker Sheet",
        "Emote Version",
      ],
    },
  ],
  "Twitch badges": [
    {
      title: "Badge Packs",
      icon: packAddOnIcon,
      items: [
        "Single Badge",
        "Pack of 3",
        "Pack of 6",
        "Pack of 9",
        "Pack of 12",
        "Custom Badge Pack",
      ],
    },
    {
      title: "Badge Variations",
      icon: "M12 3a9 9 0 1 0 0 18c2 0 2-2 1-3s0-3 2-3h3c2 0 3-1 3-3 0-5-4-9-9-9zM7 11h.01M10 7h.01M15 7h.01",
      items: [
        "Additional Badge",
        "Colour Variation",
        "Progression Stage",
        "Unique Badge Design",
        "Seasonal Variation",
      ],
    },
    {
      title: "Design Enhancements",
      icon: visualAddOnGroup.icon,
      items: ["Complex Badge Design", "Decorative Elements", "Custom Symbols"],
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
  "Single Sticker": "One custom sticker.",
  "Single Badge": "One custom badge.",
  "Pack of 3": "A set of three designs.",
  "Pack of 5": "A set of five designs.",
  "Pack of 6": "A set of six designs.",
  "Pack of 9": "A set of nine designs.",
  "Pack of 10": "A set of ten designs.",
  "Pack of 12": "A set of twelve designs.",
  "Custom Pack": "A pack size tailored to your needs.",
  "Custom Sticker Pack": "A sticker pack size tailored to your needs.",
  "Custom Badge Pack": "A badge pack size tailored to your needs.",
  "Pose Variation":
    "An alternative pose or gesture based on an existing emote.",
  "Matching Sticker": "A sticker designed to match your artwork.",
  "Matching Twitch Badge": "A Twitch badge designed to match your emotes.",
  "Printable Sticker Sheet":
    "Your stickers arranged together on a sheet for printing.",
  "Complex Badge Design":
    "A more intricate badge concept requiring extra refinement.",
  "Custom Symbols": "Original symbols designed around your channel's theme.",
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
// "summary" and "tables" are shown in the pop-up.
const commissionPrices = {
  Headshot: { from: 15, summary: "€15–50" },
  "Half-body": { from: 25, summary: "€25–75" },
  Avatar: { from: 20, summary: "€20–40" },
  "Full-body": { summary: "€35–110" },
  Chibis: { summary: "€20–50" },
  Emotes: {
    from: 15,
    summary: "From €15",
    tables: [
      {
        columns: ["Pack", "Flat colours", "Cel shading"],
        rows: [
          ["Single", "€15", "€20"],
          ["Pack of 3", "€42", "€55"],
          ["Pack of 5", "€65", "€85"],
          ["Pack of 10", "€125", "€160"],
        ],
      },
    ],
  },
  Stickers: {
    from: 15,
    summary: "From €15",
    tables: [
      {
        columns: ["Art finish", "Price"],
        rows: [
          ["Line art", "€15"],
          ["Flat colours", "€20"],
          ["Cel shading", "€25"],
          ["Full rendering", "€35"],
        ],
      },
      {
        columns: ["Pack", "Flat colours", "Cel shading"],
        rows: [
          ["Single", "€20", "€25"],
          ["Pack of 3", "€55", "€70"],
          ["Pack of 5", "€85", "€110"],
          ["Pack of 10", "€160", "€200"],
        ],
      },
    ],
  },
  "Twitch badges": {
    from: 10,
    summary: "From €10",
    tables: [
      {
        columns: ["Art finish", "Price"],
        rows: [
          ["Flat colours", "€10"],
          ["Cel shading", "€12"],
        ],
      },
      {
        columns: ["Pack", "Colour variations", "Evolution", "Unique designs"],
        rows: [
          ["Single", "€10", "€10", "€10"],
          ["Pack of 3", "€18", "€25", "€28"],
          ["Pack of 6", "€30", "€45", "€55"],
          ["Pack of 9", "€40", "€65", "€80"],
          ["Pack of 12", "€50", "€85", "€100"],
        ],
      },
    ],
  },
  PNGTuber: { summary: "From €60" },
  "Reference sheet": { summary: "From €80" },
  "Outfit design": { summary: "From €45" },
  "Full illustration": { summary: "From €100" },
};

const artFinishIcon = "M4 20c4 0 6-1 6-4a3 3 0 0 0-6 0zM10 14L20 4M13 11l-3-3";

const estimateNote =
  "All add-on prices are starting prices and may vary depending on complexity and the selected art finish. Additional character fees are calculated based on the selected art finish. A final quote will be provided before payment.";

// Commissions listed here get a price estimate in their pop-up. Amounts are in
// euros; 0 means included, and "percent" is a share of the chosen art finish.
// Add-ons with "options" open a list of sizes once ticked, where "custom" marks
// a size that needs a personalised quote.
const commissionEstimates = {
  Headshot: {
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
    finishes: {
      Sketch: 25,
      "Clean Sketch": 30,
      "Line Art": 35,
      "Flat Colours": 45,
      "Cel Shading": 55,
      "Full Rendering": 75,
    },
    defaultFinish: "Cel Shading",
    // Add-ons without an amount here are shown as "Price on request"
    addOns: {
      Transparent: 0,
      "Solid Colour": 0,
      Gradient: 0,
      "Decorative Background": 10,
      "Atmospheric Background": 15,
      "Detailed Background": 40,
      "Additional Character": { percent: 90 },
      "Additional Expression": 10,
      "Alternative Pose": { percent: 80 },
      "Alternative Hairstyle": 15,
      "Alternative Outfit": { percent: 50 },
      "Complex Character Design": 15,
      "Detailed Accessories": 10,
      "Weapons & Props": 10,
      "Pet or Familiar": 15,
    },
    note: estimateNote,
  },
  Avatar: {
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
      "Additional Expression": 5,
      "Alternative Hairstyle": 8,
      "Detailed Accessories": 5,
      "Complex Character Design": 10,
      "Decorative Frame": 5,
      "Magic & Special Effects": 5,
      "Alternative Colour Palette": 5,
      "Custom Text": 3,
      // null shows no price label
      "Single Avatar": null,
      "Matching Couple Avatars": { percent: 80 },
      "Matching Friendship Avatars": { percent: 80 },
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
        {options}
      </details>
    );
  }

  return (
    <section className="commission-addon-group">
      <h4 className="commission-addon-group-title">{heading}</h4>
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
        <label className="commission-option-price" htmlFor={id}>
          {price}
        </label>
      </div>
      {children}
    </li>
  );
}

function AddOnVariants({ item, options, selected, basePrice, onSelect }) {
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
            price={formatOptionPrice(option, basePrice)}
            type="radio"
          />
        ))}
      </ul>
    </div>
  );
}

// Percentage add-ons also show what they come to for the chosen art finish
function formatAddOnPrice(price, basePrice) {
  if (price === undefined) return "Price on request";
  if (price === null) return "";
  if (price === 0) return "Included";
  const value = price.percent
    ? `+${price.percent}% (${formatShortEuros(getPercentAmount(price, basePrice))})`
    : `+€${price.amount ?? price}`;
  return price.from ? `From ${value}` : value;
}

function formatOptionPrice(option, basePrice) {
  if (option.custom) return "Custom Quote";
  if (!option.percent) return `+€${option.amount}`;
  return `+${option.percent}% (${formatEuros(getPercentAmount(option, basePrice))})`;
}

const getPercentAmount = (price, basePrice) =>
  (basePrice * price.percent) / 100;

const formatEuros = (amount) => `€${amount.toFixed(2)}`;

// Leaves the cents off whole amounts
const formatShortEuros = (amount) =>
  Number.isInteger(amount) ? `€${amount}` : formatEuros(amount);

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
  const [breakdownOpened, setBreakdownOpened] = useState(false);
  const breakdownId = useId();

  const basePrice = estimate.finishes[finish];
  const getPriceAmount = (price) => {
    if (!price || price.custom) return 0;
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
    if (!price?.options) return formatAddOnPrice(price, basePrice);
    if (extras.includes(item)) {
      return getPrice(item).custom
        ? "Custom Quote"
        : `+${formatEuros(getAmount(item))}`;
    }
    const priced = price.options.filter((option) => !option.custom);
    return `From +${formatEuros(Math.min(...priced.map(getPriceAmount)))}`;
  };
  const sumAmounts = (items) =>
    items.reduce((sum, item) => sum + getAmount(item), 0);
  const { [backgroundAddOnGroup.title]: background, ...otherChoices } = choices;
  const addOnItems = [...Object.values(otherChoices), ...extras];
  const backgroundPrice = getAmount(background);
  const addOnsPrice = sumAmounts(addOnItems);
  const hasUnpriced = [background, ...addOnItems].some(
    (item) =>
      item && (estimate.addOns[item] === undefined || getPrice(item)?.custom),
  );

  function resetOptions() {
    setFinish(estimate.defaultFinish);
    setChoices(initialChoices());
    setExtras([]);
    setVariants({});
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
              key={item}
              label={item}
              name="art-finish"
              onChange={() => setFinish(item)}
              price={`€${price}`}
              type="radio"
            />
          ))}
        </AddOnGroup>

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
              icon={group.icon}
              key={group.title}
              listClassName="commission-options"
              selectedCount={
                group.single
                  ? 0
                  : group.items.filter((item) => extras.includes(item)).length
              }
              selection={group.single ? choices[group.title] : undefined}
              title={group.title}
            >
              {group.items.map((item) => {
                const options = estimate.addOns[item]?.options;
                const checked = group.single
                  ? choices[group.title] === item
                  : extras.includes(item);

                return (
                  <EstimateOption
                    checked={checked}
                    className={!group.single ? "commission-option--check" : ""}
                    description={getAddOnDescription(name, item)}
                    key={item}
                    label={item}
                    name={group.title}
                    onChange={() =>
                      group.single ? choose(item) : toggleExtra(item)
                    }
                    price={getPriceLabel(item)}
                    type={group.single ? "radio" : "checkbox"}
                  >
                    {options && checked && (
                      <AddOnVariants
                        basePrice={basePrice}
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
              {formatEuros(basePrice + backgroundPrice + addOnsPrice)}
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
              <dt>{finish}</dt>
              <dd>{formatEuros(basePrice)}</dd>
            </div>
            {background && (
              <div>
                <dt>{background}</dt>
                <dd>{formatEuros(backgroundPrice)}</dd>
              </div>
            )}
            {addOnItems.map((item) => (
              <div key={item}>
                <dt>
                  {item}
                  {estimate.addOns[item]?.options &&
                    ` · ${getPrice(item).label}`}
                </dt>
                <dd>
                  {estimate.addOns[item] === undefined || getPrice(item)?.custom
                    ? "On request"
                    : formatEuros(getAmount(item))}
                </dd>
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
      {price.tables?.map((table) => (
        <table className="commission-price-table" key={table.columns.join()}>
          <thead>
            <tr>
              {table.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map(([label, ...amounts]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {amounts.map((amount, index) => (
                  <td key={table.columns[index + 1]}>{amount}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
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
