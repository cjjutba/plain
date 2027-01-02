import type { Metadata } from "next";

import { GUTTER } from "@/components/site/frame";
import { Logo } from "@/components/site/logo";
import { NotFoundMessage } from "@/components/site/message";

export const metadata: Metadata = { title: "Not found", description: "There is no page at this address.", robots: { index: false }, alternates: { canonical: null } };

/*
 * For an address that matches no route. Next sends this along with every page,
 * so it has the logo and links but not the whole bar.
 */
export default function NotFound() {
  return (
    <div className="min-h-dvh bg-page text-ink">
      {/* Inside the app the bar has the logo. */}
      <header className={`${GUTTER} flex h-16 items-center in-data-shell:hidden`}>
        <Logo />
      </header>
      <main>
        <NotFoundMessage />
      </main>
    </div>
  );
}
