import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPage, BuiltPageLoading } from "@/components/docs/built-page";
import { blockGroups } from "@/components/docs/groups";
import { GroupPage } from "@/components/docs/overview";
import { A } from "@/components/docs/page";
import { blockInfo, blockPrompt } from "@/lib/agent";
import { BLOCKS, BLOCK_CATEGORIES, findBlock } from "@/lib/blocks";
import { PRO_PRODUCTS } from "@/lib/pro";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return [...BLOCKS.map(({ name }) => name), ...BLOCK_CATEGORIES.map((c) => c.id), ...PRO_PRODUCTS.map((p) => p.slug)].map((name) => ({ name }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const group = blockGroups().find((one) => one.id === name);
  if (group) return { title: `${group.label} blocks for React`, description: group.text };
  const block = findBlock(name);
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
  const { name } = await params;
  const groups = blockGroups();
  const group = groups.find((one) => one.id === name);
  if (group) return <GroupPage kind="block" group={group} text={group.text} all={{ href: "/blocks", label: "All" }} groups={groups} />;
  const block = findBlock(name);
  if (!block) notFound();
  const category = BLOCK_CATEGORIES.find((c) => c.id === block.category)!;
  return <BuiltPage above={<A href={`/blocks/${category.id}`}>{category.label}</A>} kind="block" item={block} all={BLOCKS} info={blockInfo(block)} prompt={blockPrompt(block)} />;
}
