import { readFileSync } from "node:fs";
import { join } from "node:path";

import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Demo } from "@/components/docs/demos";
import { Example } from "@/components/docs/example";
import { ExampleCard } from "@/components/docs/example-card";
import { A, DocShell, List, Sub, Table, type DocSection } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Stage } from "@/components/docs/stage";
import { ArrowDownIcon } from "@/components/icons/arrow-down";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ArrowUpIcon } from "@/components/icons/arrow-up";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { Code } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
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
  const step = (c?: (typeof COMPONENTS)[number]) => c && { href: `/components/${c.name}`, title: c.title };
  const details = componentDetails(name);

  const { files, packages, parts } = componentInfo(item);
  const sources = files.map((file) => ({ file, code: readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), file), "utf8") }));
  const prompt = componentPrompt(item);

  const titleOf = (n: string) => findComponent(n)?.title ?? n;

  /*
   * Six sections with the preview, in the order people need them. The ids of the
   * parts inside are the addresses of sections this page had before, so old links still land.
   */
  const sections: (DocSection | false | 0 | undefined)[] = [
    {
      id: "installation",
      title: "Install",
      body: (
        <>
          <InstallCommand items={`@plain/${name}`} />
          <p>
            It writes{" "}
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
                It brings{" "}
                {parts.map((p, n) => (
                  <span key={p}>
                    {n > 0 && (n === parts.length - 1 ? " and " : ", ")}
                    <A href={`/components/${p}`}>{findComponent(p)?.title ?? p}</A>
                  </span>
                ))}
                .
              </>
            )}{" "}
            New to Plain? <A href="/docs/installation">Add the registry first</A>.
          </p>
          <details id="source" className="group scroll-mt-8">
            <summary className="inline-flex h-8 cursor-pointer list-none items-center gap-1 rounded-pill bg-fill px-3 text-[13px] font-medium text-ink-2 transition-colors hover:text-ink focus-ring [&::-webkit-details-marker]:hidden">
              See the code it adds
              <ChevronDownIcon play="none" className="size-3.5 transition-transform duration-(--motion-base) group-open:rotate-180 motion-reduce:transition-none" />
            </summary>
            <div className="mt-4 grid gap-4 [&>*]:min-w-0">
              {sources.map((s) => (
                <Snippet
                  key={s.file}
                  name={s.file}
                  code={s.code}
                  className="[&_[data-slot=code-block-code]]:max-h-[440px] [&_[data-slot=code-block-code]]:overflow-y-auto"
                />
              ))}
            </div>
          </details>
        </>
      ),
    },
    {
      id: "usage",
      title: "How to use it",
      body: (
        <>
          <Snippet code={item.usage} />
          {iconsIn(item.usage).length > 0 && (
            <p>
              The icons in this example install on their own, with{" "}
              <Code>{iconsIn(item.usage).map((i) => `@plain/icon-${i}`).join(" ")}</Code>.
            </p>
          )}
          <Sub id="when" title="When to use it">
            <List items={item.notes} />
          </Sub>
          {!!details?.avoid.length && (
            <Sub id="when-not" title="When not to use it">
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
            </Sub>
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
    {
      id: "api",
      title: "Options",
      body: (
        <>
          {item.props && (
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
          )}
          <p>
            {item.props ? "Every part also takes" : "It has no options of its own. It takes"} the props of{" "}
            {item.primitive ? (
              <>
                its <A href={item.primitive.href}>{item.primitive.label}</A> part
              </>
            ) : (
              "the element it renders"
            )}
            .
          </p>
          {item.styling && (
            <Sub title="Styling">
              <List items={item.styling} />
            </Sub>
          )}
        </>
      ),
    },
    details && {
      id: "accessibility",
      title: "Accessibility",
      body: (
        <div className="grid gap-8 [&>*]:min-w-0">
          <Sub id="keyboard" title="Keyboard">
            {details.keyboard.length ? (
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
            )}
          </Sub>
          {details.a11y.length > 0 && (
            <Sub title="Screen readers">
              <List items={details.a11y} />
            </Sub>
          )}
          {details.motion.length > 0 && (
            <Sub id="motion" title="Motion">
              <List items={details.motion} />
            </Sub>
          )}
          {details.responsive.length > 0 && (
            <Sub id="responsive" title="Small screens">
              <List items={details.responsive} />
            </Sub>
          )}
        </div>
      ),
    },
  ];

  const related = (details?.related ?? []).flatMap((n) => findComponent(n) ?? []);

  return (
    <DocShell
      toc
      markdown={`/components/${name}.md`}
      title={item.title}
      text={item.summary ?? item.description}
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
      end={
        <>
          {related.length > 0 && (
            <p id="related" className="scroll-mt-8">
              Related:{" "}
              {related.map((r, n) => (
                <span key={r.name}>
                  {n > 0 && ", "}
                  <A href={`/components/${r.name}`}>{r.title}</A>
                </span>
              ))}
            </p>
          )}
          <p id="ai" className="scroll-mt-8">
            Working with an AI tool? Give it{" "}
            <a href={`/components/${name}.md`} className="rounded-sm text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand focus-ring">
              this page as markdown
            </a>
            , which has extra rules for it.
          </p>
        </>
      }
      prev={step(COMPONENTS[at - 1])}
      next={step(COMPONENTS[at + 1])}
    />
  );
}
