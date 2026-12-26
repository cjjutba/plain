import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "straw", as: "line", d: "M8.25 4.5l1-3.25h2" },
  { part: "cup", as: "body", d: "M3.5 4.5h9l-.95 8.15c-.15 1.2-.85 1.85-2.05 1.85h-3c-1.2 0-1.9-.65-2.05-1.85Z", low: true, joined: true },
  { part: "lid", as: "line", d: "M2.5 4.5h11", joined: true },
  { part: "pearls", as: "dot", d: "M7.25 12a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
  { part: "pearls", as: "dot", d: "M9.85 12.1a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
  { part: "pearls", as: "dot", d: "M8.5 9.9a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
]

/* The pearls float up. */
const motion: IconMotion = {
  straw: settle(0.3),
  cup: settle(0.2),
  lid: settle(0.2),
  pearls: nudge(0, -1.1),
}

function BubbleTeaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BubbleTeaIcon }
