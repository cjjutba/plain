import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shield", as: "body", d: "M8 1.5C8.3 1.5 8.6 1.55 8.9 1.65L12.1 2.85C13 3.2 13.5 3.85 13.5 4.8L13.5 7.5C13.5 10.8 11.8 13 8.9 14.3C8.6 14.45 8.3 14.5 8 14.5C7.7 14.5 7.4 14.45 7.1 14.3C4.2 13 2.5 10.8 2.5 7.5L2.5 4.8C2.5 3.85 3 3.2 3.9 2.85L7.1 1.65C7.4 1.55 7.7 1.5 8 1.5Z", low: true },
  { part: "mark", as: "body", d: "M7.78 5.04C7.92 4.74 8.08 4.74 8.22 5.04L8.82 6.38C8.88 6.53 9.03 6.64 9.19 6.65L10.65 6.81C10.98 6.84 11.03 7 10.79 7.22L9.7 8.21C9.57 8.32 9.52 8.49 9.55 8.65L9.86 10.09C9.93 10.41 9.79 10.51 9.5 10.34L8.23 9.61C8.09 9.53 7.91 9.53 7.77 9.61L6.5 10.34C6.21 10.51 6.07 10.41 6.14 10.09L6.45 8.65C6.48 8.49 6.43 8.32 6.3 8.21L5.21 7.22C4.97 7 5.02 6.84 5.35 6.81L6.81 6.65C6.97 6.64 7.12 6.53 7.18 6.38Z", cut: true, stone: true },
]

/* The star twinkles. */
const motion: IconMotion = {
  shield: settle(0.4),
  mark: turn(72, "8px 7.75px"),
}

function ShieldStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShieldStarIcon }
