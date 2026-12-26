import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "one", as: "line", d: "M8 8c-.1-2.4 1-4.6 3.1-5.8M8 8C5.6 6.8 4.4 4.9 4.6 2.6", cut: true, joined: true, stone: true },
  { part: "seams", as: "line", d: "M8 8c2.13 1.11 3.48 3.17 3.47 5.58M8 8C10.24 6.52 12.48 6.43 14.38 7.76", cut: true },
  { part: "seams", as: "line", d: "M8 8c-2.03 1.29-4.48 1.43-6.57 .22M8 8C8.16 10.68 7.12 12.67 5.02 13.64", cut: true },
]

/* It is spun into the air. */
const motion: IconMotion = {
  ball: turn(360, "8px 8px", { duration: 900 }),
  seams: turn(360, "8px 8px", { duration: 900 }),
  one: turn(360, "8px 8px", { duration: 900 }),
}

function VolleyballIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VolleyballIcon }
