"use client";

import { useOwnTab } from "@/components/docs/pro-open";

import { useFrameMode } from "./look";

/**
 * Opens a product in a new tab: the app at its own address, or its pictures at /try/<product> where Plain Pro
 * isn't open. Until that is known it leads to /try/<product> too, which goes on to the app by itself.
 */
export function PreviewLink({ slug, live, ...props }: { slug: string; /** Where the app starts in Plain Pro. */ live: string } & Omit<React.ComponentProps<"a">, "href" | "target" | "rel">) {
  const tab = useOwnTab(live, useFrameMode(false));
  return <a {...props} href={tab ?? `/try/${slug}`} target="_blank" rel="noreferrer" />;
}
