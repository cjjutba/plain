import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M3 1.5h10c.93 0 1.5 .57 1.5 1.5v1c0 .93-.57 1.5-1.5 1.5h-10c-.93 0-1.5-.57-1.5-1.5v-1c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "left", as: "body", d: "M3.25 7.5h3.5c1.09 0 1.75 .67 1.75 1.75v3.5c0 1.09-.66 1.75-1.75 1.75h-3.5c-1.08 0-1.75-.66-1.75-1.75v-3.5c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "right", as: "body", d: "M12 7.5h1c.93 0 1.5 .57 1.5 1.5v4c0 .93-.57 1.5-1.5 1.5h-1c-.93 0-1.5-.57-1.5-1.5v-4c0-.93 .57-1.5 1.5-1.5Z", low: true },
]

/* The parts of the page come apart and spring back into place, one after the other. */
const motion: IconMotion = {
  top: nudge(0, -0.8),
  left: nudge(-0.7, 0.6, { delay: 50 }),
  right: nudge(0.7, 0.6, { delay: 100 }),
}

function LayoutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LayoutIcon }
