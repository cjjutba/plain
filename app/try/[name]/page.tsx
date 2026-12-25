import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { inApp, stageOf } from "@/components/docs/pro-page";
import { ProductWindow } from "@/components/site/product-window";
import { TryWindow } from "@/components/site/try-window";
import { PRO_PRODUCTS, findProduct } from "@/lib/pro";
import { SCREENS, findScreen } from "@/lib/screens";
import { stillOf } from "@/lib/shots";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return [...SCREENS.map(({ name }) => ({ name })), ...PRO_PRODUCTS.map(({ slug }) => ({ name: slug }))];
}

/* The page of the screen or the product is the one to index. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const product = findProduct(name);
  const item = product ?? findScreen(name);
  return { title: item && `${product ? "Preview of the" : "Try"} ${item.title}`, description: item?.description, robots: { index: false }, alternates: { canonical: `/${product ? "products" : "screens"}/${name}` } };
}

/** One screen or product to use, as large as the window. The pictures of a screen and the page of a product lead here. */
export default function TryPage({ params }: Props) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { name } = await params;
  const product = findProduct(name);
  if (product) return <ProductWindow home={`/products/${name}`} {...stageOf(product)} live={inApp(product.href)} />;
  const screen = findScreen(name);
  if (!screen) notFound();
  return <TryWindow name={name} title={screen.title} mode={screen.mode} still={screen.mode && { mode: screen.mode, phone: stillOf(name, screen.mode).phone }} />;
}
