import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ModeHotkey } from "@/components/site/look";
import { TryWindow } from "@/components/site/try-window";
import { BLOCKS, findBlock } from "@/lib/blocks";
import { SCREENS, findScreen } from "@/lib/screens";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return [...BLOCKS, ...SCREENS].map(({ name }) => ({ name }));
}

/* The page of the block or the screen is the one to index. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const block = findBlock(name);
  const item = block ?? findScreen(name);
  return { title: item && `Try ${item.title}`, description: item?.description, robots: { index: false }, alternates: { canonical: `/${block ? "blocks" : "screens"}/${name}` } };
}

/** One block or screen to use, as large as the window. The pictures of it on the site lead here. */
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
  const item = screen ?? findBlock(name);
  if (!item) notFound();
  return (
    <>
      <ModeHotkey />
      <TryWindow name={name} title={item.title} kind={screen ? "screen" : "block"} mode={screen?.mode} />
    </>
  );
}
