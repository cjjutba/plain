/* What the scripts that take pictures share. */

/* The menu that picks a view is not part of the screen, and neither are the tools of the dev server. */
export const HIDE = '[data-react-grab], nextjs-portal, div:has(> [aria-label="View to show"]), div:has(> [aria-label="Step to show"]) { display: none !important }';

/** Takes --url and its value out of the arguments. */
export function siteUrl(args: string[], port: number) {
  const at = args.indexOf("--url");
  return at < 0 ? `http://localhost:${port}` : args.splice(at, 2)[1];
}

/** Works through a queue, four at a time unless it says otherwise. */
export const fourAtOnce = <T>(queue: T[], work: (one: T) => Promise<unknown>, lanes = 4) =>
  Promise.all(
    Array.from({ length: lanes }, async () => {
      for (let one = queue.shift(); one; one = queue.shift()) await work(one);
    }),
  );
