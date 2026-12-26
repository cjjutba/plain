import { Footer } from "@/components/site/footer";
import { WIDTH } from "@/components/site/frame";
import { libraryPages } from "@/components/site/library-pages";
import { ModeHotkey } from "@/components/site/look";
import { Nav } from "@/components/site/nav";
import { SkipLink } from "@/components/site/skip-link";
import { CONTENT_ID } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Full width, with the pages of the section on the left. `menu` is the same list in the phone menu. */
export function DocsFrame({ sidebar, menu, children }: { sidebar: React.ReactNode; menu: React.ReactNode; children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <ModeHotkey />
      <div className="relative min-h-dvh bg-page text-ink">
        <Nav wide library={libraryPages()} menu={menu} />
        <div className={cn(WIDTH, "lg:flex")}>
          {sidebar}
          {/* As tall as the window under the bar, so the footer rests at the bottom of a short page. */}
          <div className="flex min-h-[calc(100dvh-4rem-1px)] min-w-0 flex-1 flex-col">
            <main id={CONTENT_ID} className="flex-1 outline-none">{children}</main>
            <Footer wide />
          </div>
        </div>
      </div>
    </>
  );
}
