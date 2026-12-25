import { A, DocShell, List, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { SourceView } from "@/components/docs/source-view";
import { Stage } from "@/components/docs/stage";
import { SaveButton } from "@/components/site/account/save-button";
import { Code } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
import { Skeleton } from "@/components/ui/skeleton";
import { installCommand } from "@/lib/agent";
import { findComponent } from "@/lib/catalog";
import type { Screen } from "@/lib/screens";

/* "Avatar, Button and Card", each one a link to its page. */
function Parts({ names }: { names: string[] }) {
  return names.map((name, n) => (
    <span key={name}>
      {n > 0 && (n === names.length - 1 ? " and " : ", ")}
      <A href={`/components/${name}`}>{findComponent(name)!.title}</A>
    </span>
  ));
}

/** The page of one free screen: the preview, install, usage, notes and props. */
export function BuiltPage({
  item,
  all,
  info,
  prompt,
  above,
}: {
  item: Screen;
  /** Every screen in order, for previous and next. */
  all: Screen[];
  /** The file it writes and the Plain parts it brings. */
  info: { file: string; parts: string[]; icons: string[]; helpers: string[] };
  prompt: { full: string; link: string };
  /** The line over the title: the group it is in. */
  above: React.ReactNode;
}) {
  const { name } = item;
  const at = all.indexOf(item);
  const step = (i?: Screen) => i && { href: `/screens/${i.name}`, title: i.title };
  /* The file is long, up to 370 KB, so it is not in the page. */
  const source = `/api/source/${name}`;
  /* The sign in buttons are a part of the screens and have no page. */
  const components = info.parts.filter((p) => findComponent(p));

  return (
    <DocShell
      wide
      above={above}
      title={item.title}
      aside={<SaveButton title={item.title} />}
      text={item.summary ?? item.description}
      top={
        <Stage
          name={name}
          frame={{ height: item.height, mode: item.mode }}
          code={<SourceView address={source} />}
          agent={{
            title: item.title,
            usage: { address: source },
            install: installCommand([name], "npm"),
            prompt: prompt.full,
            link: prompt.link,
            markdown: `/screens/${name}.md`,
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
                It writes <Code>{info.file}</Code> and the token file.{" "}
                {components.length > 0 && (
                  <>
                    It brings <Parts names={components} />.{" "}
                  </>
                )}
                New to Plain? <A href="/docs/installation">Add the registry first</A>.
              </p>
            </>
          ),
        },
        { id: "usage", title: "Usage", body: <Snippet code={item.usage} /> },
        { id: "notes", title: "Good to know", body: <List items={item.notes} /> },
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
