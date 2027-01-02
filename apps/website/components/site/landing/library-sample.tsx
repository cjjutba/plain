import { PlainMark } from "@/components/blocks/plain-mark";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { MenuIcon } from "@/components/icons/menu";
import { SearchIcon } from "@/components/icons/search";
import { UserIcon } from "@/components/icons/user";
import { GUTTER } from "@/components/site/frame";
import { FIRST, LIBRARY_GAP, LIBRARY_ROOM, LIBRARY_TOP, LibraryNames } from "@/components/site/library-home";
import { Button } from "@/components/ui/button";
import { latestCards, savedCards } from "@/lib/latest";
import { library } from "@/lib/library";
import { picturesOf } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { LibraryWindow } from "./library-window";

/* What the account in the window has saved: a bit of everything. */
const SAVED = ["products/booking-app", "screens/sky-auth-screen", "screens/cobalt-stocks-screen", "products/ai-assistant-app", "screens/meadow-home-screen", "screens/till-checkout-screen", "products/business-account-app", "screens/confetti-booking-screen", "screens/wallpaper-board-screen"];

/* The app the window starts with on a phone. It is the page on its card, in a sharper picture. */
const START = { href: "/products/ai-assistant-app", src: picturesOf("loft-images-screen").phoneDark!.src };

const LINK = "flex h-9 items-center gap-1 rounded-pill px-3.5 text-[14px] text-ink-2";
const BAR = "border border-line bg-surface shadow-[inset_0_1px_0_color-mix(in_oklab,var(--ink)_7%,transparent)]";

/**
 * The library as someone with Pro has it, for the window of the hero. The names, the row of choices, the cards and
 * their pictures are the ones of the real page, so they change with it. Only the bar is drawn here once more, because
 * the real one can open things.
 */
export function LibrarySample() {
  const entries = library();
  const latest = latestCards(entries);
  return (
    <>
      {/* A phone shows this picture at once. The one in the window loads lazily, so no computer downloads it, and on a slow phone it came seconds after the rest. */}
      <link rel="preload" as="image" href={START.src} media="(max-width: 639px)" fetchPriority="high" />
      <LibraryWindow
        start={START}
        first={latest.slice(0, FIRST)}
        total={latest.length}
        saved={savedCards(entries, SAVED)}
        gap={LIBRARY_GAP}
        room={cn(LIBRARY_ROOM, LIBRARY_TOP)}
        bar={
          <div className={cn(GUTTER, "flex h-16 items-center gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]")}>
            <span className="flex items-center gap-2 text-[16px] font-semibold tracking-[-0.015em]">
              <PlainMark className="size-[22px]" /> Plain UI
            </span>
            <span className={cn(BAR, "hidden h-11 items-center gap-0.5 rounded-pill px-1 lg:flex")}>
              <span className={LINK}>
                Library <ChevronDownIcon play="none" className="size-3.5 text-ink-3" />
              </span>
              {["Pro", "Pricing", "Docs"].map((label) => (
                <span key={label} className={LINK}>
                  {label}
                </span>
              ))}
            </span>
            <span className="ml-auto flex items-center gap-2 [--control:36px]">
              <Button variant="ghost" size="icon" aria-label="Search" className={BAR}>
                <SearchIcon />
              </Button>
              <Button variant="secondary" size="icon" aria-label="Your account">
                <UserIcon />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Menu" className={cn(BAR, "lg:hidden")}>
                <MenuIcon />
              </Button>
            </span>
          </div>
        }
        names={<LibraryNames badges={false} />}
      />
    </>
  );
}
