import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPage, BuiltPageLoading } from "@/components/docs/built-page";
import { ProScreenPage } from "@/components/docs/pro-page";
import { screenInfo, screenPrompt } from "@/lib/agent";
import { PRO_SCREENS, findProScreen } from "@/lib/pro";
import { SCREENS, findScreen } from "@/lib/screens";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return [...SCREENS, ...PRO_SCREENS].map(({ name }) => ({ name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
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
  const screen = findScreen(name);
  if (!screen) notFound();
  return <BuiltPage kind="screen" item={screen} all={SCREENS} info={screenInfo(screen)} prompt={screenPrompt(screen)} />;
}
