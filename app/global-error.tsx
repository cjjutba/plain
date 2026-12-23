"use client";

import { useSyncExternalStore } from "react";

import { FONTS } from "@/app/fonts";
import { DEFAULT_LOOK, getLook, subscribeLook } from "@/lib/look";

import "./globals.css";

/*
 * The root layout itself failed, or a page outside the bar and the footer, so
 * this is a whole document, with the styles, the fonts and the saved look. Next
 * sends it with every page, so it draws its two buttons without the kit's code.
 */
const button = "inline-flex h-10 items-center rounded-pill px-5 text-[15px] font-medium focus-ring";

export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const { mode, density } = useSyncExternalStore(subscribeLook, getLook, () => DEFAULT_LOOK);
  return (
    <html lang="en" data-density={density} className={`${FONTS} ${mode} h-full`}>
      <body className="min-h-full">
        <title>This page did not load · Plain</title>
        <main className="grid min-h-dvh content-center justify-items-start gap-3.5 bg-page px-5 text-ink sm:justify-items-center sm:text-center">
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">This page did not load.</h1>
          <p className="max-w-[52ch] text-[16.5px] leading-relaxed text-ink-2">Something broke on our side. Trying again often fixes it.</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button type="button" onClick={() => retry()} className={`${button} bg-ink text-page`}>
              Try again
            </button>
            {/* A full load on purpose: what is on the page now is broken. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className={`${button} border border-line`}>
              Go to the home page
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
