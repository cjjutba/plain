import { Suspense } from "react";

import { DocsFrame } from "@/components/docs/docs-frame";
import { DocsSidebar } from "@/components/docs/sidebar";
import { KitProviders } from "@/components/site/kit-providers";
import type { NavIndex } from "@/lib/catalog";
import { productNav } from "@/lib/pro-nav";

type Props = { params: Promise<{ product: string }>; children: React.ReactNode };

/*
 * The pages of the parts of a product. They look like the docs, but their
 * sidebar lists one product. Every page carries what its sidebar gets, so it
 * gets that product and nothing else.
 */
export default function ProductLayout({ params, children }: Props) {
  return (
    <DocsFrame
      menu={
        <Suspense>
          <ProductSidebar params={params} menu />
        </Suspense>
      }
      sidebar={
        <Suspense fallback={<div className="hidden w-[264px] shrink-0 lg:block" />}>
          <ProductSidebar params={params} />
        </Suspense>
      }
    >
      <KitProviders>{children}</KitProviders>
    </DocsFrame>
  );
}

const NONE: NavIndex = { docs: [], design: [], groups: [], count: 0, blocks: [], screens: [], icons: 0 };

async function ProductSidebar({ params, menu }: Pick<Props, "params"> & { menu?: boolean }) {
  return <DocsSidebar menu={menu} index={NONE} pro={productNav((await params).product)} icons={[]} aliases={{}} />;
}
