import { Icon, drift, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "canopy", as: "body", d: "M1.5 7.25C1.5 3.8 4.3 1.5 8 1.5s6.5 2.3 6.5 5.75Z", low: true, joined: true },
  { part: "ribs", as: "line", d: "M5.25 7C5.25 4.75 6.1 2.9 8 1.75c1.9 1.15 2.75 3 2.75 5.25", cut: true },
  { part: "lines", as: "line", d: "M2 7.5l4.35 4.25M14 7.5l-4.35 4.25" },
  { part: "load", as: "body", d: "M6.9 11.5h2.2c.56 0 .9 .34 .9 .9v1.2c0 .56-.34 .9-.9 .9h-2.2c-.56 0-.9-.34-.9-.9v-1.2c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
]

/* It floats down. */
const floating = drift(0.7)
const motion: IconMotion = {
  canopy: floating,
  ribs: floating,
  lines: floating,
  load: [floating, trail(floating, 5, "8px 11.5px")],
}

function ParachuteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ParachuteIcon }
