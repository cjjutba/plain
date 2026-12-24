import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlockDemo } from "@/components/docs/block-demos";
import { ScreenDemo } from "@/components/docs/screen-demos";
import { ModeHotkey } from "@/components/site/look";
import { ViewTalk } from "@/components/site/view-talk";
import { BLOCKS, findBlock } from "@/lib/blocks";
import { SCREENS, findScreen } from "@/lib/screens";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return [...BLOCKS, ...SCREENS].map(({ name }) => ({ name }));
}

/* The page of the block or the screen is the one to index, not its bare preview. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const block = findBlock(name);
  const item = block ?? findScreen(name);
  return { title: item?.title, robots: { index: false }, alternates: { canonical: `/${block ? "blocks" : "screens"}/${name}` } };
}

/*
 * One block or screen with nothing around it. The frames on their pages load this,
 * and it opens on its own in a new tab. ModeHotkey also keeps it on the
 * site's light or dark mode when that changes outside the frame.
 */
export default function ViewPage({ params }: Props) {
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
      <ViewTalk name={name} title={item.title} kind={screen ? "screen" : "block"} />
      {screen ? <ScreenDemo name={name} /> : <BlockDemo name={name} />}
    </>
  );
}
