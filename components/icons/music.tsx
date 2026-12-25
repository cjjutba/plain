import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "notes", as: "line", d: "M6.1 11.7V5c0-1 .5-1.6 1.45-1.85l4.4-1.1c1.1-.25 1.8.3 1.8 1.4v6.5" },
  { part: "low", as: "body", d: "M4.1 9.7c-1.23 0-2.1 .87-2.1 2.1s.87 2.1 2.1 2.1 2.1-.87 2.1-2.1-.87-2.1-2.1-2.1Z", stone: true },
  { part: "high", as: "body", d: "M11.75 7.9c-1.23 0-2.1 .87-2.1 2.1s.87 2.1 2.1 2.1 2.1-.87 2.1-2.1-.87-2.1-2.1-2.1Z", stone: true },
]

/* It hops to the beat, the high note a touch late. */
const motion: IconMotion = {
  notes: hop(1.3, "8px 14px"),
  low: hop(1.3, "8px 14px"),
  high: hop(1.3, "8px 14px", { delay: 50 }),
}

function MusicIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MusicIcon }
