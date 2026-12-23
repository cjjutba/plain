import { notFound } from "next/navigation";

import { SCREENS, findScreen } from "@/lib/screens";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "The name of the screen and what it does";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return SCREENS.map(({ name }) => ({ name }));
}

export default async function Image({ params }: { params: Promise<{ name: string }> }) {
  const item = findScreen((await params).name);
  if (!item) notFound();
  return ogImage({ kind: "Screen", title: item.title, text: item.description, foot: `npx shadcn@latest add @plain/${item.name}` });
}
