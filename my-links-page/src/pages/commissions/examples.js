import { listArtwork, slugify } from "../../shared/artwork.js";

const examples = listArtwork(
  import.meta.glob("../../images/commissions/*/*.webp", {
    eager: true,
    import: "default",
    query: "?url&no-inline",
  }),
);

export const examplesFor = (name) =>
  examples.filter((example) => example.folder === slugify(name));
