import { Icon, pop, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "blades", as: "line", d: "M10.60 8.00L13.12 12.00M9.30 10.25L7.10 14.44M6.70 10.25L1.97 10.43M5.40 8.00L2.88 4.00M6.70 5.75L8.90 1.56M9.30 5.75L14.03 5.57", cut: true, stone: true },
]

/* The blades close a little and open. */
const motion: IconMotion = {
  ring: pop(0.96),
  blades: twist(40),
}

function ApertureIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ApertureIcon }
