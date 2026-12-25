import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M3.25 1.75h9.5c.93 0 1.5 .57 1.5 1.5v9.5c0 .93-.57 1.5-1.5 1.5h-9.5c-.93 0-1.5-.57-1.5-1.5v-9.5c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "inner", as: "line", d: "M8 4.75v.1M8 8h.1M8 11.25v.1M4.75 8h.1M11.25 8h.1" },
]

/* The frame is drawn. */
const motion: IconMotion = {
  mark: pop(1.08),
  inner: settle(0.2),
}

function BorderOuterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BorderOuterIcon }
