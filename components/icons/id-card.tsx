import { Icon, hop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "head", as: "body", d: "M6.85 6.4a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", cut: true, stone: true },
  { part: "body", as: "line", d: "M3.75 10.9c.25-.95.85-1.4 1.75-1.4s1.5.45 1.75 1.4", cut: true },
  { part: "lines", as: "line", d: "M9.75 6.5h2M9.75 9.5h2", cut: true },
]

/* The card tilts and its lines are written. */
const motion: IconMotion = {
  card: stretch(0.94),
  head: hop(0.6, "5.5px 8px"),
  body: settle(0.3, { delay: 80 }),
  lines: stretch(0.4, "9.75px 8px", { delay: 60 }),
}

function IdCardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IdCardIcon }
