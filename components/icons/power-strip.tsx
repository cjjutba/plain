import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strip", as: "body", d: "M4 4.25h8c1.55 0 2.5 .95 2.5 2.5v2.5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-2.5c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "one", as: "line", d: "M3.75 7v2M5 7v2", cut: true },
  { part: "two", as: "line", d: "M7.4 7v2M8.6 7v2", cut: true },
  { part: "three", as: "line", d: "M11 7v2M12.25 7v2", cut: true, stone: true },
]

/* Every outlet is live. */
const motion: IconMotion = {
  strip: settle(0.2),
  one: nudge(0, -0.6),
  two: nudge(0, -0.6, { delay: 80 }),
  three: nudge(0, -0.6, { delay: 160 }),
}

function PowerStripIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PowerStripIcon }
