import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cabin", as: "body", d: "M3 6.75l1-3C4.35 2.8 4.95 2.25 6 2.25h4c1.05 0 1.65.55 2 1.5l1 3Z" },
  { part: "car", as: "body", d: "M3.5 6.75h9c1.24 0 2 .76 2 2v1.25c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-1.25c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "left", as: "line", d: "M4.25 9.4h1", cut: true, stone: true },
  { part: "right", as: "line", d: "M10.75 9.4h1", cut: true, stone: true },
  { part: "wheels", as: "line", d: "M3.75 12.25v1.5M12.25 12.25v1.5" },
]

/* It pulls off with a little bounce. */
const rocking = settle(-0.4)
const motion: IconMotion = {
  wheels: rocking,
  cabin: rocking,
  car: rocking,
  left: [rocking, stretch(0.3, "4.75px 9.4px")],
  right: [rocking, stretch(0.3, "11.25px 9.4px")],
}

function CarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CarIcon }
