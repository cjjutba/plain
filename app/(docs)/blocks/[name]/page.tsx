import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPageLoading } from "@/components/docs/built-page";
import { blockGroups } from "@/components/docs/groups";
import { GroupPage } from "@/components/docs/overview";
import { PRO_PRODUCTS } from "@/lib/pro";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return PRO_PRODUCTS.map(({ slug }) => ({ name: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const group = blockGroups().find((one) => one.id === name);
  return group ? { title: `${group.label} blocks for React`, description: group.text } : {};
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
  return <GroupPage kind="block" group={group} text={group.text} all={{ href: "/blocks", label: "All" }} groups={groups} />;
}
