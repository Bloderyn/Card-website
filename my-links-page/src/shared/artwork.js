// Shared by the site and by scripts/images.mjs, so it must stay free of imports.

// "Twitch badges" and "twitch-badges" name the same folder.
export const slugify = (text) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// "02-elf-archivist" is described as "Elf archivist".
function describe(slug) {
  const words = slug.replace(/^\d+-/, "").replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

// Turns the files made by `pnpm images`, named like name.960x1200.webp, into
// one entry for each artwork, in the order of their names.
export function listArtwork(files) {
  const artworks = new Map();
  for (const [file, url] of Object.entries(files)) {
    const match = file.match(/([^/]+)\/([^/]+)\.(\d+)x(\d+)\.webp$/);
    if (!match) continue;
    const [, folder, slug, width, height] = match;
    const key = `${folder}/${slug}`;
    const sizes = artworks.get(key)?.sizes ?? [];
    sizes.push({ url, width: Number(width), height: Number(height) });
    artworks.set(key, { key, folder, slug, sizes });
  }

  return [...artworks.values()]
    .sort((a, b) => a.key.localeCompare(b.key, "en", { numeric: true }))
    .map(({ key, folder, slug, sizes }) => {
      sizes.sort((a, b) => a.width - b.width);
      const largest = sizes.at(-1);
      return {
        key,
        folder,
        alt: describe(slug),
        src: sizes[Math.floor((sizes.length - 1) / 2)].url,
        srcSet: sizes.map((size) => `${size.url} ${size.width}w`).join(", "),
        full: largest.url,
        width: largest.width,
        height: largest.height,
      };
    });
}
