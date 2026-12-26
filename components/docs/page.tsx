import { Fragment } from "react";
import Link from "next/link";

import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { WHOLE_PAGES } from "@/lib/ahead";
import type { Prop } from "@/lib/catalog";
import { ProBadge } from "@/components/site/pro-badge";
import { cn } from "@/lib/utils";

import { Toc } from "./toc";

export type DocSection = { id: string; title: string; body: React.ReactNode };
type Step = { href: string; title: string; pro?: boolean };

/**
 * One docs page: title, sections, and previous and next. A component page
 * also has "On this page" on wide screens, with the preview as its first
 * entry. Docs and design system pages have neither, and their column sits
 * in the middle.
 */
export function DocShell({
  title,
  badge,
  aside,
  above,
  text,
  top,
  sections,
  end,
  prev,
  next,
  toc = false,
  wide = false,
  markdown,
}: {
  title: string;
  /** Beside the title. */
  badge?: React.ReactNode;
  /** After the badge, such as a button to save the page. */
  aside?: React.ReactNode;
  /** A small line over the title. */
  above?: React.ReactNode;
  text: string;
  /** Content between the intro and the first section. It has no heading. With `toc`, it is listed as Preview. */
  top?: React.ReactNode;
  sections: DocSection[];
  /** Small links after the last section. They have no heading and are not in "On this page". */
  end?: React.ReactNode;
  prev?: Step;
  next?: Step;
  /** Show "On this page" on the right. */
  toc?: boolean;
  /** Let `top` run wider than the text, for a block's preview. The text keeps its own width. */
  wide?: boolean;
  /** The page as markdown, linked under "On this page". */
  markdown?: string;
}) {
  return (
    <div className={cn("mx-auto flex w-full gap-14 px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12", wide ? "max-w-[1376px]" : toc ? "max-w-[1120px]" : "max-w-[864px]")}>
      <article className="min-w-0 flex-1">
        <div className="max-w-[760px]">
          {above && <p className="mb-2 text-[14px] text-ink-2">{above}</p>}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">{title}</h1>
            {badge}
            {aside}
          </div>
          <p className="mt-3.5 max-w-[60ch] text-[16.5px] leading-relaxed text-ink-2">{text}</p>
        </div>

        {top && (
          <div id={toc ? "preview" : undefined} className={cn("mt-9 scroll-mt-8", !wide && "max-w-[760px]")}>
            {top}
          </div>
        )}

        <div className="mt-12 grid max-w-[760px] gap-14">
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2 id={s.id} className="scroll-mt-8 text-[21px] font-semibold tracking-[-0.02em]">
                <a href={`#${s.id}`} className="rounded-sm hover:text-ink-2 focus-ring">
                  {s.title}
                </a>
              </h2>
              <div className="mt-4 grid gap-5 text-[15px] leading-relaxed text-ink-2 [&>*]:min-w-0">{s.body}</div>
            </section>
          ))}
        </div>

        {end && <div className="mt-14 grid max-w-[760px] gap-2 text-[14px] leading-relaxed text-ink-2">{end}</div>}

        {(prev || next) && (
          <nav aria-label="More pages" className="mt-20 grid max-w-[760px] gap-3 sm:grid-cols-2">
            {prev && <PagerLink step={prev} dir="prev" />}
            {next && <PagerLink step={next} dir="next" />}
          </nav>
        )}
      </article>
      {toc && (
        <Toc
          items={[...(top ? [{ id: "preview", title: "Preview" }] : []), ...sections.map(({ id, title }) => ({ id, title }))]}
          markdown={markdown}
        />
      )}
    </div>
  );
}

function PagerLink({ step, dir }: { step: Step; dir: "prev" | "next" }) {
  const Arrow = dir === "prev" ? ArrowLeftIcon : ArrowRightIcon;
  return (
    <Link
      href={step.href}
      rel={dir}
      prefetch={WHOLE_PAGES ? false : undefined}
      className={cn(
        "flex min-w-0 items-center gap-3.5 rounded-xl border border-line bg-surface px-4 py-3.5 shadow-card focus-ring",
        dir === "next" && "flex-row-reverse text-right sm:col-start-2",
      )}
    >
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-fill text-ink-3">
        <Arrow play="none" className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12px] text-ink-2">{dir === "prev" ? "Previous" : "Next"}</span>
        <span className={cn("mt-0.5 flex items-center gap-2 text-[15px] font-medium text-ink", dir === "next" && "justify-end")}>
          <span className="truncate">{step.title}</span>
          {step.pro && <ProBadge small />}
        </span>
      </span>
    </Link>
  );
}

/** Links to the sections of a long page, for its `top`. */
export function JumpLinks({ sections }: { sections: DocSection[] }) {
  return (
    <nav aria-label="Sections" className="flex flex-wrap gap-2">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className="rounded-pill border border-line bg-surface px-3 py-1 text-[13px] text-ink-2 transition-colors hover:bg-hover hover:text-ink focus-ring"
        >
          {s.title}
        </a>
      ))}
    </nav>
  );
}

/** A smaller heading inside a section. With an `id`, a link can open the page at it. */
export function Sub({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 [&>*]:min-w-0">
      <h3 id={id} className="scroll-mt-8 text-[15.5px] font-medium text-ink">{title}</h3>
      {children}
    </div>
  );
}

/** A link in running text. */
export function A({ href, children }: { href: string; children: React.ReactNode }) {
  const className = "rounded-sm text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand focus-ring";
  return href.startsWith("/") ? (
    <Link href={href} prefetch={WHOLE_PAGES ? false : undefined} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item, n) => (
        <li key={n} className="relative pl-5 before:absolute before:top-[0.7em] before:left-1 before:size-1 before:rounded-full before:bg-ink-3">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A table on a card, with fixed column widths so rows line up across tables. */
export function Table({ head, cols, children }: { head: string[]; cols: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-surface shadow-card">
      <table className="w-full min-w-[600px] table-fixed text-left">
        <colgroup>
          {cols.map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>
        <thead>
          <tr className="border-b border-line text-[12.5px] text-ink-2">
            {head.map((h) => (
              <th key={h} className="h-10 px-4 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-[13.5px] [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top [&_tr]:border-b [&_tr]:border-line [&_tr:last-child]:border-b-0">
          {children}
        </tbody>
      </table>
    </div>
  );
}

/** The props of a component, screen or icon. */
export function PropsTable({ props, cols = ["19%", "33%", "16%", "32%"] }: { props: Prop[]; cols?: string[] }) {
  return (
    <Table head={["Prop", "Type", "Default", "What it does"]} cols={cols}>
      {props.map(([prop, type, fallback, text]) => (
        <tr key={prop}>
          <td className="font-mono text-[12.5px] text-ink">{prop}</td>
          <td className="font-mono text-[12px] leading-relaxed break-words">{type}</td>
          <td className="font-mono text-[12px] break-words">{fallback || <span className="text-ink-2">none</span>}</td>
          <td>{text}</td>
        </tr>
      ))}
    </Table>
  );
}

/** Names in a sentence: "Avatar, Button and Card". */
export function Names({ names, children }: { names: readonly string[]; children: (name: string) => React.ReactNode }) {
  return names.map((name, n) => (
    <Fragment key={name}>
      {n > 0 && (n === names.length - 1 ? " and " : ", ")}
      {children(name)}
    </Fragment>
  ));
}
