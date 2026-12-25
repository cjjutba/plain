import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3 1.5h2.5c.93 0 1.5 .57 1.5 1.5v4.5c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-4.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "two", as: "body", d: "M10.5 1.5h2.5c.93 0 1.5 .57 1.5 1.5v1c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-1c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "three", as: "body", d: "M10.5 7.5h2.5c.93 0 1.5 .57 1.5 1.5v4c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-4c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "four", as: "body", d: "M3 11h2.5c.93 0 1.5 .57 1.5 1.5v.5c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
]

/* The tiles fall into place. */
const motion: IconMotion = {
  one: nudge(0, -0.6),
  two: nudge(0, -0.8),
  three: nudge(0, 0.6),
  four: nudge(0, 0.8),
}

function MasonryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MasonryIcon }
