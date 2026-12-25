import { Suspense } from "react";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ShowInAddress } from "@/components/docs/show-in-address";
import { ProBadge } from "@/components/site/pro-badge";
import { cn } from "@/lib/utils";

import { ListResults } from "./list-results";
import { GRID, HIDDEN } from "./overview-classes";

/*
 * The page that shows every screen or every block, and the page of one group.
 * The sidebar is where someone picks a group. A small screen has no sidebar, so
 * the same groups are a row of links at the top there.
 */
export type OverviewGroup = {
  id: string;
  label: string;
  /** The page with all of it. */
  href: string;
  /** All of it comes with Plain Pro. */
  pro: boolean;
  cards: React.ReactNode[];
};

const FRAME = "mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12";

const Count = ({ children }: { children: number }) => <span className="font-mono text-[12px] font-normal text-ink-2 tabular-nums">{children}</span>;

function Title({ title, pro, text, children }: { title: string; pro?: boolean; text: string; children?: React.ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">{title}</h1>
          {pro && <ProBadge className="h-6 px-2.5 text-[12.5px]" />}
        </div>
        <p className="mt-3 text-[16.5px] leading-relaxed text-ink-2">{text}</p>
      </div>
      {children}
    </header>
  );
}

function Show({ noun, groups }: { noun: string; groups: OverviewGroup[] }) {
  const sum = (some: OverviewGroup[]) => some.reduce((n, group) => n + group.cards.length, 0);
  const options = [
    { value: "all", label: "All", count: sum(groups) },
    { value: "free", label: "Free", count: sum(groups.filter((group) => !group.pro)) },
    { value: "pro", label: "Pro", count: sum(groups.filter((group) => group.pro)) },
  ];
  return (
    <fieldset className="flex rounded-pill bg-fill p-1">
      <legend className="sr-only">Show {noun}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex h-8 cursor-pointer items-center gap-2 rounded-pill px-3.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink has-checked:bg-raised has-checked:text-ink has-checked:shadow-raised has-focus-visible:focus-outline"
        >
          {/* Off, or a browser puts back an older choice after a reload, whatever the address says. */}
          <input type="radio" autoComplete="off" name={`show-${noun}`} value={option.value} defaultChecked={option.value === "all"} className="sr-only" />
          {option.label}
          <Count>{option.count}</Count>
        </label>
      ))}
      <Suspense>
        <ShowInAddress name={`show-${noun}`} />
      </Suspense>
    </fieldset>
  );
}

/** The groups on a small screen, where the sidebar is not there. */
function Groups({ all, groups, current }: { all: { href: string; label: string }; groups: OverviewGroup[]; current?: string }) {
  const chip = "inline-flex h-9 shrink-0 items-center rounded-pill bg-fill px-4 text-[14px] text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-[current=page]:bg-ink aria-[current=page]:text-page";
  return (
    <nav aria-label="Groups" className="-mx-5 mt-6 flex gap-1.5 overflow-x-auto px-5 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:hidden">
      <Link href={all.href} aria-current={current ? undefined : "page"} className={chip}>
        {all.label}
      </Link>
      {/* The open one comes first, or it could be out of sight at the end of the row. */}
      {groups.toSorted((a, b) => Number(b.id === current) - Number(a.id === current)).map((group) => (
        <Link key={group.id} href={group.href} aria-current={current === group.id ? "page" : undefined} className={cn(chip, HIDDEN[group.pro ? "pro" : "free"])}>
          {group.label}
        </Link>
      ))}
    </nav>
  );
}

/** Every group with its first cards, and a link to the rest. */
export function Overview({ title, text, kind, href, groups, first }: { title: string; text: string; kind: "screen" | "block"; href: string; groups: OverviewGroup[]; /** How many cards a group shows here. */ first: number }) {
  const allPro = groups.every((group) => group.pro);
  return (
    <div className={cn("group/overview", FRAME)}>
      {/* With only Pro there is nothing to filter, and one badge says it for all of them. */}
      <Title title={title} pro={allPro} text={text}>
        {!allPro && <Show noun={`${kind}s`} groups={groups} />}
      </Title>
      <Groups all={{ href, label: "All" }} groups={groups} />
      <ListResults kind={kind}>
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={group.id} className={cn("mt-14 max-lg:mt-10", HIDDEN[group.pro ? "pro" : "free"])}>
          <div className="flex items-center gap-2.5">
            <h2 id={group.id} className="scroll-mt-8 text-[20px] font-semibold tracking-[-0.015em]">
              <Link href={group.href} className="rounded-sm hover:text-ink-2 focus-ring">
                {group.label}
              </Link>
            </h2>
            {group.pro && !allPro && <ProBadge />}
            {group.cards.length > first && (
              <Link href={group.href} aria-label={`See all ${group.cards.length} in ${group.label}`} className="group/all ml-auto flex shrink-0 items-center gap-1.5 rounded-sm text-[14px] text-ink-2 transition-colors hover:text-ink focus-ring">
                See all {group.cards.length}
                <ArrowRightIcon className="size-4" />
              </Link>
            )}
          </div>
          <div className={cn("mt-4", GRID)}>{group.cards.slice(0, first)}</div>
        </section>
      ))}
      </ListResults>
    </div>
  );
}

/** One group, with every card in it. */
export function GroupPage({ kind, group, text, all, groups, children }: { kind: "screen" | "block"; group: OverviewGroup; text: string; all: { href: string; label: string }; groups: OverviewGroup[]; /** Under the title, such as a link to a product. */ children?: React.ReactNode }) {
  return (
    <div className={cn("group/overview", FRAME)}>
      <Title title={group.label} pro={group.pro} text={text} />
      {children}
      <Groups all={all} groups={groups} current={group.id} />
      <ListResults kind={kind} group={group.label}>
        <div className={cn("mt-9 max-lg:mt-6", GRID)}>{group.cards}</div>
      </ListResults>
    </div>
  );
}
