import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPage, BuiltPageLoading } from "@/components/docs/built-page";
import { screenGroups } from "@/components/docs/groups";
import { GroupPage } from "@/components/docs/overview";
import { A } from "@/components/docs/page";
import { ProScreenPage } from "@/components/docs/pro-page";
import { ProBadge } from "@/components/site/pro-badge";
import { screenInfo, screenPrompt } from "@/lib/agent";
import { PRO_SCREENS, PRO_SETS, findProScreen } from "@/lib/pro";
import { SCREENS, SCREEN_CATEGORIES, findScreen, screensIn } from "@/lib/screens";
import { productOf } from "@/lib/showcase";

const GROUPS = [...SCREEN_CATEGORIES, ...PRO_SETS];

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return [...[...SCREENS, ...PRO_SCREENS].map(({ name }) => ({ name })), ...GROUPS.map(({ id }) => ({ name: id }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const group = GROUPS.find((one) => one.id === name);
  if (group) return { title: `${group.label} screens for React`, description: group.text };
  const screen = findScreen(name) ?? findProScreen(name)?.screen;
  return screen ? { title: `${screen.title} screen for React`, description: screen.description } : {};
}

export default function ScreenPage({ params }: Props) {
  return (
    <Suspense fallback={<BuiltPageLoading />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { name } = await params;
  const pro = findProScreen(name);
  if (pro) return <ProScreenPage {...pro} />;
  const groups = screenGroups();
  const group = groups.find((one) => one.id === name);
  if (group) {
    const products = SCREEN_CATEGORIES.filter((c) => c.id === name).flatMap((c) => screensIn(c.id).flatMap((s) => productOf(s.name) ?? []));
    return (
      <GroupPage kind="screen" group={group} text={group.text} all={{ href: "/screens", label: "All" }} groups={groups}>
        {products.length > 0 && (
          <p className="mt-1 text-[14.5px] text-ink-2">
            As a whole product <ProBadge small className="me-0.5 align-middle" />:{" "}
            {products.map((product, n) => (
              <span key={product.slug}>
                {n > 0 && ", "}
                <A href={`/products/${product.slug}`}>{product.title}</A>
              </span>
            ))}
          </p>
        )}
      </GroupPage>
    );
  }
  const screen = findScreen(name);
  if (!screen) notFound();
  const category = SCREEN_CATEGORIES.find((c) => c.id === screen.category)!;
  const product = productOf(name);
  const above = (
    <>
      <A href={`/screens/${category.id}`}>{category.label}</A>
      {product && (
        <>
          , and the way in to the <A href={`/products/${product.slug}`}>{product.title}</A> <ProBadge small className="ml-0.5 align-middle" />
        </>
      )}
    </>
  );
  return <BuiltPage above={above} item={screen} all={SCREENS} info={screenInfo(screen)} prompt={screenPrompt(screen)} />;
}
