import { Footer } from "@/components/site/footer";
import { FRAME } from "@/components/site/frame";
import { ModeHotkey } from "@/components/site/look";
import { Nav } from "@/components/site/nav";
import { CONTENT_ID, SkipLink } from "@/components/site/skip-link";
import { navIndex } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipLink />
      <ModeHotkey />
      <div className="flex min-h-dvh flex-col bg-page text-ink">
        <Nav index={navIndex()} />
        <main id={CONTENT_ID} tabIndex={-1} className={cn(FRAME, "flex flex-1 scroll-mt-16 flex-col outline-none")}>{children}</main>
        <Footer />
      </div>
    </>
  );
}
