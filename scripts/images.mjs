// Run with `pnpm images`.
//
// Reads your full-size files from originals/, which Git ignores, and writes
// web-sized WebP copies into my-links-page/src/images/. Only the copies are
// committed and published, without the files' metadata.
//
//   originals/portfolio/            shown on the Portfolio tab
//   originals/commissions/<type>/   examples for that commission; the first one,
//                                   by name, is the picture on its card
//
// Files are shown in the order of their names (01-..., 02-...), and the rest of
// the name describes the image to screen readers. To take an artwork off the
// site, delete its copies in src/images/.

import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { commissionTypes } from "../my-links-page/src/pages/commissions/data/catalog.js";
import { slugify } from "../my-links-page/src/shared/artwork.js";

const root = path.resolve(import.meta.dirname, "..");
const originals = path.join(root, "originals");
const published = path.join(root, "my-links-page/src/images");
const widths = [480, 800, 1200, 1600];
const readable = /\.(png|jpe?g|webp|gif|tiff?)$/i;

const types = commissionTypes.flatMap((type) =>
  [...(type.available ?? []), ...(type.later ?? [])].map(slugify),
);
const folders = ["portfolio", ...types.map((type) => `commissions/${type}`)];

async function convert(file, target) {
  const slug = slugify(path.parse(file).name);
  // Remove the previous copies, whose sizes may differ.
  const previous = new RegExp(`^${slug}\\.\\d+x\\d+\\.webp$`);
  for (const name of await readdir(target)) {
    if (previous.test(name)) await rm(path.join(target, name));
  }

  const options = { animated: /\.gif$/i.test(file) };
  const { width: originalWidth, autoOrient } = await sharp(
    file,
    options,
  ).metadata();
  const fullWidth = autoOrient?.width ?? originalWidth;
  // Small files, such as emotes, are never enlarged.
  for (const width of new Set(widths.map((w) => Math.min(w, fullWidth)))) {
    const { data, info } = await sharp(file, options)
      .autoOrient()
      .resize({ width })
      .webp({ quality: 85 })
      .toBuffer({ resolveWithObject: true });
    const height = info.pageHeight ?? info.height;
    const name = `${slug}.${info.width}x${height}.webp`;
    await writeFile(path.join(target, name), data);
    console.log(
      `  ${path.relative(published, path.join(target, name))}  ${Math.round(data.length / 1024)} kB`,
    );
  }
}

let count = 0;
for (const folder of folders) {
  const source = path.join(originals, folder);
  await mkdir(source, { recursive: true });
  const files = (await readdir(source)).filter((name) => readable.test(name));
  if (!files.length) continue;

  const target = path.join(published, folder);
  await mkdir(target, { recursive: true });
  for (const name of files) {
    await convert(path.join(source, name), target);
    count += 1;
  }
}

console.log(
  count
    ? `${count} artwork(s) ready. Check the site, then commit src/images/.`
    : `Nothing to convert. Put your files in the folders of ${originals}`,
);
