import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tuft", as: "line", d: "M8 2.5V1.25M8 2.5L6.75 1.6" },
  { part: "body", as: "body", d: "M8 2.5c3.4 0 5.75 2.9 5.75 6.4 0 3-2.2 4.85-5.75 4.85S2.25 11.9 2.25 8.9C2.25 5.4 4.6 2.5 8 2.5Z", low: true },
  { part: "eyes", as: "line", d: "M5.75 7h.1M10.15 7h.1", cut: true },
  { part: "beak", as: "body", d: "M7.09 8.54C6.97 8.36 7.03 8.25 7.25 8.25L8.75 8.25C8.97 8.25 9.03 8.36 8.91 8.54L8.19 9.61C8.07 9.79 7.93 9.79 7.81 9.61Z", cut: true, stone: true },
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
