import { notFound } from "next/navigation";

import { ahead } from "@/lib/ahead";
import { colourOf } from "@/lib/design-tokens";
import { iconSvg } from "@/lib/icon-svg";
import { ICONS, ICON_STYLES, findIcon, iconStyles } from "@/lib/icons";
import { OG_SIZE, ogImage } from "@/lib/og";

export const alt = "The icon in every style, with its name";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return ahead(ICONS.map(({ name }) => ({ name })));
}

export default async function Image({ params }: { params: Promise<{ name: string }> }) {
  const icon = findIcon((await params).name);
  if (!icon) notFound();
  return ogImage({
    kind: "Icon",
    title: icon.title,
    text: `An animated icon for React, in ${iconStyles()}.`,
    foot: `npx shadcn@latest add @plain/icon-${icon.name}`,
    drawings: ICON_STYLES.map((s) => iconSvg(icon.name, s.id, colourOf("--brand", "dark"))),
  });
}
