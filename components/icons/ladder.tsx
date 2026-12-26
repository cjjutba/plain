import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rails", as: "line", d: "M4.25 1.5v13M11.75 1.5v13", joined: true },
  { part: "rungs", as: "line", d: "M4.5 4h7M4.5 7h7M4.5 10h7M4.5 13h7", stone: true },
]

/* It leans against the wall. */
const motion: IconMotion = {
  rails: swing(5, "8px 14.5px"),
  rungs: swing(5, "8px 14.5px"),
}

function LadderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LadderIcon }
