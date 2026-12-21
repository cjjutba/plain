import { Footer } from "@/components/site/footer";
import { FRAME } from "@/components/site/frame";
import { ModeHotkey } from "@/components/site/look";
import { Nav } from "@/components/site/nav";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ModeHotkey />
      <div className="min-h-screen bg-page text-ink">
        <Nav />
        <main className={FRAME}>{children}</main>
        <Footer />
      </div>
    </>
  );
}
