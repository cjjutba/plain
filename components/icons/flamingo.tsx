import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "neck", as: "line", d: "M4.35 8.75C3.4 6.9 6.6 5.4 6 3.25 5.65 2 4.2 1.6 3.2 2.4c-.55.45-.7 1-.7 1.9" },
  { part: "body", as: "body", d: "M4.25 8.6c0-1.6 1.6-2.35 3.75-2.35 3 0 4.9 1 5.75 2.75-1.2 1.25-3.1 1.9-5.4 1.9C5.8 10.9 4.25 10.1 4.25 8.6Z", stone: true },
  { part: "legs", as: "line", d: "M8 11v3.75M9.75 10.9v1.6H8" },
]

/* It stands on one leg. */
const motion: IconMotion = {
  neck: swing(-5, "5px 9px"),
  body: settle(0.3),
  legs: settle(0.1),
}

function FlamingoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlamingoIcon }
