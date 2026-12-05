import {
  Anchor,
  Button,
  FloatingIndicator,
  Modal,
  Tabs,
  Text,
  Tooltip,
} from "@mantine/core";
import { useEffect, useRef, useState } from "react";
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
    later: ["PNGtuber"],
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
  PNGtuber: "A custom reactive character avatar for your streams and videos.",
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
  PNGtuber:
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
    "Background scenery",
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
  PNGtuber: [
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
      description: "An alternative facial expression of your character.",
    },
    {
      name: "Alternative Hairstyle",
      description: "An additional version with a different hairstyle.",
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
      name: "Alternative Color Palette",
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
      name: "Alternative Color Palette",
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
      name: "Alternative Color Palette",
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
      name: "Alternative Color Palette",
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
      name: "Alternative Color Palette",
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
      name: "Color Variation",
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
      name: "Alternative Color Palette",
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
      name: "Color Variation",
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
  PNGtuber: [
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
      name: "Alternative Color Palette",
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
      name: "Alternative Color Palette",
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
      name: "Alternative Color Palette",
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
  icon: "M3 3h18v18H3zM3 17l5-5 4 4M14 8h3v3",
  items: [
    "Transparent",
    "Solid Color",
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
    "Alternative Color Palette",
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
        "Solid Color",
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
        "Simple Scenery",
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
        "Solid Color",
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
        "Alternative Color Palette",
        "Custom Text",
      ],
    },
    {
      title: "Matching Avatars",
      icon: peopleAddOnIcon,
      items: [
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
        "Solid Color",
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
        "Alternative Color Palette",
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
        "Color Variation",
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
        "Alternative Color Palette",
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
        "Color Variation",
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
  PNGtuber: [
    {
      title: "Character Format",
      icon: characterAddOnIcon,
      items: ["Headshot", "Half-body", "Full Body", "Chibi"],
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
      title: "Character Customization",
      icon: outfitAddOnIcon,
      items: [
        "Alternative Pose",
        "Alternative Outfit",
        "Alternative Hairstyle",
        "Alternative Color Palette",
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
        "Front View",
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
        "Alternative Color Palette",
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
        "Color Palette Exploration",
      ],
    },
    {
      title: "Sheet Customization",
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
      items: ["Front View", "Back View", "Side View", "Three-Quarter View"],
    },
    {
      title: "Design Variations",
      icon: outfitAddOnIcon,
      items: [
        "Additional Outfit Concept",
        "Alternative Color Palette",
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
          {name}
        </button>
      </Tooltip>
    </li>
  );
}

function GroupedAddOns({ groups, addOns }) {
  return (
    <>
      <h3 className="commission-modal-label commission-modal-label--spaced">
        Optional add-ons
      </h3>
      {groups.map((group) => (
        <section className="commission-addon-group" key={group.title}>
          <h4 className="commission-addon-group-title">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d={group.icon} />
            </svg>
            {group.title}
          </h4>
          <ul className="commission-modal-description commission-modal-list">
            {group.items.map((item) => (
              <GroupedAddOn
                description={
                  addOns.find((addOn) => addOn.name === item)?.description
                }
                key={item}
                name={item}
              />
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function CommissionModal({ name, opened, onClose }) {
  return (
    <Modal
      centered
      classNames={{
        content: "commission-modal",
        header: "commission-modal-header",
        title: "commission-modal-title",
        close: "commission-modal-close",
      }}
      closeButtonProps={{ "aria-label": "Close" }}
      onClose={onClose}
      opened={opened}
      overlayProps={{ backgroundOpacity: 0.7, blur: 3 }}
      size="lg"
      title={name}
    >
      <h3 className="commission-modal-label">Description</h3>
      <Text className="commission-modal-description" component="p">
        {commissionDetails[name] ?? commissionDescriptions[name]}
      </Text>
      <CommissionList
        lines={commissionIncludes[name]}
        title="What's included"
      />
      {commissionAddOnGroups[name] ? (
        <GroupedAddOns
          addOns={commissionAddOns[name]}
          groups={commissionAddOnGroups[name]}
        />
      ) : (
        <CommissionList title="Optional add-ons" />
      )}
      {/* Placeholder for the future image carousel */}
      <div className="commission-carousel">
        <span aria-hidden="true" className="art-gallery-ornament">
          ✧
        </span>
        <p>Examples coming soon</p>
      </div>
    </Modal>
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
