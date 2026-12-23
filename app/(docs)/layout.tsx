import { DocsSidebar } from "@/components/docs/sidebar";
import { Footer } from "@/components/site/footer";
import { ModeHotkey } from "@/components/site/look";
import { Nav } from "@/components/site/nav";
import { SkipLink } from "@/components/site/skip-link";
import { navIndex } from "@/lib/catalog";
import { CONTENT_ID } from "@/lib/site";

/* Docs and components pages: full width, with the tree on the left. */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const index = navIndex();
  return (
    <>
      <SkipLink />
      <ModeHotkey />
      <div className="min-h-dvh bg-page text-ink">
        <Nav wide index={index} menu={<DocsSidebar index={index} className="h-auto border-r-0 bg-transparent" />} />
        <div className="lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
          <div className="sticky top-[calc(4rem+1px)] hidden h-[calc(100dvh-4rem-1px)] lg:block">
            <DocsSidebar index={index} />
          </div>
          {/* As tall as the window under the bar, so the footer rests at the bottom of a short page. */}
          <div className="flex min-h-[calc(100dvh-4rem-1px)] min-w-0 flex-col">
            <main id={CONTENT_ID} className="flex-1 outline-none">{children}</main>
            <Footer wide />
          </div>
        </div>
      </div>
    </>
  );
}
