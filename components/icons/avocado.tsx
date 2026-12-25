import { Icon, swing, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fruit", as: "body", d: "M8 1.5C10 1.5 10.7 3.1 11.3 5C11.9 6.8 13 8 13 10C13 12.75 10.9 14.5 8 14.5C5.1 14.5 3 12.75 3 10C3 8 4.1 6.8 4.7 5C5.3 3.1 6 1.5 8 1.5Z", low: true },
  { part: "stone", as: "body", d: "M10.1 10a2.1 2.1 0 1 1 -4.2 0a2.1 2.1 0 1 1 4.2 0Z", cut: true, stone: true },
]

/* The stone rolls round in its half. */
const motion: IconMotion = {
  fruit: swing(6, "8px 14px"),
  stone: turn(360, "8px 9.4px", { duration: 900 }),
}

function AvocadoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AvocadoIcon }
