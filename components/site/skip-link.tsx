/** The id of the main part of every page, where the skip link goes. */
export const CONTENT_ID = "content";

/** The first stop of the Tab key on every page. Hidden until it has focus. */
export function SkipLink() {
  return (
    <a
      href={`#${CONTENT_ID}`}
      className="sr-only rounded-pill bg-ink px-4 text-[14px] font-medium text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:h-10 focus:items-center focus:px-4 focus-ring"
    >
      Skip to content
    </a>
  );
}
