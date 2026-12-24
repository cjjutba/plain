"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { BellIcon } from "@/components/icons/bell";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { CopyIcon } from "@/components/icons/copy";
import { DownloadIcon } from "@/components/icons/download";
import { EyeIcon } from "@/components/icons/eye";
import { FolderIcon } from "@/components/icons/folder";
import { Icon, type IconHandle, type IconPlay, type IconProps } from "@/components/icons/icon";
import { InboxIcon } from "@/components/icons/inbox";
import { LockIcon } from "@/components/icons/lock";
import { SearchIcon } from "@/components/icons/search";
import { SettingsIcon } from "@/components/icons/settings";
import { SparklesIcon } from "@/components/icons/sparkles";
import { TrashIcon } from "@/components/icons/trash";
import { InstallCommand } from "@/components/site/install";
import { Seg } from "@/components/site/look";
import { useCallOff, useOnDemand } from "@/components/site/on-demand";
import { ICON_PICKED } from "@/components/site/search";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { CopyButton } from "@/components/ui/copy-button";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";
import { SearchField } from "@/components/ui/search-field";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { ICONS, ICON_CATEGORIES, findIcon, iconExport, searchIcons, type IconItem, type IconName } from "@/lib/icons";
import { cn } from "@/lib/utils";

import type { Outline } from "./icon-outlines";

type Variant = NonNullable<IconProps["variant"]>;

/* The outlines come with the page. The code of the icons, which has the solid ones, comes when someone reaches for them. */
const loadDrawings = () => import("./icon-drawings").then((m) => m.DRAWINGS);
type Drawings = { outlines: Record<string, Outline>; full: Awaited<ReturnType<typeof loadDrawings>> | null };
const DrawingsContext = createContext<Drawings>({ outlines: {}, full: null });

/** One icon by name. A solid one that has not arrived yet keeps its place. */
function Drawing({ name, variant = "outline", ...props }: IconProps & { name: string }) {
  const { outlines, full } = useContext(DrawingsContext);
  if (variant === "outline") return <Icon {...outlines[name]} {...props} />;
  /* The page opens on the bell, and the examples below bring it anyway. */
  const Solid = full?.[name as IconName] ?? (name === "bell" ? BellIcon : null);
  return Solid ? <Solid variant="solid" {...props} /> : <Icon motion={NO_MOTION} {...props}>{null}</Icon>;
}
const NO_MOTION = {};

/* The drawer is for narrow screens, so a wide one never downloads it. */
const loadPanel = () => import("./icon-drawer").then((m) => m.IconDrawer);
const isNarrow = () => !window.matchMedia("(min-width: 1280px)").matches;

/* The icon as a file: what is on the page, without the hooks the motion uses. */
function svgSource(svg: SVGSVGElement) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  for (const el of [copy, ...copy.querySelectorAll("*")]) {
    for (const name of ["data-part", "data-slot", "style", "class", "aria-hidden"]) el.removeAttribute(name);
  }
  copy.setAttribute("width", "24");
  copy.setAttribute("height", "24");
  return new XMLSerializer().serializeToString(copy);
}

export function IconLibrary({ outlines }: { outlines: Record<string, Outline> }) {
  const [style, setStyle] = useState<Variant>("outline");
  const [full, wantFull] = useOnDemand(loadDrawings, useCallback(() => setStyle("outline"), []));
  const drawings = useMemo(() => ({ outlines, full }), [outlines, full]);
  /* The outlines stay until the solid ones are there, so the page is never empty in between. */
  const variant = full ? style : "outline";
  const [size, setSize] = useState("24");
  const [play, setPlay] = useState<IconPlay>("hover");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<IconItem>(findIcon("bell")!);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  const [Panel, want] = useOnDemand(loadPanel, close);
  useCallOff(open && !Panel, close);

  /* On a narrow screen the panel is a drawer. */
  const show = useCallback(
    (icon: IconItem) => {
      setPicked(icon);
      wantFull();
      if (!isNarrow()) return;
      want();
      setOpen(true);
    },
    [want, wantFull],
  );

  const pickStyle = (next: Variant) => {
    wantFull();
    setStyle(next);
  };

  /* /icons#lock opens on the lock. The router changes the hash without a hashchange, so the site search says it picked one. */
  useEffect(() => {
    const read = () => {
      const icon = findIcon(window.location.hash.slice(1));
      if (icon) show(icon);
    };
    const picked = (event: Event) => {
      const icon = findIcon((event as CustomEvent<string>).detail);
      if (icon) show(icon);
    };
    read();
    window.addEventListener("hashchange", read);
    window.addEventListener(ICON_PICKED, picked);
    return () => {
      window.removeEventListener("hashchange", read);
      window.removeEventListener(ICON_PICKED, picked);
    };
  }, [show]);

  const pick = (icon: IconItem) => {
    window.history.replaceState(window.history.state, "", `#${icon.name}`);
    /* The list on this page and the sidebar both follow it. */
    window.dispatchEvent(new CustomEvent(ICON_PICKED, { detail: icon.name }));
  };

  const found = searchIcons(query);
  const groups = query.trim()
    ? [{ id: "found", label: found.length === 1 ? "1 match" : `${found.length} matches`, icons: found }]
    : ICON_CATEGORIES.map((c) => ({ ...c, icons: ICONS.filter((i) => i.category === c.id) }));

  const detail = <Detail key={picked.name} icon={picked} variant={variant} play={play} />;

  return (
    <DrawingsContext value={drawings}>
      <div className="mt-8 flex flex-wrap items-center gap-2.5" onPointerEnter={wantFull}>
        <SearchField value={query} onValueChange={setQuery} placeholder="Search icons" aria-label="Search icons" className="w-full sm:w-64" />
        <Seg label="Style" value={style} onChange={pickStyle} options={[{ value: "outline", label: "Outline" }, { value: "solid", label: "Solid" }]} />
        <Seg label="Size" value={size} onChange={setSize} options={["16", "20", "24", "32"].map((s) => ({ value: s, label: `${s}px` }))} />
        <Seg
          label="Play on"
          value={play}
          onChange={setPlay}
          options={[
            { value: "hover", label: "On hover" },
            { value: "click", label: "On click" },
            { value: "none", label: "Still" },
          ]}
        />
      </div>
      <p aria-live="polite" className="sr-only">
        {query.trim() && `${found.length} icons found`}
      </p>

      <div className="mt-8 grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-10">
        {/* A finger that lands on an icon starts the download of the drawer, before the tap is over. */}
        <div className="grid min-w-0 gap-9" onPointerEnter={wantFull} onPointerDown={() => isNarrow() && want()}>
          {query.trim() && !found.length ? (
            <EmptyState className="rounded-(--card-radius) border border-line">
              <EmptyStateIcon>
                <SearchIcon />
              </EmptyStateIcon>
              <EmptyStateTitle>No icon for that yet</EmptyStateTitle>
              <EmptyStateDescription>Try another word for the same thing.</EmptyStateDescription>
              <EmptyStateActions>
                <Button variant="secondary" onClick={() => setQuery("")}>
                  Show every icon
                </Button>
              </EmptyStateActions>
            </EmptyState>
          ) : (
            groups.map((group) => (
              <section key={group.id} aria-labelledby={`icons-${group.id}`}>
                <h2 id={`icons-${group.id}`} className="mb-3 text-[14px] font-medium">
                  {group.label}
                </h2>
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2">
                  {group.icons.map((icon) => {
                    const on = icon.name === picked.name;
                    return (
                      <li key={icon.name} id={icon.name} className="scroll-mt-24">
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => pick(icon)}
                          className={cn(
                            "flex h-26 w-full cursor-pointer flex-col items-center rounded-xl border border-transparent px-1.5 pb-1.5 text-ink transition-colors duration-(--motion-fast) hover:bg-hover focus-ring",
                            on && "border-line bg-surface shadow-card hover:bg-surface",
                          )}
                        >
                          <span className="grid flex-1 place-items-center">
                            <Drawing name={icon.name} variant={variant} size={Number(size)} play={play} />
                          </span>
                          <span className={cn("line-clamp-2 min-h-8 w-full text-center text-[12.5px] leading-4 text-balance", on ? "text-ink" : "text-ink-2")}>{icon.title}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          )}
        </div>

        <aside aria-label={`${picked.title} icon`} className="sticky top-24 hidden xl:block">
          {detail}
        </aside>
      </div>

      {Panel && (
        <Panel open={open} onOpenChange={setOpen} title={picked.title}>
          {detail}
        </Panel>
      )}

      <h2 className="mt-16 text-[20px] font-semibold tracking-[-0.015em]">
        In an app <span className="font-normal text-ink-2">at 16px, where the selected item turns solid.</span>
      </h2>
      <InUse play={play} />
    </DrawingsContext>
  );
}

/* The panel is narrow, so long commands wrap instead of running off the side. */
const WRAP = "[&_pre]:w-full! [&_pre]:whitespace-pre-wrap! [&_pre]:wrap-anywhere";

/* One icon up close, with the command, the import and the SVG. */
function Detail({ icon, variant, play }: { icon: IconItem; variant: Variant; play: IconPlay }) {
  const Name = iconExport(icon.name);
  const handle = useRef<IconHandle>(null);
  const stage = useRef<HTMLButtonElement>(null);
  const [svg, setSvg] = useState("");

  /* Read the drawing off the page once it is there, so the copy is ready before the click. */
  useEffect(() => {
    const timer = setTimeout(() => {
      const drawn = stage.current?.querySelector("svg");
      if (drawn) setSvg(svgSource(drawn));
    });
    return () => clearTimeout(timer);
  }, [variant]);

  const props = `${variant === "solid" ? ' variant="solid"' : ""}${play === "hover" ? "" : ` play="${play}"`}`;

  return (
    <div className="grid min-w-0 gap-4">
      <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
        <button
          ref={stage}
          type="button"
          aria-label={`Play ${icon.title}`}
          onClick={() => handle.current?.play()}
          className="grid h-44 w-full cursor-pointer place-items-center bg-page text-ink focus-ring-inset"
        >
          <Drawing name={icon.name} ref={handle} variant={variant} size={88} play={play === "none" ? "none" : "hover"} />
        </button>
        <div className="flex items-center gap-4 border-t border-line px-4 py-3">
          <span className="mr-auto min-w-0">
            <span className="block truncate text-[14.5px] font-medium">{icon.title}</span>
            <span className="block truncate font-mono text-[12px] text-ink-2">{Name}</span>
          </span>
          <span aria-hidden className="flex items-center gap-3 text-ink-2">
            <Drawing name={icon.name} size={16} play="none" />
            <Drawing name={icon.name} size={16} play="none" variant="solid" />
            <Drawing name={icon.name} size={24} play="none" />
            <Drawing name={icon.name} size={24} play="none" variant="solid" />
          </span>
        </div>
      </div>
      <InstallCommand className={WRAP} items={`@plain/icon-${icon.name}`} />
      <CodeBlock className={WRAP} name="React" code={`import { ${Name} } from "@/components/icons/${icon.name}"\n\n<${Name}${props} />`} />
      <CopyButton
        value={svg}
        variant="secondary"
        size="default"
        className="w-full text-ink"
      >
        Copy SVG
      </CopyButton>
    </div>
  );
}

const NAV = [
  { title: "Inbox", Drawing: InboxIcon },
  { title: "Search", Drawing: SearchIcon },
  { title: "Projects", Drawing: FolderIcon },
  { title: "Notifications", Drawing: BellIcon },
  { title: "Settings", Drawing: SettingsIcon },
];

function InUse({ play }: { play: IconPlay }) {
  const [active, setActive] = useState("Inbox");
  return (
    <div className="mt-5 grid gap-3 md:grid-cols-[264px_minmax(0,1fr)]">
      <div className="rounded-card border border-line bg-canvas p-2.5">
        <SidebarMenu>
          {NAV.map(({ title, Drawing }) => (
            <SidebarMenuItem key={title}>
              <SidebarMenuButton isActive={active === title} onClick={() => setActive(title)}>
                <Drawing play={play} variant={active === title ? "solid" : "outline"} />
                <span>{title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </div>
      <div className="flex flex-wrap content-center items-center justify-center gap-2.5 rounded-card border border-line bg-page px-6 py-10">
        <Button>
          <SparklesIcon play={play} /> Summarise
        </Button>
        <Button variant="secondary">
          <DownloadIcon play={play} /> Export
        </Button>
        <Button variant="outline">
          Sort <ChevronDownIcon play={play} />
        </Button>
        <Button variant="destructive">
          <TrashIcon play={play} /> Delete
        </Button>
        <Button variant="ghost">
          <CopyIcon play={play} /> Copy link
        </Button>
        <Button variant="secondary" size="icon" aria-label="Notifications">
          <BellIcon play={play} />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Preview">
          <EyeIcon play={play} />
        </Button>
        <Button variant="secondary" size="icon" aria-label="Lock">
          <LockIcon play={play} />
        </Button>
      </div>
    </div>
  );
}
