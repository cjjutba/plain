import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "low", as: "line", d: "M1.75 11l5.35 2.65c.6.3 1.2.3 1.8 0L14.25 11", low: true },
  { part: "mid", as: "line", d: "M1.75 8l5.35 2.65c.6.3 1.2.3 1.8 0L14.25 8", low: true },
  { part: "top", as: "body", d: "M8 1.5C8.35 1.5 8.7 1.6 9 1.75L13.9 4.2C14.6 4.55 14.6 5.35 13.9 5.7L9 8.15C8.7 8.3 8.35 8.4 8 8.4C7.65 8.4 7.3 8.3 7 8.15L2.1 5.7C1.4 5.35 1.4 4.55 2.1 4.2L7 1.75C7.3 1.6 7.65 1.5 8 1.5Z", stone: true },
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
