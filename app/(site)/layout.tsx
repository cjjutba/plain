import { Footer } from "@/components/site/footer";
import { KitProviders } from "@/components/site/kit-providers";
import { libraryPages } from "@/components/site/library-pages";
import { ModeHotkey } from "@/components/site/look";
import { MotionProvider } from "@/components/site/motion";
import { Nav } from "@/components/site/nav";
import { SkipLink } from "@/components/site/skip-link";
import { CONTENT_ID } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <KitProviders>
        <SkipLink />
        <ModeHotkey />
        {/* Pages are as wide as the window, and one that needs a column sets it itself. The clip keeps rows that run past the sides from adding a sideways scroll. */}
        <div className="flex min-h-dvh flex-col overflow-x-clip bg-page text-ink">
          <Nav library={libraryPages()} />
          <main id={CONTENT_ID} className="flex flex-1 flex-col outline-none">{children}</main>
          <Footer />
        </div>
      </KitProviders>
    </MotionProvider>
  );
}
