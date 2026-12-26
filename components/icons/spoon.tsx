import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bowl", as: "body", d: "M8 1.25C9.7 1.25 10.75 3 10.75 5C10.75 7.1 9.75 8.25 8 8.25C6.25 8.25 5.25 7.1 5.25 5C5.25 3 6.3 1.25 8 1.25Z", joined: true, stone: true },
  { part: "handle", as: "line", d: "M8 8.25V14.75" },
]

/* It stirs. */
const motion: IconMotion = {
  bowl: swing(8, "8px 14px"),
  handle: swing(8, "8px 14px"),
}

function SpoonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpoonIcon }
