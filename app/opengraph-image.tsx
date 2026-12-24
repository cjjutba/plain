import { OG_SIZE, ogImage } from "@/lib/og";
import { SITE_URL } from "@/lib/site";

export const alt = "Plain: everything around your idea is already built";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    kind: "For React",
    title: "Everything around your idea is already built.",
    text: "A whole product, screens and parts as React code you own. The kit is free.",
    foot: SITE_URL.replace(/^https?:\/\//, ""),
  });
}
