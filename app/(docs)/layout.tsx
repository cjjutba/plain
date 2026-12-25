import { DocsFrame } from "@/components/docs/docs-frame";
import { DocsSidebar } from "@/components/docs/sidebar";
import { navIndex } from "@/lib/catalog";
import { iconNav } from "@/lib/icons";
import { ALIASES } from "@/lib/kit-search";
import { proNav } from "@/lib/pro-nav";

/* Docs, components, blocks, screens and icons. The parts of a product have a layout of their own, in app/(product). */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const lists = { index: navIndex(), pro: proNav(), icons: iconNav(), aliases: ALIASES };
  return (
    <DocsFrame menu={<DocsSidebar menu {...lists} />} sidebar={<DocsSidebar {...lists} />}>
      {children}
    </DocsFrame>
  );
}
