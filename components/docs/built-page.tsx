import { readFileSync } from "node:fs";
import { join } from "node:path";

import { A, DocShell, List, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Stage } from "@/components/docs/stage";
import { Code } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
import { Skeleton } from "@/components/ui/skeleton";
import { installCommand } from "@/lib/agent";
import { findBlock, type Block } from "@/lib/blocks";
import { findComponent } from "@/lib/catalog";
import { NOT_THEIRS, type Screen } from "@/lib/screens";

type Item = Pick<Block, "name" | "title" | "description" | "usage" | "notes" | "props" | "height"> & Pick<Screen, "mode" | "source">;

/* "Avatar, Button and Card", each one a link to its page. */
function Parts({ names }: { names: string[] }) {
  return names.map((name, n) => {
    const block = findBlock(name);
    return (
      <span key={name}>
        {n > 0 && (n === names.length - 1 ? " and " : ", ")}
        <A href={block ? `/blocks/${name}` : `/components/${name}`}>{(block ?? findComponent(name))?.title ?? name}</A>
      </span>
    );
  });
}

/** The page of one block or one screen: the preview, install, usage, notes and props. */
export function BuiltPage<T extends Item>({
  kind,
  item,
  all,
  info,
  prompt,
}: {
  kind: "block" | "screen";
  item: T;
  /** Every block or screen in order, for previous and next. */
  all: T[];
  /** The file it writes and the Plain parts it brings. */
  info: { file: string; parts: string[]; icons: string[]; helpers: string[] };
  prompt: { full: string; link: string };
}) {
  const { name } = item;
  const at = all.indexOf(item);
  const step = (i?: T) => i && { href: `/${kind}s/${i.name}`, title: i.title, text: i.description };
  const source = readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), info.file), "utf8");
  const blocks = info.parts.filter((p) => findBlock(p));
  const components = info.parts.filter((p) => !findBlock(p));

  return (
    <DocShell
      wide
      title={item.title}
      text={item.description}
      top={
        <Stage
          name={name}
          frame={{ height: item.height, kind, mode: item.mode }}
          code={<Snippet code={source} />}
          agent={{
            title: item.title,
            usage: source,
            install: installCommand([name], "npm"),
            prompt: prompt.full,
            link: prompt.link,
            markdown: `/${kind}s/${name}.md`,
            registry: `/r/${name}.json`,
          }}
        />
      }
      sections={[
        {
          id: "installation",
          title: "Installation",
          body: (
            <>
              <InstallCommand items={`@plain/${name}`} />
              <p>
                The command writes <Code>{info.file}</Code>, the token file and{" "}
                {blocks.length > 0 ? (
                  <>
                    the {blocks.length === 1 ? "block" : "blocks"} it is built from: <Parts names={blocks} />
                    {components.length > 0 && (
                      <>
                        . It also brings <Parts names={components} />
                      </>
                    )}
                    , and the components those blocks use
                  </>
                ) : (
                  <>
                    the components it is built from: <Parts names={components} />
                  </>
                )}
                .
                {info.helpers.length > 0 && (
                  <>
                    {" "}
                    The {info.helpers.length === 1 ? "helper" : "helpers"} it shares with other blocks {info.helpers.length === 1 ? "lands" : "land"} in{" "}
                    <Code>lib</Code>.
                  </>
                )}
                {info.icons.length > 0 && (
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
        { id: "usage", title: "Usage", body: <Snippet code={item.usage} /> },
        { id: "notes", title: "Good to know", body: <List items={item.notes} /> },
        ...(item.source
          ? [
              {
                id: "source",
                title: "Studied from",
                body: (
                  <p>
                    <A href={item.source.href}>{item.source.name}</A>. {item.source.text} {NOT_THEIRS}
                  </p>
                ),
              },
            ]
          : []),
        {
          id: "props",
          title: "Props",
          body: (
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
          ),
        },
      ]}
      prev={step(all[at - 1])}
      next={step(all[at + 1])}
    />
  );
}

/** What shows while the page above loads. */
export function BuiltPageLoading() {
  return (
    <div aria-busy className="mx-auto w-full max-w-[1376px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <Skeleton className="h-10 w-56" />
      <Skeleton className="mt-4 h-5 w-full max-w-[480px]" />
      <Skeleton className="mt-9 h-[640px] rounded-(--card-radius)" />
    </div>
  );
}
