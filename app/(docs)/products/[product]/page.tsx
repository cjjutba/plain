import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BuiltPageLoading } from "@/components/docs/built-page";
import { ProCard } from "@/components/docs/pro-card";
import { Jump, inApp, countsOf } from "@/components/docs/pro-page";
import { ProStage } from "@/components/docs/pro-stage";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ProBadge } from "@/components/site/pro-badge";
import { Button } from "@/components/ui/button";
import { PRO_PRODUCTS, PRO_SETS, findProduct, flowSlug, picturesOf, type ProProduct, type ProSet } from "@/lib/pro";

type Props = { params: Promise<{ product: string }> };

export function generateStaticParams() {
  return [...PRO_PRODUCTS.map((product) => ({ product: product.slug })), ...PRO_SETS.map((set) => ({ product: set.id }))];
}

const setOf = (id: string) => PRO_SETS.find((set) => set.id === id);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product: slug } = await params;
  const product = findProduct(slug);
  if (product) return { title: product.title, description: product.description };
  const set = setOf(slug);
  return set ? { title: `${set.label} screens`, description: `${set.screens.length} screens in Plain Pro. ${set.text}` } : {};
}

export default function ProductPage(props: Props) {
  return (
    <Suspense fallback={<BuiltPageLoading />}>
      <Content {...props} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { product: slug } = await params;
  const product = findProduct(slug);
  if (product) return <Product product={product} />;
  const set = setOf(slug);
  if (set) return <SetPage set={set} />;
  notFound();
}

function Head({ title, text, facts }: { title: string; text: string; facts: string }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="mb-2 text-[14px] text-ink-2">
          <Link href="/products" className="rounded-sm text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand focus-ring">
            Products
          </Link>
        </p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">{title}</h1>
          <ProBadge className="h-6 px-2.5 text-[12.5px]" />
        </div>
        <p className="mt-3.5 max-w-[62ch] text-[16.5px] leading-relaxed text-ink-2">{text}</p>
        <p className="mt-2 max-w-[62ch] text-[14.5px] text-ink-2">{facts}</p>
      </div>
      <Button asChild size="lg">
        <Link href="/pricing">
          See the price
          <ArrowRightIcon />
        </Link>
      </Button>
    </header>
  );
}

const GROUP = "scroll-mt-8 text-[19px] font-semibold tracking-[-0.015em]";

function Product({ product }: { product: ProProduct }) {
  const home = `/products/${product.slug}`;
  const cover = { id: "cover", label: "The app", live: inApp(product.href), pictures: picturesOf(product.cover) };
  const screens = product.groups.filter((group) => group.kind === "screen");
  const parts = product.groups.filter((group) => group.kind !== "screen");
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <Head title={product.title} text={product.description} facts={`${countsOf(product)}. All in one look, for light, dark, computer and phone.`} />
      <Jump items={[{ href: "#flows", label: "Flows", count: product.flows.length }, ...[...screens, ...parts].map((group) => ({ href: `#${group.id}`, label: group.title, count: group.parts.length }))]} />

      <div className="mt-8">
        <ProStage title={product.title} views={[cover, ...product.flows.map((flow) => ({ id: flow.id, label: flow.title, live: inApp(flow.href), pictures: picturesOf(`${product.name}-flow-${flow.id}`) }))]} list="Go through it" />
      </div>

      <section aria-labelledby="flows" className="mt-16">
        <h2 id="flows" className={GROUP}>
          Flows
        </h2>
        <p className="mt-1 text-[14px] text-ink-2">Everything someone does in it, in the order they meet it.</p>
        <ol className="mt-5 grid gap-x-10 border-t border-line sm:grid-cols-2">
          {product.flows.map((flow, n) => (
            <li key={flow.id} className="border-b border-line">
              <Link href={`${home}/${flowSlug(flow)}`} className="group -mx-3 flex h-full gap-4 rounded-lg px-3 py-3.5 transition-colors hover:bg-hover focus-ring">
                <span className="w-5 shrink-0 pt-px text-right font-mono text-[12.5px] leading-6 text-ink-2 tabular-nums">{n + 1}</span>
                <span>
                  <span className="block text-[15px] leading-6 font-medium">{flow.title}</span>
                  <span className="block text-[14px] leading-relaxed text-ink-2">{flow.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {[...screens, ...parts].map((group) => (
        <section key={group.id} aria-labelledby={group.id} className="mt-16">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 id={group.id} className={GROUP}>
              {group.title}
            </h2>
            <p className="text-[14px] text-ink-2">{group.text}</p>
          </div>
          <div className={group.kind === "screen" ? "mt-5 grid gap-4 md:grid-cols-2 2xl:grid-cols-3" : "mt-5 grid gap-4 md:grid-cols-2"}>
            {group.parts.map((part) => (
              <ProCard key={part.name} part={group.kind !== "screen"} href={`${home}/${part.slug}`} title={part.title} description={part.description} pictures={picturesOf(part.name)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function SetPage({ set }: { set: ProSet }) {
  const views = set.screens.reduce((sum, screen) => sum + screen.views.length, 0);
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <Head title={set.label} text={set.text} facts={`${set.screens.length} screens with ${views} pages and states between them. Each has a look of its own.`} />
      <div className="mt-10 grid gap-4 xl:grid-cols-2">
        {set.screens.map((screen) => (
          <ProCard key={screen.name} href={`/screens/${screen.name}`} title={screen.title} description={screen.description} pictures={picturesOf(screen.name)} mode={screen.mode} />
        ))}
      </div>
    </div>
  );
}
