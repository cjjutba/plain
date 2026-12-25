import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { HowToGet, inApp, liveOf } from "@/components/docs/pro-page";
import { ProStage } from "@/components/docs/pro-stage";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { GUTTER } from "@/components/site/frame";
import { ProBadge } from "@/components/site/pro-badge";
import { PieceCard } from "@/components/site/piece-card";
import type { Piece } from "@/components/site/product-dialog";
import { ProductIcon } from "@/components/site/product-icon";
import { ProductPieces } from "@/components/site/product-pieces";
import { ProductTabs } from "@/components/site/product-tabs";
import { Button } from "@/components/ui/button";
import { PRO_PRODUCTS, findProduct, flowSlug, partsOfKind, picturesOf, piecesOf, type ProFlow, type ProGroup, type ProProduct } from "@/lib/pro";
import { SHOWCASE } from "@/lib/showcase";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ product: string }> };

export function generateStaticParams() {
  return PRO_PRODUCTS.map((product) => ({ product: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product: slug } = await params;
  const product = findProduct(slug);
  return product ? { title: product.title, description: product.description } : {};
}

export default function ProductPage(props: Props) {
  return (
    <div className={cn(GUTTER, "pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pt-6")}>
      <Suspense fallback={<div aria-busy className="min-h-dvh" />}>
        <Content {...props} />
      </Suspense>
    </div>
  );
}

async function Content({ params }: Props) {
  const { product: slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();
  const home = `/products/${slug}`;
  const name = (flow: ProFlow) => `${product.name}-flow-${flow.id}`;
  const { line, start } = SHOWCASE[slug];
  const cover = { id: "cover", label: "The app", live: inApp(product.href), pictures: picturesOf(product.cover), name: product.cover };
  const flows = product.flows.map((flow) => ({ id: flow.id, label: flow.title, live: inApp(flow.href), pictures: picturesOf(name(flow)), name: name(flow) }));
  const screens = partsOfKind(product, "screen").filter((part) => start || part.name !== product.cover).map((part) => ({ id: part.slug, label: part.title, live: `/view/${part.name}`, pictures: picturesOf(part.name), name: part.name, unlisted: true }));

  return (
    <>
      <header>
        <h1 className="text-[min(8vw,40px)] leading-[1.1] font-medium tracking-[-0.035em] text-balance">
          {product.title} <ProBadge className="relative -top-0.5 ms-1.5 align-middle" />
        </h1>
        <p className="mt-2.5 text-[16px] text-balance text-ink-2 sm:text-[17px]">{line}</p>
      </header>

      <div className="relative mt-6 sm:mt-8 lg:mt-3">
        {/* In the row of the tabs where there is room for both. */}
        <div className="mb-5 lg:absolute lg:top-2 lg:right-0 lg:mb-0">
          <Button asChild>
            <Link href="/pricing">
              See the price
              <ArrowRightIcon />
            </Link>
          </Button>
        </div>
        <ProductPieces home={home} pieces={piecesFor(product)} product={product.title} icon={<ProductIcon slug={slug} />} getIt={<HowToGet />}>
          <ProductTabs
            home={home}
            label={`What is in the ${product.title}`}
            tabs={[
              { id: "preview", label: "Preview", content: <ProStage title={product.title} product={product.name} start={start} views={[...(start ? [] : [cover]), ...flows, ...screens]} list="Go through it" /> },
              { id: "flows", label: "Flows", count: flows.length, content: <Flows product={product} /> },
              ...(["screen", "block", "component"] as const).map((kind) => ({ id: `${kind}s`, label: { screen: "Screens", block: "Blocks", component: "Components" }[kind], count: partsOfKind(product, kind).length, content: <Parts product={product} kind={kind} /> })),
            ]}
          />
        </ProductPieces>
      </div>
    </>
  );
}

/** What the dialogs show, and which other ones each leads to. */
function piecesFor(product: ProProduct): Piece[] {
  const slugs = new Map(product.groups.flatMap((group) => group.parts.map((part) => [part.name, part.slug] as const)));
  return piecesOf(product).map((piece) => ({
    slug: piece.slug,
    kind: piece.kind,
    title: piece.title,
    text: piece.description,
    live: liveOf(piece),
    pictures: picturesOf(piece.picture),
    goesWith: piece.kind === "flow" ? piece.flow.parts.flatMap((name) => slugs.get(name) ?? []) : product.flows.filter((flow) => flow.parts.includes(piece.part.name)).map(flowSlug),
  }));
}

/* Three in a row on a computer, and more on a large screen. On a phone two pages fit beside each other, and a part needs the whole row. */
const GRID = "grid gap-x-3 gap-y-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-6";
const PAGES = `${GRID} grid-cols-2`;

function Flows({ product }: { product: ProProduct }) {
  return (
    <div className={PAGES}>
      {product.flows.map((flow) => (
        <PieceCard key={flow.id} href={`/products/${product.slug}/${flowSlug(flow)}`} title={flow.title} pictures={picturesOf(`${product.name}-flow-${flow.id}`)} />
      ))}
    </div>
  );
}

/** The parts of one kind, under the names of their groups when there is more than one. */
function Parts({ product, kind }: { product: ProProduct; kind: ProGroup["kind"] }) {
  const groups = product.groups.filter((group) => group.kind === kind);
  return (
    <div className="grid gap-12">
      {groups.map((group) => (
        <section key={group.id} aria-label={group.title}>
          {groups.length > 1 && <h2 className="mb-4 text-[17px] font-medium tracking-[-0.015em]">{group.title}</h2>}
          <div className={kind === "screen" ? PAGES : GRID}>
            {group.parts.map((part) => (
              <PieceCard key={part.name} part={kind !== "screen"} href={`/products/${product.slug}/${part.slug}`} title={part.title} pictures={picturesOf(part.name)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
