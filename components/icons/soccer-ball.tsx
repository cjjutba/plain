import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "seams", as: "line", d: "M8 4.6L8 2M11.23 6.95L13.71 6.15M10 10.75L11.53 12.85M6 10.75L4.47 12.85M4.77 6.95L2.29 6.15", cut: true },
  { part: "patch", as: "body", d: "M7.68 5.74C7.88 5.59 8.12 5.59 8.32 5.74L10.05 6.99C10.25 7.14 10.33 7.37 10.25 7.61L9.59 9.64C9.52 9.88 9.32 10.02 9.07 10.02L6.93 10.02C6.68 10.02 6.48 9.88 6.41 9.64L5.75 7.61C5.67 7.37 5.75 7.14 5.95 6.99Z", cut: true, stone: true },
]

/* It rolls and comes back. */
const motion: IconMotion = {
  ball: turn(72),
  seams: turn(72),
  patch: turn(72),
}

function SoccerBallIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SoccerBallIcon }
