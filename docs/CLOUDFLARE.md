# The site on Cloudflare

The site can run on Cloudflare Workers next to Vercel. Vercel is still the live
one until CJ switches the domain.

Every page is a file, made once in the build. Cloudflare sends files for free with
no daily limit. Only `/mcp` and the pages of the icons run code, in `cloudflare-worker.ts`. That Worker also passes the
addresses of accounts and buying on to the Worker `plain-pro`, which has to be deployed
first (`docs/ACCOUNTS.md`).

## Commands

```bash
pnpm build:cloudflare      # writes out/ (the files) and .cloudflare/ (the MCP server)
pnpm preview:cloudflare    # runs both at http://localhost:8787
E2E_URL=http://localhost:8787 pnpm test:browsers --project=chromium
```

Two variables are read in the build:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The address of the copy, with no slash at the end. Install commands and links use it |
| `NEXT_PUBLIC_PREVIEW` | `1` on every copy that is not the live site. It asks search engines to stay away |

## How the two builds differ

`PLAIN_STATIC=1` turns on Next's static export in `next.config.ts`. An export has no
server, so `scripts/cloudflare.ts` does those parts:

- A file named `route.server.ts` is only in the Vercel build. The script writes the
  same answers as files: the markdown pages, `/api/library`, the code of each screen in `/api/source/` and `/llms.txt`. A new
  route needs a line in the script, or a place in `cloudflare-worker.ts`.
- `redirects()` becomes `_redirects`. A rule Cloudflare can't say stops the build.
- `headers()` becomes `_headers`. The rule for every path is copied. Any other rule has to
  be added to the script by hand.
- Next writes the frame and the sidebar of each page as files next to it. Where all pages of
  a kind have the same ones, the script keeps one in `out/parts/` and `_redirects` sends the
  others to it. That saves about 2,800 files.
- An icon makes seven files, so they are put into packs in `out/packs/`, eight icons in one. The
  Worker takes a file out of its pack at the address it always had (`lib/icon-packs.ts`). An icon adds an
  eighth of a file, so thousands more fit. The headers are in the pack with each file.
- A page that doesn't exist answers 404 without `proxy.ts`, because there is no file.
- Cache Components and Partial Prefetching are off, because an export doesn't
  support them.

## Set up in Cloudflare

Workers & Pages, Create, import the repository `plain`, then:

| Setting | Value |
| --- | --- |
| Project name | `plain-site`, the same as in `wrangler.jsonc` |
| Build command | `pnpm build:cloudflare` |
| Deploy command | `npx wrangler deploy` |
| Builds for other branches | Off |
| Build variables | The two above, and `NODE_VERSION` set to `24` |

To close the copy to strangers, open the Worker, then the Access tab, and choose
to protect this Worker. That covers its files too.

## Limits on the free plan

Read on 24 December 2026. Check them again before relying on one.

| What | Free | Here |
| --- | --- | --- |
| [Files](https://developers.cloudflare.com/workers/platform/limits/) | 20,000, each up to 25 MB | About 12,900: 6,500 in `public/`, mostly pictures, and 4 for each page that is not an icon. `pnpm check:size` fails above 18,000 |
| [Build time](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/) | 3,000 minutes a month, one build at a time | A few minutes each |
| Requests that run code | 100,000 a day | `/mcp`, the pages of single icons and their registry files. `IconLink` loads a page ahead only when someone points at it, and `@plain/icons` holds every icon in one file, to keep this low. Other files don't count |
| Computing time for one request to `/mcp` | 10 ms | Most answers take 4 to 10 ms on a laptop, and the first one more. Watch it in the Worker's metrics |
