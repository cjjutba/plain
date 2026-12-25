import { notFound } from "next/navigation";

import { ahead } from "@/lib/ahead";
import { PRO_SCREENS, findProScreen } from "@/lib/pro";
import { SCREENS, findScreen } from "@/lib/screens";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "The name of the screen and what it does";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return ahead([...SCREENS, ...PRO_SCREENS].map(({ name }) => ({ name })));
}

export default async function Image({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const pro = findProScreen(name)?.screen;
  if (pro) return ogImage({ kind: "Screen", title: pro.title, text: pro.summary ?? pro.description, foot: "Part of Plain Pro" });
  const item = findScreen(name);
  if (!item) notFound();
  return ogImage({ kind: "Screen", title: item.title, text: item.summary ?? item.description, foot: `npx shadcn@latest add @plain/${item.name}` });
}
