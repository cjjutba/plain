import type { Stop } from "@/components/site/tour";
import { flowSlug, picturesOf, type ProProduct } from "@/lib/pro";

/** The flows of a product as stops of a tour, the ones named first, in that order. Without names it is all of them. */
export function tourOf(product: ProProduct, ids?: string[]): Stop[] {
  const flows = ids ? ids.flatMap((id) => product.flows.find((flow) => flow.id === id) ?? []) : product.flows;
  return (flows.length ? flows : product.flows).map((flow) => ({
    id: flow.id,
    title: flow.title,
    text: flow.text,
    href: `/products/${product.slug}/${flowSlug(flow)}`,
    pictures: picturesOf(`${product.name}-flow-${flow.id}`),
  }));
}
