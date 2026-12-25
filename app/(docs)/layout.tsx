import { DocsFrame } from "@/components/docs/docs-frame";
import { DocsSidebar } from "@/components/docs/sidebar";
import { navIndex } from "@/lib/catalog";
import { ALIASES } from "@/lib/kit-search";
import { proNav } from "@/lib/pro-nav";

/* Docs and components. The screens and the blocks are in app/(site), without a sidebar. The icons and the parts of a product have a layout of their own, in app/(icons) and app/(product). */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const lists = { index: navIndex(), pro: proNav(), icons: [], aliases: ALIASES };
  return (
    <DocsFrame menu={<DocsSidebar menu {...lists} />} sidebar={<DocsSidebar {...lists} />}>
      {children}
    </DocsFrame>
  );
}
