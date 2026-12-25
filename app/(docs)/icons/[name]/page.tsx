import { readFileSync } from "node:fs";
import { join } from "node:path";

import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BuiltPageLoading } from "@/components/docs/built-page";
import { DRAWINGS } from "@/components/docs/icon-drawings";
import { drawingOf } from "@/components/docs/icon-outlines";
import { IconLink } from "@/components/docs/icon-link";
import { IconStage, IconStyleViews } from "@/components/docs/icon-stage";
import { A, DocShell, List, Table, type DocSection } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
import { Button } from "@/components/ui/button";
import { ICON_PROPS, iconInfo, iconPrompt, installCommand } from "@/lib/agent";
import { ahead } from "@/lib/ahead";
import { findBlock } from "@/lib/blocks";
import { findComponent } from "@/lib/catalog";
import { iconSvg } from "@/lib/icon-svg";
import { ICONS, ICON_PIXELS, ICON_STYLES, findIcon, iconStyles, iconUsage, relatedIcons, type IconItem } from "@/lib/icons";
import { usersOf } from "@/lib/registry";
import { findScreen } from "@/lib/screens";

type Props = { params: Promise<{ name: string }> };

export function generateStaticParams() {
  return ahead(ICONS.map(({ name }) => ({ name })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const icon = findIcon((await params).name);
  return icon ? { title: `${icon.title} icon for React`, description: `An animated ${icon.title.toLowerCase()} icon in ${iconStyles()}. ${iconInfo(icon).motion}` } : {};
}

export default function IconPage({ params }: Props) {
  return (
    <Suspense fallback={<BuiltPageLoading />}>
      <Content params={params} />
    </Suspense>
  );
}

/** Everything in Plain that shows this icon, by kind, each one a link to its page. */
function usesOf(name: string) {
  const users = usersOf(`icon-${name}`);
  return [
    { label: "Components", path: "components", find: findComponent },
    { label: "Blocks", path: "blocks", find: findBlock },
    { label: "Screens", path: "screens", find: findScreen },
  ]
    .map(({ label, path, find }) => ({
      label,
      links: users.flatMap((user) => {
        const item = find(user);
        return item ? [{ href: `/${path}/${user}`, title: item.title }] : [];
      }),
    }))
    .filter((group) => group.links.length > 0);
}

const step = (icon?: IconItem) => icon && { href: `/icons/${icon.name}`, title: icon.title };

async function Content({ params }: Props) {
  const icon = findIcon((await params).name);
  if (!icon) notFound();

  const { name, title } = icon;
  const info = iconInfo(icon);
  const prompt = iconPrompt(icon);
  const Drawing = DRAWINGS[name];
  const at = ICONS.indexOf(icon);
  const uses = usesOf(name);

  const sections: (DocSection | false)[] = [
    {
      id: "installation",
      title: "Installation",
      body: (
        <>
          <InstallCommand items={`@plain/${info.item}`} />
          <p>
            It writes <Code>{info.file}</Code> and the files every icon shares. New to Plain?{" "}
            <A href="/docs/installation">Add the registry first</A>.
          </p>
        </>
      ),
    },
    {
      id: "usage",
      title: "Usage",
      body: (
        <>
          <Snippet
            code={`import { ${info.component} } from "@/components/icons/${name}"

<Button>
  <${info.component} /> ${title}
</Button>

{/* On its own it needs a name. */}
<Button variant="secondary" size="icon" aria-label="${title}">
  <${info.component} />
</Button>

{/* Solid marks the selected item. */}
<${info.component} variant={selected ? "solid" : "outline"} />`}
          />
          <div className="flex flex-wrap items-center justify-center gap-3 rounded-(--card-radius) border border-line bg-page px-6 py-9">
            <Button>
              <Drawing /> {title}
            </Button>
            <Button variant="secondary">
              <Drawing /> {title}
            </Button>
            <Button variant="outline">
              <Drawing variant="solid" /> {title}
            </Button>
            <Button variant="secondary" size="icon" aria-label={title}>
              <Drawing />
            </Button>
          </div>
        </>
      ),
    },
    {
      id: "styles",
      title: "Styles and sizes",
      body: (
        <div className="grid gap-4 sm:grid-cols-2">
          {ICON_STYLES.map((s) => (
            <figure key={s.id} className="overflow-hidden rounded-(--card-radius) border border-line bg-surface shadow-card">
              {["light", "dark"].map((mode) => (
                <div key={mode} className={`${mode} flex h-20 items-center justify-center gap-6 bg-page text-ink`}>
                  {ICON_PIXELS.map((px) => (
                    <Drawing key={px} variant={s.id} size={px} />
                  ))}
                </div>
              ))}
              <figcaption className="border-t border-line px-4 py-3 text-[13.5px]">
                <span className="font-medium text-ink">{s.label}</span> {s.text}
              </figcaption>
            </figure>
          ))}
        </div>
      ),
    },
    {
      id: "motion",
      title: "Motion",
      body: (
        <List
          items={[
            info.motion,
            "It plays once when its button, link or menu item is hovered, tapped or focused.",
            <>
              To choose the moment yourself, set <Code>play=&quot;none&quot;</Code> and call <Code>play()</Code> on its ref.
            </>,
            "It stays still for people who ask for less motion.",
          ]}
        />
      ),
    },
    {
      id: "svg",
      title: "SVG",
      body: (
        <>
          <p>The same drawings, without the motion. If you paste one that has a mask into a page twice, give each copy a mask id of its own.</p>
          <IconStyleViews
            views={ICON_STYLES.map((s) => {
              const svg = iconSvg(name, s.id);
              const file = `${name}-${s.id}.svg`;
              return {
                id: s.id,
                label: s.label,
                view: (
                  <div className="grid justify-items-start gap-2.5">
                    <Snippet name={file} code={svg} className="w-full" />
                    <Button asChild variant="secondary" size="sm">
                      <a href={`data:image/svg+xml,${encodeURIComponent(svg)}`} download={file}>
                        Download {s.label.toLowerCase()}
                      </a>
                    </Button>
                  </div>
                ),
              };
            })}
          />
        </>
      ),
    },
    {
      id: "props",
      title: "Props",
      body: (
        <Table head={["Prop", "Type", "Default", "What it does"]} cols={["19%", "29%", "14%", "38%"]}>
          {ICON_PROPS.map(([prop, type, fallback, text]) => (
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
    uses.length > 0 && {
      id: "used",
      title: "Where Plain uses it",
      body: (
        <dl className="grid gap-4">
          {uses.map((group) => (
            <div key={group.label} className="grid gap-x-6 gap-y-1 sm:grid-cols-[110px_minmax(0,1fr)]">
              <dt className="font-medium text-ink">{group.label}</dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1.5">
                {group.links.map((link) => (
                  <A key={link.href} href={link.href}>
                    {link.title}
                  </A>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "related",
      title: "Related icons",
      body: (
        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {relatedIcons(icon).map((other) => {
            const Other = DRAWINGS[other.name];
            return (
              <li key={other.name}>
                <IconLink
                  href={`/icons/${other.name}`}
                  className="flex h-24 flex-col items-center justify-center gap-3 rounded-xl border border-line bg-surface px-2 text-center text-[13px] text-ink-2 shadow-card transition-colors hover:border-line-strong hover:bg-hover focus-ring"
                >
                  <Other size={24} className="text-ink" />
                  {other.title}
                </IconLink>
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
          <Snippet
            name={info.file}
            code={readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), info.file), "utf8")}
            className="[&_[data-slot=code-block-code]]:max-h-[440px] [&_[data-slot=code-block-code]]:overflow-y-auto"
          />
        </>
      ),
    },
  ];

  return (
    <DocShell
      wide
      title={title}
      text={info.motion.match(/^.*?\.(?=\s|$)/)?.[0] ?? info.motion}
      top={
        <IconStage
          name={name}
          title={title}
          drawing={drawingOf(name)}
          styles={ICON_STYLES.map((s) => {
            const usage = iconUsage(name, s.id);
            return { id: s.id, label: s.label, usage, code: <Snippet code={usage} /> };
          })}
          agent={{
            title: `the ${title} icon`,
            install: installCommand([info.item], "npm"),
            prompt,
            link: prompt,
            markdown: `/icons/${name}.md`,
            registry: `/r/${info.item}.json`,
          }}
        />
      }
      sections={sections.filter((section): section is DocSection => !!section)}
      prev={step(ICONS[at - 1])}
      next={step(ICONS[at + 1])}
    />
  );
}
