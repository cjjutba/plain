import { OG_SIZE, ogImage } from "@/lib/og";
import { SITE_URL } from "@/lib/site";

export const alt = "Plain, a black and white UI kit for web apps";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    kind: "UI kit",
    title: "The UI kit that doesn't look generated.",
    text: "Black and white React components, blocks and screens. Installed with the shadcn CLI.",
    foot: SITE_URL.replace(/^https?:\/\//, ""),
  });
}
