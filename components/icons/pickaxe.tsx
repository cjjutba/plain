import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M10.2 5.7L2.67 13.23" },
  { part: "head", as: "body", d: "M4.57 2.12C7.86 1.46 10.2 2.02 12.04 3.86s2.4 4.18 1.74 7.46c-.1 .43-.56 .43-.66 0c-.43-2.2-1.38-4.01-2.96-5.59s-3.39-2.53-5.59-2.96c-.43-.1-.43-.56 0-.66Z", joined: true, stone: true },
]

/* It swings at the rock. */
const motion: IconMotion = {
  handle: swing(-15, "3px 13px"),
  head: swing(-15, "3px 13px"),
}

function PickaxeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PickaxeIcon }
