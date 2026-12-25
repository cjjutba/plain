import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "low", as: "line", d: "M2 11.1c.15.4.45.7.95.9l3.55 1.65c1 .45 2 .45 3 0L13.05 12c.5-.2.8-.5.95-.9" },
  { part: "mid", as: "line", d: "M2 8.1c.15.4.45.7.95.9l3.55 1.65c1 .45 2 .45 3 0L13.05 9c.5-.2.8-.5.95-.9" },
  { part: "top", as: "body", d: "M6.5 2.1c1-.45 2-.45 3 0l3.9 1.8c1 .45 1 1.7 0 2.15l-3.9 1.8c-1 .45-2 .45-3 0l-3.9-1.8c-1-.45-1-1.7 0-2.15Z", stone: true },
]

/* The top sheet is lifted off the pile and drops back, and the pile gives under it. */
const motion: IconMotion = {
  top: hop(1.4, "8px 8px"),
  mid: settle(0.6, { delay: 220 }),
  low: settle(0.3, { delay: 260 }),
}

function LayersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LayersIcon }
