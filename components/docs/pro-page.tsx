import Link from "next/link";

import { A, DocShell, List } from "@/components/docs/page";
import { ProStage, type ProView } from "@/components/docs/pro-stage";
import { ProBadge } from "@/components/site/pro-badge";
import { PRICE } from "@/lib/pricing";
import { flowSlug, partsOfKind, picturesOf, piecesOf, viewPictures, type ProPiece, type ProProduct, type ProScreen, type ProSet } from "@/lib/pro";

/** What a page says in the place where a free one has its install command. */
function HowToGet() {
  return (
    <>
      <p>
        This comes with <A href="/pro">Plain Pro</A>: every product and set, with their code, for ${PRICE.full} once or ${PRICE.yearly} a year. You own the files, the same as with the free kit.
      </p>
      <p>
        Pro is not on sale yet, so there is no command to copy here. <A href="/pricing">The price and what is in it</A> are on the pricing page.
      </p>
    </>
  );
}

/** A page of a product in Plain Pro, opened with a sample person signed in. */
export const inApp = (href: string) => `/preview?to=${encodeURIComponent(href)}`;

/** The address of every view a screen has in Plain Pro, the pictured ones with their picture. */
export function viewsOf(screen: ProScreen): ProView[] {
  const pictured = new Map(viewPictures(screen).map((view) => [view.id, view.picture]));
  return screen.views.map(({ id, label }, n) => ({
    id,
    label: n === 0 && label === "Main" ? "First page" : label,
    live: `/view/${screen.name}?${screen.param}=${id}`,
    pictures: n === 0 ? picturesOf(screen.name) : pictured.has(id) ? { [screen.mode]: pictured.get(id) } : undefined,
  }));
}

/** One screen of a Pro set. */
export function ProScreenPage({ set, screen }: { set: ProSet; screen: ProScreen }) {
  const at = set.screens.indexOf(screen);
  const step = (one?: ProScreen) => one && { href: `/screens/${one.name}`, title: one.title, text: one.description };
  return (
    <DocShell
      wide
      title={screen.title}
      badge={<ProBadge className="h-6 px-2.5 text-[12.5px]" />}
      above={
        <>
          Screen in <A href={`/screens#${set.id}`}>{set.label}</A>
        </>
      }
      text={screen.description}
      top={<ProStage title={screen.title} views={viewsOf(screen)} mode={screen.mode} list="Pages and states" />}
      sections={[{ id: "get-it", title: "How you get it", body: <HowToGet /> }]}
      prev={step(set.screens[at - 1])}
      next={step(set.screens[at + 1])}
    />
  );
}

const KINDS = { flow: "Flow", screen: "Screen", block: "Block", component: "Component" };

/** A flow, a screen, a block or a component of a Pro product. */
export function ProPiecePage({ product, piece }: { product: ProProduct; piece: ProPiece }) {
  const home = `/products/${product.slug}`;
  const all = piecesOf(product).filter((one) => one.kind === piece.kind);
  const at = all.findIndex((one) => one.slug === piece.slug);
  const step = (one?: ProPiece) => one && { href: `${home}/${one.slug}`, title: one.title, text: one.description };
  const parts = product.groups.flatMap((group) => group.parts);
  const live =
    piece.kind === "flow" ? inApp(piece.flow.href) : `/view/${piece.part.name}`;
  const flows = piece.kind === "flow" ? [] : product.flows.filter((flow) => flow.parts.includes(piece.part.name));
  const made = piece.kind === "flow" ? piece.flow.parts.flatMap((name) => parts.find((part) => part.name === name) ?? []) : [];

  return (
    <DocShell
      wide
      title={piece.title}
      badge={<ProBadge className="h-6 px-2.5 text-[12.5px]" />}
      above={
        <>
          {KINDS[piece.kind]} in <A href={home}>{product.title}</A>
        </>
      }
      text={piece.description}
      top={<ProStage title={piece.title} part={piece.kind === "block" || piece.kind === "component"} views={[{ id: piece.slug, label: piece.title, live, pictures: picturesOf(piece.picture) }]} />}
      sections={[
        ...(made.length
          ? [
              {
                id: "made-of",
                title: "Made of",
                body: (
                  <List
                    items={made.map((part) => (
                      <span key={part.name}>
                        <A href={`${home}/${part.slug}`}>{part.title}</A>. {part.description}
                      </span>
                    ))}
                  />
                ),
              },
            ]
          : []),
        ...(flows.length
          ? [
              {
                id: "flows",
                title: "Where it is used",
                body: (
                  <List
                    items={flows.map((flow) => (
                      <span key={flow.id}>
                        <A href={`${home}/${flowSlug(flow)}`}>{flow.title}</A>. {flow.text}
                      </span>
                    ))}
                  />
                ),
              },
            ]
          : []),
        { id: "get-it", title: "How you get it", body: <HowToGet /> },
      ]}
      prev={step(all[at - 1])}
      next={step(all[at + 1])}
    />
  );
}

/** "17 screens, 28 blocks and 18 components". */
export function countsOf(product: ProProduct) {
  return `${product.flows.length} flows, ${partsOfKind(product, "screen").length} screens, ${partsOfKind(product, "block").length} blocks and ${partsOfKind(product, "component").length} components`;
}

/** The chips at the top of a long page that go to its parts. */
export function Jump({ items }: { items: { href: string; label: string; count: number; pro?: boolean }[] }) {
  return (
    <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="inline-flex h-8 items-center gap-2 rounded-pill bg-fill px-3.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring">
          {item.label}
          <span className="font-mono text-[11.5px] text-ink-2 tabular-nums">{item.count}</span>
          {item.pro && <ProBadge className="-mr-1.5 h-[18px] px-1.5 text-[11px]" />}
        </Link>
      ))}
    </nav>
  );
}
