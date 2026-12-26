import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bus", as: "body", d: "M5.25 1.5h5.5c1.55 0 2.5 .95 2.5 2.5v6.5c0 1.55-.95 2.5-2.5 2.5h-5.5c-1.55 0-2.5-.95-2.5-2.5v-6.5c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "window", as: "line", d: "M3 8.5h10M6.25 3.75h3.5", cut: true },
  { part: "left", as: "line", d: "M5.25 10.75h.75", cut: true, stone: true },
  { part: "right", as: "line", d: "M10 10.75h.75", cut: true, stone: true },
  { part: "wheels", as: "line", d: "M4.75 13.25v1.25M11.25 13.25v1.25" },
  { part: "mirrors", as: "line", d: "M1.25 5.5v2M14.75 5.5v2" },
]

/* It rocks as it stops. */
const rocking = settle(-0.6)
const motion: IconMotion = {
  wheels: rocking,
  bus: rocking,
  window: rocking,
  left: [rocking, stretch(0.3, "5.65px 10.75px")],
  right: [rocking, stretch(0.3, "10.4px 10.75px")],
  mirrors: rocking,
}

function BusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BusIcon }
