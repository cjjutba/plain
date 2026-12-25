import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPageLoading } from "@/components/docs/built-page";
import { ProPiecePage } from "@/components/docs/pro-page";
import { ahead } from "@/lib/ahead";
import { PRO_PRODUCTS, findProduct, piecesOf } from "@/lib/pro";

type Props = { params: Promise<{ product: string; piece: string }> };

export function generateStaticParams() {
  return ahead(PRO_PRODUCTS.flatMap((product) => piecesOf(product).map((piece) => ({ product: product.slug, piece: piece.slug }))));
}

async function find({ params }: Props) {
  const { product: slug, piece: name } = await params;
  const product = findProduct(slug);
  const piece = product && piecesOf(product).find((one) => one.slug === name);
  return product && piece && { product, piece };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const found = await find(props);
  return found ? { title: `${found.piece.title}, ${found.product.title}`, description: found.piece.description } : {};
}

export default function PiecePage(props: Props) {
  return (
    <Suspense fallback={<BuiltPageLoading />}>
      <Content {...props} />
    </Suspense>
  );
}

async function Content(props: Props) {
  const found = await find(props);
  if (!found) notFound();
  return <ProPiecePage {...found} />;
}
