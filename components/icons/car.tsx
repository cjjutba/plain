import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cabin", as: "body", d: "M3 6.75l1-3C4.35 2.8 4.95 2.25 6 2.25h4c1.05 0 1.65.55 2 1.5l1 3Z" },
  { part: "car", as: "body", d: "M3.5 6.75h9c1.24 0 2 .76 2 2v1.25c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-1.25c0-1.24 .76-2 2-2Z", low: true },
  { part: "lights", as: "line", d: "M4.25 9.4h1M10.75 9.4h1", cut: true, stone: true },
  { part: "wheels", as: "line", d: "M3.75 12.25v1.5M12.25 12.25v1.5" },
]

/* It pulls off with a little bounce. */
const motion: IconMotion = {
  cabin: settle(-0.7),
  car: settle(-0.4),
  lights: blink("8px 9.4px"),
  wheels: settle(0.2),
}

function CarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CarIcon }
