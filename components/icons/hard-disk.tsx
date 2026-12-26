import { Icon, pop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "disk", as: "line", d: "M11.25 6.75a3.25 3.25 0 1 1 -6.5 0a3.25 3.25 0 1 1 6.5 0Z", cut: true },
  { part: "hub", as: "dot", d: "M8.8 6.75a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true },
  { part: "arm", as: "line", d: "M11 12.25L8.9 9.4", cut: true, joined: true, stone: true },
]

/* The disk spins. */
const motion: IconMotion = {
  case: settle(0.2),
  disk: pop(1.06, "8px 6.75px"),
  hub: pop(1.3, "8px 6.75px"),
  arm: swing(12, "11px 12.25px"),
}

function HardDiskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HardDiskIcon }
