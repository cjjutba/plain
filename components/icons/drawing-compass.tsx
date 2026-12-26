import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "knob", as: "line", d: "M8 1.25v1" },
  { part: "legs", as: "line", d: "M7.2 5.4L4 14.5M8.8 5.4L12 14.5" },
  { part: "hinge", as: "body", d: "M9.65 3.9a1.65 1.65 0 1 1 -3.3 0a1.65 1.65 0 1 1 3.3 0Z", joined: true, stone: true },
  { part: "arc", as: "line", d: "M3.5 10.25c2.9 1.5 6.1 1.5 9 0", joined: true },
]

/* It draws an arc. */
const motion: IconMotion = {
  knob: swing(10, "4px 14.5px"),
  legs: swing(10, "4px 14.5px"),
  hinge: swing(10, "4px 14.5px"),
  arc: swing(10, "4px 14.5px"),
}

function DrawingCompassIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DrawingCompassIcon }
