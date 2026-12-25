import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ScreenDemo } from "@/components/docs/screen-demos";
import { ModeHotkey } from "@/components/site/look";
import { ViewTalk } from "@/components/site/view-talk";
import { SCREENS, findScreen } from "@/lib/screens";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return SCREENS.map(({ name }) => ({ name }));
}

/* The page of the screen is the one to index, not its bare preview. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  return { title: findScreen(name)?.title, robots: { index: false }, alternates: { canonical: `/screens/${name}` } };
}

/*
 * One screen with nothing around it. The frames on their pages load this,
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
  if (!screen) notFound();
  return (
    <>
      <ModeHotkey />
      <ViewTalk name={name} title={screen.title} />
      <ScreenDemo name={name} />
    </>
  );
}
