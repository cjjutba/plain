import { MARK } from "@/components/blocks/plain-mark";

/** The mark on a black tile, as an SVG file. The colours are fixed, because a tab or a phone knows no tokens. */
export function tile({ corner, scale, small = false }: { corner: number; scale: number; small?: boolean }) {
  const { body, stone } = small ? MARK.small : MARK;
  const edge = Number((16 - 16 * scale).toFixed(2));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32"${corner ? ` rx="${corner}"` : ""}/><g transform="translate(${edge} ${edge}) scale(${String(scale).replace(/^0/, "")})"><path fill="#fff" d="${body}"/><path fill="#6f9bff" d="${stone}"/></g></svg>\n`;
}

/** app/icon.svg. `pnpm logo` writes it, and a test checks that it is the mark of today. */
export const tabIcon = () => tile({ corner: 7.5, scale: 0.8, small: true });
