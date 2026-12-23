import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Button } from "@/components/ui/button";

const PLACES = [
  { href: "/components", title: "Components", text: "Buttons, fields, menus, tables." },
  { href: "/blocks", title: "Blocks", text: "Parts of an app." },
  { href: "/screens", title: "Screens", text: "Whole pages." },
  { href: "/docs", title: "Docs", text: "Installation, theming, agents." },
];

/** A page that could not be shown: what happened, one way on, and the main sections. */
export function Message({ code, title, text, action }: { code?: string; title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[720px] px-5 py-20 sm:px-8 sm:py-28">
      {code && <p className="font-mono text-[13px] text-ink-2">{code}</p>}
      <h1 className="mt-3 text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">{title}</h1>
      <p className="mt-3.5 max-w-[52ch] text-[16.5px] leading-relaxed text-ink-2">{text}</p>
      <div className="mt-8 flex flex-wrap gap-2.5">
        {action}
        <Button asChild size="lg" variant={action ? "outline" : "default"}>
          <Link href="/">Go to the home page</Link>
        </Button>
      </div>
      <ul className="mt-12 grid gap-3 sm:grid-cols-2">
        {PLACES.map((p) => (
          <li key={p.href}>
            <Link
              href={p.href}
              className="group flex items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong hover:bg-hover focus-ring"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-medium text-ink">{p.title}</span>
                <span className="mt-0.5 block text-[13px] text-ink-2">{p.text}</span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NotFoundMessage() {
  return (
    <Message
      code="404"
      title="There is no page here."
      text="The address may have a typo, or the page has moved. Every component, block and screen is one step from here."
    />
  );
}
