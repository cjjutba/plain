import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M10.81 .52l4.66 4.66c.47 .47 .47 1.04 0 1.51l-.55 .55c-.47 .47-1.04 .47-1.51 0l-4.66-4.66c-.47-.47-.47-1.04 0-1.51l.55-.55c.47-.47 1.04-.47 1.51 0Z", joined: true, stone: true },
  { part: "shaft", as: "body", d: "M9.71 3.54l2.74 2.74l-6 6L3.03 12.97l.69-3.43Z", low: true },
  { part: "threads", as: "line", d: "M6.56 5.33l5.14 3.09M4.5 7.38l5.14 3.09", over: true },
]

/* It is driven in. */
const motion: IconMotion = {
  head: nudge(-1, 1),
  shaft: nudge(-1, 1),
  threads: nudge(-1, 1),
}

function ScrewIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScrewIcon }
