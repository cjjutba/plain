import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TryWindow } from "@/components/site/try-window";
import { SCREENS, findScreen } from "@/lib/screens";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return SCREENS.map(({ name }) => ({ name }));
}

/* The page of the screen is the one to index. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const item = findScreen(name);
  return { title: item && `Try ${item.title}`, description: item?.description, robots: { index: false }, alternates: { canonical: `/screens/${name}` } };
}

/** One screen to use, as large as the window. The pictures of it on the site lead here. */
export default function TryPage({ params }: Props) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { name } = await params;
  const screen = findScreen(name);
  if (!screen) notFound();
  return <TryWindow name={name} title={screen.title} mode={screen.mode} />;
}
