import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M3.25 1.75h9.5c.93 0 1.5 .57 1.5 1.5v9.5c0 .93-.57 1.5-1.5 1.5h-9.5c-.93 0-1.5-.57-1.5-1.5v-9.5c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M8 1.75v12.5M1.75 8h12.5", stone: true },
]

/* Every line is drawn. */
const motion: IconMotion = {
  frame: settle(0.3),
  mark: settle(0.3),
}

function BorderAllIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BorderAllIcon }
