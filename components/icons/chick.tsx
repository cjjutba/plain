import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tuft", as: "line", d: "M8 2.5V1.25M8 2.5L6.75 1.6" },
  { part: "body", as: "body", d: "M8 2.5c3.4 0 5.75 2.9 5.75 6.4 0 3-2.2 4.85-5.75 4.85S2.25 11.9 2.25 8.9C2.25 5.4 4.6 2.5 8 2.5Z", low: true, joined: true },
  { part: "eyes", as: "line", d: "M5.75 7h.1M10.15 7h.1", cut: true },
  { part: "beak", as: "dot", d: "M6.9 8h2.2c.35 0 .45.3.22.58l-.92 1.17c-.23.28-.57.28-.8 0L6.68 8.58C6.45 8.3 6.55 8 6.9 8Z", cut: true, stone: true },
  { part: "feet", as: "line", d: "M6.25 13.75v1M9.75 13.75v1" },
]

/* It hops. */
const motion: IconMotion = {
  tuft: hop(0.9, "8px 14.5px"),
  body: hop(0.9, "8px 14.5px"),
  eyes: hop(0.9, "8px 14.5px"),
  beak: hop(0.9, "8px 14.5px"),
  feet: hop(0.9, "8px 14.5px"),
}

function ChickIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChickIcon }
