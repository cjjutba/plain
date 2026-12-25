import Link from "next/link";

import { CheckIcon } from "@/components/icons/check";
import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ProBadge } from "./pro-badge";
import { TryLink } from "./try-link";

export type HomeStep = { title: string; /** What the screen takes care of. Only what its own page says. */ facts: string[]; screen: { name: string; title: string; pro: boolean; picture: Picture } };

/** What someone does in an app, in order, each with the screen for it and what that screen takes care of. */
export function HomeSteps({ steps }: { steps: HomeStep[] }) {
  return (
    <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ title, facts, screen }) => (
        <li key={title} className="grid grid-cols-[132px_minmax(0,1fr)] gap-x-5 lg:block">
          <div className="relative overflow-hidden rounded-card border border-line bg-fill max-lg:rounded-[14px]">
            {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
            <img src={screen.picture.src} width={screen.picture.width} height={screen.picture.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
            <Link href={`/screens/${screen.name}`} aria-label={screen.title} className="absolute inset-0 rounded-[inherit] focus-ring-inset" />
            {!screen.pro && <TryLink name={screen.name} title={screen.title} />}
          </div>
          <div className="max-lg:self-center lg:mt-6">
            <h3 className="flex items-center gap-2 text-[19px] font-semibold tracking-[-0.02em]">
              {title}
              {screen.pro && <ProBadge />}
            </h3>
            <ul className="mt-3 grid gap-2 text-[14.5px] leading-snug text-ink-2">
              {facts.map((fact) => (
                <li key={fact} className="flex gap-2">
                  <CheckIcon play="none" className="mt-0.5 size-4 shrink-0 text-ink-3" />
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}

export type HomeGroup = { id: string; title: string; count: number; href: string };

/** Every group of screens with how many it has: the free ones, then the ones of Pro. */
export function HomeGroups({ free, pro }: { free: HomeGroup[]; pro: HomeGroup[] }) {
  return (
    <div className="mt-14 grid gap-x-6 gap-y-8 lg:grid-cols-4">
      {[free, pro].map((groups, n) => (
        <div key={n} className={cn(n === 1 && "lg:col-span-3")}>
          <h3 className="flex h-5 items-center gap-2 text-[14px] text-ink-2">
            {n === 0 ? "In Plain" : "With"}
            {n === 1 && <ProBadge />}
          </h3>
          <ul className={cn("mt-2 grid grid-cols-2 gap-x-6 sm:grid-cols-3", n === 0 && "lg:grid-cols-1")}>
            {groups.map((group) => (
              <li key={group.id}>
                <Link href={group.href} className="flex h-11 items-center justify-between rounded-sm text-[17px] font-medium transition-colors hover:text-ink-2 focus-ring">
                  {group.title}
                  <span className="text-[14px] font-normal text-ink-2 tabular-nums">{group.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
