import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const rootNodeModules = fileURLToPath(
  new URL("./node_modules/", import.meta.url),
);

// A link straight to the Commissions tab would otherwise wait for the main
// script before asking for that tab's files. This asks for them right away.
function preloadCommissionsTab() {
  return {
    name: "preload-commissions-tab",
    transformIndexHtml: {
      order: "post",
      handler(_html, { bundle }) {
        // There is no bundle on the dev server.
        const chunk = Object.values(bundle ?? {}).find((file) =>
          file.facadeModuleId?.endsWith("/CommissionsInfo.jsx"),
        );
        if (!chunk) return;
        const links = [
          ["modulepreload", "", `./${chunk.fileName}`],
          ...[...chunk.viteMetadata.importedCss].map((file) => [
            "preload",
            "style",
            `./${file}`,
          ]),
        ];
        const children = `if (location.hash.startsWith("#commission")) {
  for (const [rel, as, href] of ${JSON.stringify(links)}) {
    const link = Object.assign(document.createElement("link"), { rel, href, crossOrigin: "" });
    if (as) link.as = as;
    document.head.append(link);
  }
}`;
        return [{ tag: "script", children, injectTo: "head" }];
      },
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), preloadCommissionsTab()],
  publicDir: false,
  build: {
    // A font written into the CSS would delay the first paint.
    assetsInlineLimit: (file) => (file.endsWith(".woff2") ? false : undefined),
  },
  resolve: {
    alias: [
      { find: /^react$/, replacement: `${rootNodeModules}react` },
      { find: /^react-dom$/, replacement: `${rootNodeModules}react-dom` },
      {
        find: /^@mantine\/core/,
        replacement: `${rootNodeModules}@mantine/core`,
      },
      {
        find: /^@mantine\/hooks/,
        replacement: `${rootNodeModules}@mantine/hooks`,
      },
    ],
    dedupe: ["react", "react-dom"],
  },
});
