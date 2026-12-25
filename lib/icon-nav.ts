/*
 * The icons in the sidebar. Every page of the docs carries this list, so an icon
 * is one short string: its name, and its title only where the name doesn't say it.
 */
export type IconNav = { id: string; label: string; items: string[] }[];

/** "arrow-up" reads as "Arrow up". */
const plainTitle = (name: string) => (name[0].toUpperCase() + name.slice(1)).replaceAll("-", " ");

export const packNavIcon = ({ name, title }: { name: string; title: string }) => (title === plainTitle(name) ? name : `${name}:${title}`);

export function readNavIcon(item: string): { name: string; title: string } {
  const at = item.indexOf(":");
  return at < 0 ? { name: item, title: plainTitle(item) } : { name: item.slice(0, at), title: item.slice(at + 1) };
}
