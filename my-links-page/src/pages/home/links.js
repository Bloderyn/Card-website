import artStationIcon from "../../svg/artstation.svg";
import blueSkyIcon from "../../svg/bluesky.svg";
import deviantArtIcon from "../../svg/deviantart.svg";
import discordIcon from "../../svg/discord.svg";
import githubIcon from "../../svg/github.svg";
import instagramIcon from "../../svg/instagram.svg";
import koFiIcon from "../../svg/kofi.svg";
import patreonIcon from "../../svg/patreon.svg";
import youTubeIcon from "../../svg/youtube.svg";

export const sections = [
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
