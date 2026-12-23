import { Footer } from "@/components/site/footer";
import { FRAME } from "@/components/site/frame";
import { ModeHotkey } from "@/components/site/look";
import { Nav } from "@/components/site/nav";
import { navIndex } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ModeHotkey />
      {/* The home page has rows as wide as the window. The clip keeps them from adding a sideways scroll. */}
      <div className="flex min-h-dvh flex-col overflow-x-clip bg-page text-ink">
        <Nav index={navIndex()} />
        <main className={cn(FRAME, "flex flex-1 flex-col")}>{children}</main>
        <Footer />
      </div>
    </>
  );
}
