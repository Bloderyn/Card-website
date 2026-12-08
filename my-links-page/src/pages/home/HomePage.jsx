import { Button, Text } from "@mantine/core";
import avatarImage from "../../images/bloderyn.jpg";
import { attachAvatarTilt } from "./avatarTilt.js";
import { LinkSection } from "./LinkSection.jsx";
import { sections } from "./links.js";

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

export default function HomePage({ onPrepareCommissions, onShowCommissions }) {
  return (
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
              <img alt="Bloderyn" className="avatar-img" src={avatarImage} />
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
              onClick={onShowCommissions}
              onFocus={onPrepareCommissions}
              onPointerEnter={onPrepareCommissions}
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
  );
}
