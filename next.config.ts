import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /*
   * The component pages, the MCP server and the markdown routes print files
   * from disk as source, so those files have to ship with each of them.
   */
  outputFileTracingIncludes: {
    "/components/*": ["./components/ui/**/*", "./components/docs/examples/**/*"],
    "/blocks/*": ["./components/blocks/**/*"],
    "/screens/*": ["./components/screens/**/*"],
    "/mcp": ["./components/ui/**/*", "./components/blocks/**/*", "./components/screens/**/*", "./components/icons/**/*", "./lib/*.ts", "./registry/plain/tokens.css"],
    "/api/markdown/*": ["./components/ui/**/*"],
    "/api/markdown/blocks/*": ["./components/blocks/**/*"],
    "/api/markdown/screens/*": ["./components/screens/**/*"],
    "/llms.txt": ["./registry/plain/tokens.css"],
  },
  /* /components/button.md is the button page as markdown, for agents. */
  async rewrites() {
    return [
      { source: "/components/:name([a-z0-9-]+).md", destination: "/api/markdown/:name" },
      { source: "/blocks/:name([a-z0-9-]+).md", destination: "/api/markdown/blocks/:name" },
      { source: "/screens/:name([a-z0-9-]+).md", destination: "/api/markdown/screens/:name" },
      /* Owed, the showcase app: a static export in public/apps/owed. */
      { source: "/apps/owed", destination: "/apps/owed/index.html" },
      { source: "/apps/owed/:page([a-z]+)", destination: "/apps/owed/:page.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/tokens", destination: "/docs/theming", permanent: true },
      { source: "/docs/colour", destination: "/design-system/colour", permanent: true },
      { source: "/docs/typography", destination: "/design-system/typography", permanent: true },
      { source: "/docs/density-and-accents", destination: "/design-system/spacing", permanent: true },
      { source: "/design-system/accents", destination: "/docs/theming#accent", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
