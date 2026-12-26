import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hall", as: "body", d: "M6.59 2.36C7.46 1.89 8.54 1.89 9.41 2.36L13.27 4.44C14.03 4.85 14.5 5.63 14.5 6.5L14.5 13.1C14.5 13.66 14.16 14 13.6 14L2.4 14C1.84 14 1.5 13.66 1.5 13.1L1.5 6.5C1.5 5.63 1.97 4.85 2.73 4.44Z", low: true, joined: true },
  { part: "frame", as: "line", d: "M4.5 13.75V8c0-.35.15-.5.5-.5h6c.35 0 .5.15.5.5v5.75", cut: true },
  { part: "slats", as: "line", d: "M6.75 10h2.5M6.75 12.25h2.5", cut: true, stone: true },
]

/* The shutter rolls up. */
const motion: IconMotion = {
  hall: settle(0.3),
  frame: settle(0.3),
  slats: nudge(0, -1.1),
}

function WarehouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WarehouseIcon }
