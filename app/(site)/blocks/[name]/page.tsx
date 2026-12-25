import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPageLoading } from "@/components/docs/built-page";
import { GroupPage } from "@/components/site/list-page";
import { blockGroups } from "@/lib/list-groups";
import { PRO_PRODUCTS } from "@/lib/pro";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return PRO_PRODUCTS.map(({ slug }) => ({ name: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const group = blockGroups().find((one) => one.id === name);
  return group ? { title: `${group.title} for React`, description: group.text } : {};
}

/** The blocks of one product. Each block has its own page under the product. */
export default function BlocksOfProductPage({ params }: Props) {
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
  if (!group) notFound();
  return <GroupPage kind="block" group={group} groups={groups} />;
}
