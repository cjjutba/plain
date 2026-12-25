import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "a", as: "line", d: "M1.5 7.5l2-5 2 5M2.2 5.9h2.6" },
  { part: "b", as: "line", d: "M9.75 2.5v5h1.9a1.4 1.4 0 0 0 0-2.8h-1.9M9.75 2.5h1.5a1.1 1.1 0 0 1 0 2.2" },
  { part: "c", as: "line", d: "M10.1 10.6c-.4-.7-1.1-1.1-2-1.1-1.4 0-2.35 1-2.35 2.5s.95 2.5 2.35 2.5c.9 0 1.6-.4 2-1.1", stone: true },
]

/* A, B, C. */
const motion: IconMotion = {
  a: hop(0.9, "3.5px 7.5px"),
  b: hop(0.9, "11px 7.5px", { delay: 80 }),
  c: hop(0.9, "8px 14.5px", { delay: 160 }),
}

function AlphabetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlphabetIcon }
