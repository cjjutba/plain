import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3 1.5h4.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-4.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "two", as: "body", d: "M12.5 1.5h.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "three", as: "body", d: "M3 9h.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "four", as: "body", d: "M8.5 9h4.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-4.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", stone: true },
]

/* The tiles fall into place. */
const motion: IconMotion = {
  one: nudge(-0.5, -0.5),
  two: nudge(0.5, -0.5),
  three: nudge(-0.5, 0.5),
  four: nudge(0.5, 0.5),
}

function BentoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BentoIcon }
