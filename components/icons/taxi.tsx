import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M6.75 1.25h2.5", stone: true },
  { part: "cabin", as: "body", d: "M3 7.65l1-3C4.35 3.7 4.95 3.15 6 3.15l4 0c1.05 0 1.65 .55 2 1.5l1 3Z" },
  { part: "car", as: "body", d: "M3.5 7.65l9 0c1.24 0 2 .76 2 2l0 1.25c0 1.24-.76 2-2 2l-9 0c-1.24 0-2-.76-2-2l0-1.25c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "lights", as: "line", d: "M4.25 10.3l1 0M10.75 10.3l1 0M7.25 10.3l1.5 0", cut: true },
  { part: "wheels", as: "line", d: "M3.75 13.15l0 1.5M12.25 13.15l0 1.5" },
]

/* The sign lights up on the roof. */
const rocking = settle(-0.4)
const motion: IconMotion = {
  wheels: rocking,
  sign: [rocking, nudge(0, -0.4, { delay: 60 })],
  cabin: rocking,
  car: rocking,
  lights: rocking,
}

function TaxiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TaxiIcon }
