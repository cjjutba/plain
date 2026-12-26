import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { HowToGet, inApp, isExact, liveOf, stageOf } from "@/components/docs/pro-page";
import { EyeIcon } from "@/components/icons/eye";
import { SaveButton } from "@/components/site/account/save-button";
import { GUTTER } from "@/components/site/frame";
import { NewBadge, NewScript } from "@/components/site/new-badge";
import { PreviewLink } from "@/components/site/preview-link";
import { ProBadge } from "@/components/site/pro-badge";
import { ProInstall } from "@/components/site/pro-install";
import { PieceCard } from "@/components/site/piece-card";
import type { Piece } from "@/components/site/product-dialog";
import { ProductPreview } from "@/components/site/product-preview";
import { ProductIcon } from "@/components/site/product-icon";
import { ProductPieces } from "@/components/site/product-pieces";
import { ProductTabs } from "@/components/site/product-tabs";
import { Showcase } from "@/components/site/showcase";
import { Button } from "@/components/ui/button";
import { newUntil } from "@/lib/new";
import { PRICE } from "@/lib/pricing";
import { PRO_PRODUCTS, findProduct, flowSlug, partsOfKind, picturesOf, piecesOf, type ProGroup, type ProProduct } from "@/lib/pro";
import { SHOWCASE, moreLike } from "@/lib/showcase";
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
  const { line, video, added } = SHOWCASE[slug];
  const until = newUntil(added);

  return (
    <>
      <NewScript untils={[until]} />
      <header>
        <ProductIcon slug={slug} className="mb-4 size-16 sm:mb-5 sm:size-20" />
        <h1 className="text-[min(8vw,40px)] leading-[1.1] font-medium tracking-[-0.035em] text-balance">
          {product.title} <ProBadge className="relative -top-0.5 ms-1.5 align-middle" /> <NewBadge until={until} className="relative -top-0.5 align-middle" />
        </h1>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
          <p className="text-[16px] text-balance text-ink-2 sm:text-[17px]">{line}</p>
          <Link href="/pricing" className="rounded-[4px] text-[14px] text-ink-2 underline decoration-line underline-offset-4 transition-colors hover:text-ink focus-ring pro:hidden">
            From ${PRICE.yearly} a year
          </Link>
        </div>
        <ProInstall id="get-it" names={[`${product.name}-app`]} className="mt-5 scroll-mt-20" />
      </header>

      <div className="mt-6 lg:mt-4">
        <ProductPieces home={home} pieces={piecesFor(product)} product={product.title} icon={<ProductIcon slug={slug} />} getIt={<HowToGet />}>
          <ProductTabs
            home={home}
            label={`What is in the ${product.title}`}
            end={
              <>
                <SaveButton icon name={home.slice(1)} title={product.title} />
                <Button asChild size="md" className="@max-[700px]:w-9 @max-[700px]:px-0!">
                  <PreviewLink slug={slug} live={inApp(product.href)} title="View preview in a new tab">
                    <EyeIcon />
                    <span className="@max-[700px]:sr-only">View preview</span>
                  </PreviewLink>
                </Button>
              </>
            }
            tabs={[
              { id: "preview", label: "Preview", content: <ProductPreview {...stageOf(product)} video={video} /> },
              { id: "flows", label: "Flows", count: product.flows.length, content: <Flows product={product} /> },
              ...(["screen", "block", "component"] as const).map((kind) => ({ id: `${kind}s`, label: { screen: "Screens", block: "Blocks", component: "Components" }[kind], count: partsOfKind(product, kind).length, content: <Parts product={product} kind={kind} /> })),
            ]}
          />
        </ProductPieces>
      </div>

      <section aria-labelledby="more" className="mt-20 sm:mt-28">
        <h2 id="more" className="mb-5 text-[22px] font-medium tracking-[-0.025em] sm:mb-6">
          More products
        </h2>
        {/* There are six, so every row is full. */}
        <Showcase products={moreLike(slug)} className="3xl:grid-cols-3" />
      </section>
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
    exact: isExact(piece),
    pictures: picturesOf(piece.picture),
    goesWith: piece.kind === "flow" ? piece.flow.parts.flatMap((name) => slugs.get(name) ?? []) : product.flows.filter((flow) => flow.parts.includes(piece.part.name)).map(flowSlug),
    item: piece.kind === "flow" ? undefined : piece.part.name,
  }));
}

/* Three in a row on a computer, and more on a large screen. On a phone two pages fit beside each other, and a part needs the whole row. */
const GRID = "grid gap-x-3 gap-y-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3 3xl:grid-cols-4";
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
