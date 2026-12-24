import { notFound } from "next/navigation";

import { BLOCKS, findBlock } from "@/lib/blocks";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "The name of the block and what it does";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return BLOCKS.map(({ name }) => ({ name }));
}

export default async function Image({ params }: { params: Promise<{ name: string }> }) {
  const item = findBlock((await params).name);
  if (!item) notFound();
  return ogImage({ kind: "Block", title: item.title, text: item.summary ?? item.description, foot: `npx shadcn@latest add @plain/${item.name}` });
}
