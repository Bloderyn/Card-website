import { Anchor, Text } from "@mantine/core";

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
