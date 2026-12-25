import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tube", as: "line", d: "M5 1.5v1.25C5 4 5.5 4.5 6.5 4.5h4.75a1.75 1.75 0 0 1 0 3.5h-6.5a1.75 1.75 0 0 0 0 3.5h4.5c1 0 1.5.55 1.5 1.5v1.5", stone: true },
  { part: "wall", as: "line", d: "M2 3.25c-.35 1.4-.5 3-.5 4.75s.15 3.35.5 4.75M14 3.25c.35 1.4.5 3 .5 4.75s-.15 3.35-.5 4.75", low: true },
]

/* It works its way through. */
const motion: IconMotion = {
  tube: draw(),
  wall: settle(0.1),
}

function IntestineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IntestineIcon }
