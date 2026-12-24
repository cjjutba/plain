import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProCard } from "@/components/docs/pro-card";
import { inApp } from "@/components/docs/pro-page";
import { ProStage } from "@/components/docs/pro-stage";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ProBadge } from "@/components/site/pro-badge";
import { ProductIcon } from "@/components/site/product-icon";
import { ProductTabs } from "@/components/site/product-tabs";
import { Button } from "@/components/ui/button";
import { PRO_PRODUCTS, findProduct, flowSlug, partsOfKind, picturesOf, type ProGroup, type ProProduct } from "@/lib/pro";
import { SHOWCASE } from "@/lib/showcase";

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
    <div className="px-5 pt-8 pb-20 sm:px-10 sm:pt-12 sm:pb-28 lg:px-14">
      <Suspense fallback={<div aria-busy className="min-h-dvh" />}>
        <Content {...props} />
      </Suspense>
    </div>
  );
}

const FACTS = [
  ["Code", "React, Tailwind CSS"],
  ["Modes", "Light, dark"],
  ["Sizes", "Computer, phone"],
];

async function Content({ params }: Props) {
  const { product: slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();
  const cover = { id: "cover", label: "The app", live: inApp(product.href), pictures: picturesOf(product.cover) };
  const flows = product.flows.map((flow) => ({ id: flow.id, label: flow.title, live: inApp(flow.href), pictures: picturesOf(`${product.name}-flow-${flow.id}`) }));

  return (
    <>
      <Link href="/products" className="-ml-1 inline-flex items-center gap-1.5 rounded-md px-1 py-1 text-[14px] text-ink-2 transition-colors hover:text-ink focus-ring">
        <ArrowLeftIcon className="size-4" />
        Products
      </Link>
      <header className="mt-6 sm:mt-8">
        <ProductIcon slug={slug} className="size-[72px] rounded-[20px]" />
        <h1 className="mt-6 text-[clamp(30px,4vw,44px)] leading-[1.08] font-semibold tracking-[-0.035em]">
          <span className="align-middle">{product.title}</span> <ProBadge className="ml-1 h-6 px-2.5 align-middle text-[12.5px] tracking-normal" />
        </h1>
        <p className="mt-2.5 text-[17px] leading-relaxed text-ink-2">{SHOWCASE[slug].line}</p>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
          {FACTS.map(([name, value]) => (
            <div key={name}>
              <dt className="text-[13px] text-ink-2">{name}</dt>
              <dd className="mt-0.5 text-[15px] font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <Button asChild size="lg">
            <Link href="/pricing">
              See the price
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/pro">What Pro is</Link>
          </Button>
        </div>
      </header>

      <div className="mt-10 sm:mt-12">
        <ProductTabs
          label={`What is in the ${product.title}`}
          tabs={[
            { id: "preview", label: "Preview", content: <ProStage title={product.title} views={[cover, ...flows]} list="Go through it" /> },
            { id: "flows", label: "Flows", count: flows.length, content: <Flows product={product} /> },
            ...(["screen", "block", "component"] as const).map((kind) => ({ id: `${kind}s`, label: { screen: "Screens", block: "Blocks", component: "Components" }[kind], count: partsOfKind(product, kind).length, content: <Parts product={product} kind={kind} /> })),
          ]}
        />
      </div>
    </>
  );
}

const GRID = "grid gap-4 sm:gap-5 md:grid-cols-2";

function Flows({ product }: { product: ProProduct }) {
  return (
    <div className={GRID}>
      {product.flows.map((flow) => (
        <ProCard key={flow.id} href={`/products/${product.slug}/${flowSlug(flow)}`} title={flow.title} description={flow.text} pictures={picturesOf(`${product.name}-flow-${flow.id}`)} />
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
          {groups.length > 1 && <h2 className="mb-4 text-[19px] font-semibold tracking-[-0.015em]">{group.title}</h2>}
          <div className={GRID}>
            {group.parts.map((part) => (
              <ProCard key={part.name} part={kind !== "screen"} href={`/products/${product.slug}/${part.slug}`} title={part.title} description={part.description} pictures={picturesOf(part.name)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
