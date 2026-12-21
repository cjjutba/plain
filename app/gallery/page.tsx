import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Every Plain token and component, live, in light and dark, with accents and both densities.",
};

export default function GalleryPage() {
  return <Gallery />;
}
