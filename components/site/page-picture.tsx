import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ScreenPicture } from "./screen-picture";

/**
 * The picture of a whole page, from edge to edge. The picture is the thing itself, so there is no
 * card around it, only a hairline where a black page would run into the site. On a phone it is the
 * page at phone size. It stands still when it is pointed at, like every card.
 */
export function PagePicture({ pictures: { light, dark, phone, phoneDark }, sizes, eager, className }: { pictures: Pictures; /** How wide it is on the page, so it downloads the small copy. */ sizes: string; eager?: boolean; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden rounded-[14px] bg-fill after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line sm:rounded-card", phone && "max-sm:aspect-[1/2]", className)}>
      {light && dark ? (
        <>
          {/* The site opens dark, so this is the one to load first. Without a dark one for a phone, a phone shows the same in both modes. */}
          <ScreenPicture sizes={sizes} wide={dark} phone={phoneDark ?? phone} eager={eager} className={cn("hidden dark:block", !phoneDark && "max-sm:block")} />
          <ScreenPicture sizes={sizes} wide={light} phone={phoneDark && phone} className={cn("dark:hidden", !phoneDark && "max-sm:hidden")} />
        </>
      ) : (
        <ScreenPicture sizes={sizes} wide={(light ?? dark)!} phone={phone} eager={eager} className="block" />
      )}
    </span>
  );
}
