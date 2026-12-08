// Run by `pnpm build`, after Vite. Writes the home page's HTML into
// dist/index.html, so it shows before the scripts have loaded.

import { access, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(import.meta.dirname, "..");
const temporary = path.join(root, "node_modules/.prerender");
const page = path.join(root, "dist/index.html");
const emptyRoot = '<div id="root"></div>';
// The same file serves every tab. getTabFromHash in App.jsx decides which.
const onOtherTab = "/^#(portfolio|commission)/.test(location.hash)";

await build({
  root,
  logLevel: "warn",
  // One bundle with everything in it, so that React is only loaded once.
  ssr: { noExternal: true },
  build: { ssr: "my-links-page/src/prerender.jsx", outDir: temporary },
});
const { render } = await import(
  pathToFileURL(path.join(temporary, "prerender.js"))
);

// Same relative addresses as the rest of the build.
let markup = render().replaceAll('="/assets/', '="./assets/');

// React asks for the home page's images up front, which the other tabs would
// download for nothing. The images wait until they are laid out instead, and a
// script asks for them early on the home page only.
const images = [];
markup = markup.replace(
  /<link rel="preload" as="image" href="([^"]+)"\/>/g,
  (_link, href) => {
    images.push(href);
    return "";
  },
);
for (const href of images) {
  await access(path.join(root, "dist", href));
  markup = markup.replace(`src="${href}"`, `src="${href}" loading="lazy"`);
}

const preloadImages = `<script>
if (!${onOtherTab}) {
  for (const href of ${JSON.stringify(images)}) {
    const link = { rel: "preload", as: "image", href, fetchPriority: "high" };
    document.head.append(Object.assign(document.createElement("link"), link));
  }
}
</script>`;

// The other tabs empty the home page before it is shown.
const clearOnOtherTabs = `<script>
if (${onOtherTab}) {
  document.getElementById("root").replaceChildren();
}
</script>`;

let html = await readFile(page, "utf8");
function insert(marker, replacement) {
  if (!html.includes(marker))
    throw new Error(`${marker} is missing in ${page}`);
  html = html.replace(marker, () => replacement);
}
// Before the stylesheets, which would delay a script placed after them.
insert("<title>", `${preloadImages}\n    <title>`);
insert(emptyRoot, `<div id="root">${markup}</div>\n    ${clearOnOtherTabs}`);

await writeFile(page, html);
await rm(temporary, { recursive: true });
console.log("Home page written into dist/index.html");
