import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPage, BuiltPageLoading } from "@/components/docs/built-page";
import { blockInfo, blockPrompt } from "@/lib/agent";
import { BLOCKS, findBlock } from "@/lib/blocks";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return BLOCKS.map(({ name }) => ({ name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const block = findBlock((await params).name);
  return block ? { title: `${block.title} block for React`, description: block.description } : {};
}

export default function BlockPage({ params }: Props) {
  return (
    <Suspense fallback={<BuiltPageLoading />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const block = findBlock((await params).name);
  if (!block) notFound();
  return <BuiltPage kind="block" item={block} all={BLOCKS} info={blockInfo(block)} prompt={blockPrompt(block)} />;
}
