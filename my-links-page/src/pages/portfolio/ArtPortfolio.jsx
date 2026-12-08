import { Anchor, Text } from "@mantine/core";
import Artwork from "../../shared/Artwork.jsx";
import { listArtwork } from "../../shared/artwork.js";

const artworks = listArtwork(
  import.meta.glob("../../images/portfolio/*.webp", {
    eager: true,
    import: "default",
    query: "?url&no-inline",
  }),
);

function ArtStationLink() {
  return (
    <Anchor
      className="art-gallery-link"
      href="https://bloderyn.artstation.com/"
      rel="noopener noreferrer"
      target="_blank"
      underline="never"
    >
      Explore my art on ArtStation <span aria-hidden="true">↗</span>
    </Anchor>
  );
}

export function ArtPortfolio() {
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

      {artworks.length ? (
        <>
          <ul className="art-gallery">
            {artworks.map((artwork) => (
              <li key={artwork.key}>
                <a href={artwork.full} rel="noopener" target="_blank">
                  <Artwork
                    image={artwork}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="art-gallery-more">
            <ArtStationLink />
          </p>
        </>
      ) : (
        <div className="art-gallery-empty">
          <span aria-hidden="true" className="art-gallery-ornament">
            ✧
          </span>
          <h2>Artwork coming soon</h2>
          <Text component="p">
            A selection of illustrations and character designs will be added
            here.
          </Text>
          <ArtStationLink />
        </div>
      )}
    </section>
  );
}
