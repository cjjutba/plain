import { Icon, draw, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M5.94 1.75c.86-.4 1.67-.4 2.52 0l2.7 1.26c.99 .45 1.44 1.17 1.44 2.25l0 3.06c0 1.44-.63 2.43-1.89 3.15l-1.98 1.08c-1.08 .59-1.98 .59-3.06 0l-1.98-1.08C2.43 10.76 1.8 9.76 1.8 8.32l0-3.06c0-1.08 .45-1.8 1.44-2.25Z" },
  { part: "box", as: "line", d: "M2.16 4.59l3.69 1.8c.9 .45 1.8 .45 2.7 0l3.69-1.8", cut: true },
  { part: "tick", as: "line", d: "M8.4 11.7c1 .5 1.65 1.25 2 2.35.95-2.3 2.35-4 4.2-5.3", over: true, stone: true },
]

/* The lid drops back, and the tick is drawn on the parcel again. */
const motion: IconMotion = {
  box: hop(1.1, "8px 14px"),
  tick: draw(8, { delay: 120 }),
}

function PackageCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PackageCheckIcon }
