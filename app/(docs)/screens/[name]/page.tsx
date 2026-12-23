import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPage, BuiltPageLoading } from "@/components/docs/built-page";
import { screenInfo, screenPrompt } from "@/lib/agent";
import { SCREENS, findScreen } from "@/lib/screens";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return SCREENS.map(({ name }) => ({ name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const screen = findScreen((await params).name);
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
  const screen = findScreen((await params).name);
  if (!screen) notFound();
  return <BuiltPage kind="screen" item={screen} all={SCREENS} info={screenInfo(screen)} prompt={screenPrompt(screen)} />;
}
