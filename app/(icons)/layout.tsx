import { DocsFrame } from "@/components/docs/docs-frame";
import { DocsSidebar } from "@/components/docs/sidebar";
import { NO_NAV } from "@/lib/catalog";
import { iconNav } from "@/lib/icons";

/*
 * The pages of the icons. They look like the docs, but their sidebar lists only
 * icons. Every page carries what its sidebar gets, and there are over 1,500 of
 * them, so they get nothing else.
 */
export default function IconsLayout({ children }: { children: React.ReactNode }) {
  const lists = { index: NO_NAV, pro: { components: [], blocks: [], screens: [], products: [] }, icons: iconNav(), aliases: {} };
  return (
    <DocsFrame menu={<DocsSidebar menu {...lists} />} sidebar={<DocsSidebar {...lists} />}>
      {children}
    </DocsFrame>
  );
}
