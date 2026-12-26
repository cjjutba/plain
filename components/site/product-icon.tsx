import { PRODUCT_LOGOS } from "@/lib/product-logos";

import { LogoTile } from "./logo-tile";

/** The logo of a product by the name in its address. */
export const ProductIcon = ({ slug, className }: { slug: string; className?: string }) => <LogoTile logo={PRODUCT_LOGOS[slug]} className={className} />;
