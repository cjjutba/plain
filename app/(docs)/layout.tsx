import { DocsSidebar } from "@/components/docs/sidebar";
import { Footer } from "@/components/site/footer";
import { libraryPages } from "@/components/site/library-pages";
import { ModeHotkey } from "@/components/site/look";
import { Nav } from "@/components/site/nav";
import { SkipLink } from "@/components/site/skip-link";
import { navIndex } from "@/lib/catalog";
import { iconNav } from "@/lib/icons";
import { ALIASES } from "@/lib/kit-search";
import { proNav } from "@/lib/pro-nav";
import { CONTENT_ID } from "@/lib/site";

/* Docs and components pages: full width, with the pages of the section on the left. */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const index = navIndex();
  const pro = proNav();
  const icons = iconNav();
  return (
    <>
      <SkipLink />
      <ModeHotkey />
      <div className="min-h-dvh bg-page text-ink">
        <Nav wide library={libraryPages()} menu={<DocsSidebar menu index={index} pro={pro} icons={icons} aliases={ALIASES} />} />
        <div className="lg:flex">
          <DocsSidebar index={index} pro={pro} icons={icons} aliases={ALIASES} />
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
