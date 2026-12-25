import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "needle", as: "body", d: "M10.61 5.03C11.01 4.86 11.14 4.99 10.97 5.39L9.45 8.79C9.33 9.08 9.08 9.33 8.79 9.45L5.39 10.97C4.99 11.14 4.86 11.01 5.03 10.61L6.55 7.21C6.67 6.92 6.92 6.67 7.21 6.55Z", cut: true, stone: true },
]

/* The needle swings and finds north. */
const motion: IconMotion = {
  case: settle(0.3),
  needle: swing(40),
}

function CompassIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CompassIcon }
