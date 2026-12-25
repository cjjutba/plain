import { Icon, swing, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "moon", as: "body", d: "M7 1.75c-3.2.45-5.5 3-5.5 6.25a6.35 6.35 0 0 0 6.4 6.4c3.2 0 5.8-2.2 6.3-5.3-1.05.85-2.2 1.25-3.5 1.25C7.8 10.35 5.6 8.2 5.6 5.4c0-1.35.45-2.6 1.4-3.65Z", low: true },
  { part: "star", as: "body", d: "M11.75 1.4C12.17 3.21 12.54 3.58 14.35 4C12.54 4.42 12.17 4.79 11.75 6.6C11.33 4.79 10.96 4.42 9.15 4C10.96 3.58 11.33 3.21 11.75 1.4Z", stone: true },
]

/* The star twinkles. */
const motion: IconMotion = {
  moon: swing(-8),
  star: turn(90, "11.75px 4px"),
}

function MoonStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoonStarIcon }
