import { availableParallelism } from "node:os";

import type { NextConfig } from "next";

import { FORWARDED, forwardedPath } from "./lib/accounts";
import { SITE_URL } from "./lib/site";

/*
 * On Cloudflare every page is a file, made once in the build, and only /mcp runs
 * code. See docs/CLOUDFLARE.md. A route that runs on a server is named
 * route.server.ts, so the static build leaves it out.
 */
const STATIC = process.env.PLAIN_STATIC === "1";

/*
 * Next cuts the list of pages into one piece for each worker, in order, and a worker
 * that is done early gets nothing more. Pages of a kind are together and some take ten
 * times longer than others, so twice as many workers as cores keeps every core busy.
 */
const WORKERS = availableParallelism() * 2;

const nextConfig: NextConfig = {
  ...(STATIC
    ? { output: "export", pageExtensions: ["tsx", "ts"], typescript: { ignoreBuildErrors: true }, experimental: { useCache: true, cpus: WORKERS }, env: { NEXT_PUBLIC_STATIC: "1" } }
    : { cacheComponents: true, partialPrefetching: true, pageExtensions: ["server.ts", "tsx", "ts"] }),
  /*
   * The component pages, the MCP server and the markdown routes print files
   * from disk as source, so those files have to ship with each of them.
   */
  outputFileTracingIncludes: {
    "/components/*": ["./components/ui/**/*", "./components/docs/examples/**/*"],
    "/api/source/*": ["./components/screens/**/*"],
    "/icons/*": ["./components/icons/**/*"],
    "/mcp": ["./components/ui/**/*", "./components/blocks/**/*", "./components/screens/**/*", "./components/icons/**/*", "./lib/*.ts", "./registry/plain/tokens.css"],
    "/api/registry/*": ["./public/r/*.json"],
    "/api/markdown/*": ["./components/ui/**/*"],
    "/api/markdown/screens/*": ["./components/screens/**/*"],
    "/api/markdown/icons/*": ["./components/icons/**/*"],
    "/llms.txt": ["./registry/plain/tokens.css"],
  },
  /*
   * Nothing here is private, so these are the plain defaults: no guessing at
   * file types, no full address sent to other sites, no framing by them, and
   * no device access. /view is framed by the site itself.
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
      /*
       * Without this a browser asks again for every picture and video on every visit. Their
       * names stay the same when they are taken again, so it is a day and not for good.
       */
      {
        source: "/:folder(pro|home|shots|people|skill-pictures|thumbs)/:file(.+\\.(?:avif|webp|jpg|png|svg|mp4))",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      /* The page is the one to index, not its markdown copy. */
      ...["components", "screens", "icons"].map((section) => ({
        source: `/${section}/:name([a-z0-9-]+).md`,
        headers: [{ key: "Link", value: `<${SITE_URL}/${section}/:name>; rel="canonical"` }],
      })),
    ];
  },
  /* /components/button.md is the button page as markdown, for agents. */
  async rewrites() {
    return {
      /* A screen comes with all its parts in one file. Before the files, because public/r has one of that name without them. */
      beforeFiles: [{ source: "/r/:name([a-z0-9-]+-screen).json", destination: "/api/registry/:name" }],
      afterFiles: [
        { source: "/components/:name([a-z0-9-]+).md", destination: "/api/markdown/:name" },
        { source: "/screens/:name([a-z0-9-]+).md", destination: "/api/markdown/screens/:name" },
        { source: "/icons/:name([a-z0-9-]+).md", destination: "/api/markdown/icons/:name" },
        /* Accounts and buying are answered by a server of their own. docs/ACCOUNTS.md */
        ...(process.env.ACCOUNTS_URL ? FORWARDED.map((path) => ({ source: path.replace("*", ":path*"), destination: `${process.env.ACCOUNTS_URL}${forwardedPath(path.replace("*", ":path*"))}` })) : []),
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [
      /* The showcase had one app, which is gone. */
      { source: "/showcase", destination: "/products", permanent: false },
      { source: "/apps/:path*", destination: "/products", permanent: false },
      /* Each set of Pro screens is a group on the screens page, like the free ones. */
      { source: "/products/:set(billing|booking|money|applications|studio|console)", destination: "/screens/:set", permanent: true },
      /* The free blocks are gone. A name may come back for a block of a product, so a browser does not keep these. */
      { source: "/blocks/:name(layout|settings|data|ai|filter-table|activity-feed|agent-steps|analytics|api-keys|app-shell|approval-card|billing|board|chat-composer|chat-thread|comments|danger-zone|detail-panel|event-calendar|issue-table|notification-panel|page-header|plan-picker|settings-group|team-members)", destination: "/blocks", permanent: false },
      { source: "/blocks/:name(auth|provider-buttons|verify-code)", destination: "/screens/auth", permanent: false },
      { source: "/blocks/:name(onboarding|create-workspace|setup-checklist)", destination: "/screens/onboarding", permanent: false },
      /* The single sign in and sign up pages became whole flows. */
      { source: "/blocks/:name(sign-in|email-sign-in|sign-up|forgot-password|check-email|auth-layout)", destination: "/screens/auth", permanent: true },
      { source: "/screens/:name(sign-in-screen|email-sign-in-screen|split-sign-in-screen|sign-up-screen|forgot-password-screen|check-email-screen)", destination: "/screens/auth", permanent: true },
      /* The first screens, in Plain's own look. The ones with a look of their own took their place. */
      { source: "/screens/onboarding-screen", destination: "/screens/onboarding", permanent: true },
      { source: "/screens/:name(overview-screen|inbox-screen|issues-screen|issue-detail-screen|board-screen|projects-screen|calendar-screen|ask-screen|chat-screen|settings-screen|plans-screen|status-screen)", destination: "/screens", permanent: true },
      { source: "/try/:name(onboarding-screen|overview-screen|inbox-screen|issues-screen|issue-detail-screen|board-screen|projects-screen|calendar-screen|ask-screen|chat-screen|settings-screen|plans-screen|status-screen)", destination: "/screens", permanent: true },
      /* Ten design system pages became five. */
      { source: "/design-system/:name(shadows|layers)", destination: "/design-system/colour#:name", permanent: true },
      { source: "/design-system/spacing", destination: "/design-system/typography#grid", permanent: true },
      { source: "/design-system/radius", destination: "/design-system/typography#radius", permanent: true },
      { source: "/design-system/focus", destination: "/design-system/iconography#focus", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      ...(STATIC && { "**/app/**/{opengraph-image,robots,sitemap}.{ts,tsx}": { loaders: ["./scripts/force-static-loader.cjs"] } }),
    },
  },
};

export default nextConfig;
