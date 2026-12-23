import { readFileSync } from "node:fs";
import { join } from "node:path";

import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Link from "next/link";

import { Demo } from "@/components/docs/demos";
import { Example } from "@/components/docs/example";
import { ExampleCard } from "@/components/docs/example-card";
import { A, DocShell, List, Table, type DocSection } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Stage } from "@/components/docs/stage";
import { ArrowDownIcon } from "@/components/icons/arrow-down";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowUpIcon } from "@/components/icons/arrow-up";
import { BotIcon } from "@/components/icons/bot";
import { ChevronRightIcon } from "@/components/icons/chevron-right";
import { Code } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
import { CopyButton } from "@/components/ui/copy-button";
import { Kbd } from "@/components/ui/kbd";
import { Skeleton } from "@/components/ui/skeleton";
import { componentInfo, componentPrompt, iconsIn, installCommand } from "@/lib/agent";
import { COMPONENTS, findComponent } from "@/lib/catalog";
import { componentDetails } from "@/lib/details";
import { exampleSource } from "@/lib/examples";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ name: c.name }));
}

/*
 * "Shift Arrow Down" is two keys, Shift and Arrow Down. A range like "A to Z"
 * or "Any letter" stays as one. Arrows print as icons.
 */
const ARROWS: Record<string, React.ReactNode> = {
  "Arrow Up": <ArrowUpIcon aria-hidden className="size-3" />,
  "Arrow Down": <ArrowDownIcon aria-hidden className="size-3" />,
  "Arrow Left": <ArrowLeftIcon aria-hidden className="size-3" />,
  "Arrow Right": <ArrowRightIcon aria-hidden className="size-3" />,
};
const keyNames = (combo: string) =>
  / to |^Any /.test(combo) ? [combo] : (combo.match(/(Arrow|Page) \w+|\S+/g) ?? []);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findComponent((await params).name);
  return item ? { title: `${item.title} component for React`, description: item.description } : {};
}

/* What shows while a page streams in after a click: the outline of the title and the stage. */
function Loading() {
  return (
    <div aria-busy className="mx-auto w-full max-w-[1120px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <div className="max-w-[760px]">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="mt-4 h-5 w-full max-w-[480px]" />
        <Skeleton className="mt-9 h-[432px] rounded-(--card-radius)" />
      </div>
    </div>
  );
}

/*
 * The name is read inside Suspense, so every link to a component page shares
 * one prefetched shell and the navigation starts at once.
 */
export default function ComponentPage({ params }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Props) {
  const { name } = await params;
  const item = findComponent(name);
  if (!item) notFound();

  const at = COMPONENTS.indexOf(item);
  const step = (c?: (typeof COMPONENTS)[number]) => c && { href: `/components/${c.name}`, title: c.title, text: c.description };
  const details = componentDetails(name);

  const { files, packages, parts, icons } = componentInfo(item);
  const sources = files.map((file) => ({ file, code: readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), file), "utf8") }));
  const prompt = componentPrompt(item);

  const titleOf = (n: string) => findComponent(n)?.title ?? n;

  const sections: (DocSection | false | 0 | undefined)[] = [
    {
      id: "when",
      title: "When to use",
      body: (
        <>
          <List items={item.notes} />
          {!item.props && item.primitive && (
            <p>
              Behaviour and props come from <A href={item.primitive.href}>{item.primitive.label}</A>.
            </p>
          )}
        </>
      ),
    },
    details?.avoid.length && {
      id: "when-not",
      title: "When not to use",
      body: (
        <List
          items={details.avoid.map((a) => (
            <>
              {a.text}
              {a.use && (
                <>
                  {" "}
                  <A href={`/components/${a.use}`}>Use {titleOf(a.use)}</A>.
                </>
              )}
            </>
          ))}
        />
      ),
    },
    {
      id: "installation",
      title: "Installation",
      body: (
        <>
          <InstallCommand items={`@plain/${name}`} />
          <p>
            The command writes{" "}
            {files.map((file, n) => (
              <span key={file}>
                {n > 0 && ", "}
                <Code>{file}</Code>
              </span>
            ))}{" "}
            and the token file.
            {packages.length > 0 && (
              <>
                {" "}
                It installs{" "}
                {packages.map((p, n) => (
                  <span key={p}>
                    {n > 0 && (n === packages.length - 1 ? " and " : ", ")}
                    <Code>{p}</Code>
                  </span>
                ))}
                .
              </>
            )}
            {parts.length > 0 && (
              <>
                {" "}
                It also brings{" "}
                {parts.map((p, n) => (
                  <span key={p}>
                    {n > 0 && (n === parts.length - 1 ? " and " : ", ")}
                    <A href={`/components/${p}`}>{findComponent(p)?.title ?? p}</A>
                  </span>
                ))}
                .
              </>
            )}
            {icons.length > 0 && (
              <>
                {" "}
                The <A href="/icons">icons</A> it uses come along.
              </>
            )}{" "}
            New to Plain? <A href="/docs/installation">Add the registry first</A>.
          </p>
        </>
      ),
    },
    {
      id: "usage",
      title: "Usage",
      body: (
        <>
          <Snippet code={item.usage} />
          {iconsIn(item.usage).length > 0 && (
            <p>
              The icons in this example install on their own, with{" "}
              <Code>{iconsIn(item.usage).map((i) => `@plain/icon-${i}`).join(" ")}</Code>.
            </p>
          )}
        </>
      ),
    },
    details?.examples.length && {
      id: "examples",
      title: "Examples",
      body: (
        <div className="grid gap-4">
          {details.examples.map((e) => (
            <ExampleCard
              key={e.id}
              id={`example-${e.id.toLowerCase()}`}
              title={e.title}
              text={e.text}
              preview={<Example component={name} id={e.id} />}
              code={<Snippet code={exampleSource(name, e.id)} />}
            />
          ))}
        </div>
      ),
    },
    ...(item.props
      ? [
          {
            id: "api",
            title: "API reference",
            body: (
              <>
                <Table head={["Prop", "Type", "Default", "What it does"]} cols={["19%", "33%", "16%", "32%"]}>
                  {item.props.map(([prop, type, fallback, text]) => (
                    <tr key={prop}>
                      <td className="font-mono text-[12.5px] text-ink">{prop}</td>
                      <td className="font-mono text-[12px] leading-relaxed break-words">{type}</td>
                      <td className="font-mono text-[12px] break-words">{fallback || <span className="text-ink-2">none</span>}</td>
                      <td>{text}</td>
                    </tr>
                  ))}
                </Table>
                <p>
                  {item.primitive ? (
                    <>
                      Every part also takes the props of its <A href={item.primitive.href}>{item.primitive.label}</A> part.
                    </>
                  ) : (
                    "Every part also takes the props of the element it renders."
                  )}
                </p>
              </>
            ),
          },
        ]
      : []),
    details && {
      id: "keyboard",
      title: "Keyboard",
      body: details.keyboard.length ? (
        <ul className="grid gap-0.5 rounded-xl border border-line bg-surface p-1 shadow-card">
          {details.keyboard.map(([keys, action]) => (
            <li key={keys} className="grid gap-x-4 gap-y-1.5 rounded-lg px-3 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-center">
              <span className="flex flex-wrap items-center gap-1.5">
                {keys.split(" / ").map((alt, n) => (
                  <span key={alt} className="flex items-center gap-1.5">
                    {n > 0 && <span className="text-[12px] text-ink-2">or</span>}
                    {keyNames(alt).map((k) => (
                      <Kbd key={k} aria-label={ARROWS[k] ? k : undefined}>
                        {ARROWS[k] ?? k}
                      </Kbd>
                    ))}
                  </span>
                ))}
              </span>
              <span className="text-[14px] text-ink-2">{action}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>It takes no keys of its own. Tab moves through any controls inside it.</p>
      ),
    },
    details?.a11y.length && { id: "accessibility", title: "Accessibility", body: <List items={details.a11y} /> },
    details?.motion.length && { id: "motion", title: "Motion", body: <List items={details.motion} /> },
    details?.responsive.length && { id: "responsive", title: "On small screens", body: <List items={details.responsive} /> },
    details?.ai.length && {
      id: "ai",
      title: "Notes for AI",
      body: (
        <div className="rounded-xl border border-line bg-surface shadow-card">
          <div className="flex items-center gap-3 border-b border-line py-2 pr-2 pl-4">
            <BotIcon aria-hidden className="size-4 text-ink-3" />
            <p className="mr-auto text-[13px] text-ink-2">Rules to hand a coding agent along with the component.</p>
            <CopyButton value={details.ai.map((n) => `- ${n}`).join("\n")} label="Copy the notes" />
          </div>
          <ol className="grid gap-2.5 p-4 text-[14px]">
            {details.ai.map((n, i) => (
              <li key={n} className="flex gap-3">
                <span className="mt-0.5 font-mono text-[12px] text-ink-2 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span>{n}</span>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    details?.related.length && {
      id: "related",
      title: "Related",
      body: (
        <ul className="grid gap-3 sm:grid-cols-2">
          {details.related.map((n) => {
            const r = findComponent(n);
            if (!r) return null;
            return (
              <li key={n}>
                <Link
                  href={`/components/${n}`}
                  className="group flex h-full items-center gap-3 rounded-xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong hover:bg-hover focus-ring"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-medium text-ink">{r.title}</span>
                    <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-ink-2">{r.description}</span>
                  </span>
                  <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-ink-3 transition-colors group-hover:text-ink" />
                </Link>
              </li>
            );
          })}
        </ul>
      ),
    },
    {
      id: "source",
      title: "Source",
      body: (
        <>
          <p>{sources.length > 1 ? "These are the files" : "This is the file"} the CLI copies into your repo.</p>
          {sources.map((s) => (
            <Snippet
              key={s.file}
              name={s.file}
              code={s.code}
              className="[&_[data-slot=code-block-code]]:max-h-[440px] [&_[data-slot=code-block-code]]:overflow-y-auto"
            />
          ))}
        </>
      ),
    },
  ];

  return (
    <DocShell
      toc
      markdown={`/components/${name}.md`}
      title={item.title}
      text={item.description}
      top={
        <Stage
          name={name}
          preview={<Demo name={name} />}
          code={<Snippet code={item.usage} />}
          agent={{
            title: item.title,
            usage: item.usage,
            install: installCommand([name], "npm"),
            prompt: prompt.full,
            link: prompt.link,
            markdown: `/components/${name}.md`,
            registry: `/r/${name}.json`,
          }}
        />
      }
      sections={sections.filter((x): x is DocSection => !!x)}
      prev={step(COMPONENTS[at - 1])}
      next={step(COMPONENTS[at + 1])}
    />
  );
}
