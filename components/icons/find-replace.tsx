import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3 1.5h2.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "mark", as: "body", d: "M10.5 9h2.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "arrows", as: "line", d: "M9.5 3.5h1.25c1.1 0 1.75.65 1.75 1.75V6.4M10.9 5.15l1.6 1.6 1.6-1.6M6.5 12.5H5.25c-1.1 0-1.75-.65-1.75-1.75V9.6M1.9 10.85l1.6-1.6 1.6 1.6" },
]

/* One word becomes another. */
const motion: IconMotion = {
  one: nudge(0.5, 0.5),
  mark: nudge(-0.5, -0.5),
  arrows: settle(0.3),
}

function FindReplaceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FindReplaceIcon }
