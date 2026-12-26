import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wire", as: "line", d: "M5.5 1.5h5M8 1.5v2" },
  { part: "tram", as: "body", d: "M5.25 3.5h5.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-5.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "window", as: "line", d: "M3.25 8.25h9.5", cut: true },
  { part: "left", as: "line", d: "M5.5 10.4h.1", cut: true, stone: true },
  { part: "right", as: "line", d: "M10.4 10.4h.1", cut: true, stone: true },
  { part: "rails", as: "line", d: "M5 12.75l-1.25 1.75M11 12.75l1.25 1.75" },
]

/* It glides along. */
const gliding = settle(-0.5)
const motion: IconMotion = {
  rails: gliding,
  wire: gliding,
  tram: gliding,
  window: gliding,
  left: [gliding, pop(0.1, "5.55px 10.4px")],
  right: [gliding, pop(0.1, "10.45px 10.4px")],
}

function TramIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TramIcon }
