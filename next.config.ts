import type { NextConfig } from "next";

import { SITE_URL } from "./lib/site";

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
  /*
   * Nothing here is private, so these are the plain defaults: no guessing at
   * file types, no full address sent to other sites, no framing by them, and
   * no device access. /view and /apps/owed are framed by the site itself.
   */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        ],
      },
      /* The page is the one to index, not its markdown copy. */
      ...["components", "blocks", "screens"].map((section) => ({
        source: `/${section}/:name([a-z0-9-]+).md`,
        headers: [{ key: "Link", value: `<${SITE_URL}/${section}/:name>; rel="canonical"` }],
      })),
    ];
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
      { source: "/blocks/filter-table", destination: "/blocks/issue-table", permanent: true },
      /* The single sign in and sign up pages became whole flows. */
      { source: "/blocks/:name(sign-in|email-sign-in|sign-up|forgot-password|check-email|auth-layout)", destination: "/screens#auth", permanent: true },
      { source: "/screens/:name(sign-in-screen|email-sign-in-screen|split-sign-in-screen|sign-up-screen|forgot-password-screen|check-email-screen)", destination: "/screens#auth", permanent: true },
      /* The seven black and white workspace pages made way for screens studied from real products. */
      { source: "/screens/:name(overview-screen|inbox-screen|issues-screen|issue-detail-screen|board-screen|projects-screen|calendar-screen)", destination: "/screens#workspace", permanent: true },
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
