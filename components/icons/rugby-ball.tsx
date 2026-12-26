import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M13.48 2.52C14.08 6.16 13.13 8.88 11.01 11.01C8.88 13.13 6.16 14.08 2.52 13.48C1.92 9.84 2.87 7.12 4.99 4.99C7.12 2.87 9.84 1.92 13.48 2.52Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M7.65 3.26c1.06 2.33 2.76 4.03 5.09 5.09M3.26 7.65c2.33 1.06 4.03 2.76 5.09 5.09", cut: true },
  { part: "lace", as: "line", d: "M8.71 7.29l-1.41 1.41", cut: true, stone: true },
]

/* It spins through the air. */
const motion: IconMotion = {
  ball: swing(12),
  lines: swing(12),
  lace: swing(12),
}

function RugbyBallIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RugbyBallIcon }
