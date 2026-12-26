import { A, DocShell, List } from "@/components/docs/page";
import { ProStage, type ProView } from "@/components/docs/pro-stage";
import { SaveButton } from "@/components/site/account/save-button";
import { ProBadge } from "@/components/site/pro-badge";
import { ProInstall } from "@/components/site/pro-install";
import addresses from "@/content/pro/addresses.json";
import { ON_SALE, PRICE } from "@/lib/pricing";
import { flowSlug, partsOfKind, pictureName, picturesOf, piecesOf, viewPictures, type ProPiece, type ProProduct, type ProScreen, type ProSet } from "@/lib/pro";
import { SHOWCASE } from "@/lib/showcase";

/** What a page says in the place where a free one has its install command. Someone who has Pro gets the command for `names`. */
export function HowToGet({ names }: { names?: string[] }) {
  return (
    <>
      <p className="pro:hidden">
        It comes with <A href="/pro">Plain Pro</A>, for <A href="/pricing">${PRICE.full} once or ${PRICE.yearly} a year</A>.{!ON_SALE && " Pro is not on sale yet."}
      </p>
      {names && <ProInstall names={names} />}
    </>
  );
}

const ADDRESSES = addresses as Record<string, string>;

/** A page of a product in Plain Pro, opened with a sample person signed in. */
export const inApp = (href: string) => `/preview?to=${encodeURIComponent(href)}`;

/** A flow and a screen run in their app. A block, a component and a screen without an address run alone. */
export function liveOf(piece: ProPiece) {
  const href = ADDRESSES[piece.picture] ?? (piece.kind === "flow" ? piece.flow.href : undefined);
  return href ? inApp(href) : `/view/${(piece as Exclude<ProPiece, { kind: "flow" }>).part.name}`;
}

/** Whether its picture shows the page it opens on. Some pictures show what a few presses later is there. */
export const isExact = (piece: ProPiece) => piece.picture in ADDRESSES;

/** The preview of a whole product: its first page, where each flow starts, and the screens only a link leads to. */
export function stageOf(product: ProProduct) {
  const { start } = SHOWCASE[product.slug];
  const cover = { id: "cover", label: "The app", live: inApp(product.href), pictures: picturesOf(product.cover), name: product.cover };
  const flows = product.flows.map((flow) => {
    const name = pictureName(`${product.name}-flow-${flow.id}`);
    return { id: flow.id, label: flow.title, live: inApp(flow.href), pictures: picturesOf(name), name };
  });
  const screens = partsOfKind(product, "screen").filter((part) => start || part.name !== product.cover).map((part) => ({ id: part.slug, label: part.title, live: `/view/${part.name}`, pictures: picturesOf(part.name), name: part.name, unlisted: true }));
  return { title: product.title, product: product.name, start, views: [...(start ? [] : [cover]), ...flows, ...screens] };
}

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
  const step = (one?: ProScreen) => one && { href: `/screens/${one.name}`, title: one.title, pro: true };
  return (
    <DocShell
      wide
      title={screen.title}
      aside={<SaveButton title={screen.title} />}
      badge={<ProBadge />}
      above={<A href={`/screens/${set.id}`}>{set.label}</A>}
      text={screen.summary ?? screen.description}
      top={<ProStage apart title={screen.title} views={viewsOf(screen)} mode={screen.mode} list="Pages and states" />}
      sections={[{ id: "get-it", title: "How you get it", body: <HowToGet names={[screen.name]} /> }]}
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
  const step = (one?: ProPiece) => one && { href: `${home}/${one.slug}`, title: one.title, pro: true };
  const parts = product.groups.flatMap((group) => group.parts);
  const flows = piece.kind === "flow" ? [] : product.flows.filter((flow) => flow.parts.includes(piece.part.name));
  const made = piece.kind === "flow" ? piece.flow.parts.flatMap((name) => parts.find((part) => part.name === name) ?? []) : [];

  return (
    <DocShell
      wide
      title={piece.title}
      aside={<SaveButton title={piece.title} />}
      badge={<ProBadge />}
      above={
        <>
          {KINDS[piece.kind]} in <A href={home}>{product.title}</A>
        </>
      }
      text={piece.description}
      top={<ProStage title={piece.title} part={piece.kind === "block" || piece.kind === "component"} views={[{ id: piece.slug, label: piece.title, live: liveOf(piece), pictures: picturesOf(piece.picture) }]} />}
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
                        <A href={`${home}/${part.slug}`}>{part.title}</A> <ProBadge small className="ml-0.5 align-middle" />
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
                        <A href={`${home}/${flowSlug(flow)}`}>{flow.title}</A> <ProBadge small className="ml-0.5 align-middle" />
                      </span>
                    ))}
                  />
                ),
              },
            ]
          : []),
        { id: "get-it", title: "How you get it", body: <HowToGet names={piece.kind === "flow" ? piece.flow.parts : [piece.part.name]} /> },
      ]}
      prev={step(all[at - 1])}
      next={step(all[at + 1])}
    />
  );
}

