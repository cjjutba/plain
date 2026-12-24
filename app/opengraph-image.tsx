import { OG_SIZE, ogImage } from "@/lib/og";
import { SITE_URL } from "@/lib/site";

export const alt = "Plain, a white and black UI kit for web apps, with one accent colour";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    kind: "UI kit",
    title: "The UI kit that doesn't look generated.",
    text: "React components, blocks and screens, white and black with one accent. Installed with the shadcn CLI.",
    foot: SITE_URL.replace(/^https?:\/\//, ""),
  });
}
