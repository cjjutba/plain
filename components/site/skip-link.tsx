"use client";

import { CONTENT_ID } from "@/lib/site";

/*
 * The main part takes focus for the skip link alone. With a tabindex all the
 * time, a click on any plain text would focus it, and the next Tab would go
 * back to the first link of the page.
 */
function focusContent() {
  const main = document.getElementById(CONTENT_ID);
  if (!main) return;
  main.tabIndex = -1;
  main.addEventListener("blur", () => main.removeAttribute("tabindex"), { once: true });
  main.focus({ preventScroll: true });
}

/** The first stop of the Tab key on every page. Hidden until it has focus. */
export function SkipLink() {
  return (
    <a
      href={`#${CONTENT_ID}`}
      onClick={focusContent}
      className="sr-only rounded-pill bg-ink px-4 text-[14px] font-medium text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:h-10 focus:items-center focus:px-4 focus-ring"
    >
      Skip to content
    </a>
  );
}
