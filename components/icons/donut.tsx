import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dough", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "hole", as: "body", d: "M9.9 8a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z", cut: true },
  { part: "sprinkles", as: "line", d: "M4.4 6.1l.8.5M8.2 3.4l-.4.8M11.9 6.2l-.8.4M11.4 10.7l-.7-.6M7.5 12.5l.3-.9M4.3 10.1l.9-.2", cut: true, stone: true },
]

/* It rolls round once. */
const motion: IconMotion = {
  dough: turn(360, "8px 8px", { duration: 900 }),
  hole: turn(360, "8px 8px", { duration: 900 }),
  sprinkles: turn(360, "8px 8px", { duration: 900 }),
}

function DonutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DonutIcon }
