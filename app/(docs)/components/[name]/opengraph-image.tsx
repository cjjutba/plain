import { notFound } from "next/navigation";

import { COMPONENTS, findComponent } from "@/lib/catalog";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "The name of the component and what it does";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return COMPONENTS.map(({ name }) => ({ name }));
}

export default async function Image({ params }: { params: Promise<{ name: string }> }) {
  const item = findComponent((await params).name);
  if (!item) notFound();
  return ogImage({ kind: "Component", title: item.title, text: item.summary ?? item.description, foot: `npx shadcn@latest add @plain/${item.name}` });
}
