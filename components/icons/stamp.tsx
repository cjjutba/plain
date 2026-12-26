import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "body", d: "M8 1.5c1.6 0 2.5 1 2.5 2.4 0 1.7-1 2.35-1 4.35h-3c0-2-1-2.65-1-4.35 0-1.4.9-2.4 2.5-2.4Z", joined: true, stone: true },
  { part: "base", as: "body", d: "M3.5 8.25h9c.78 0 1.25 .48 1.25 1.25v1c0 .78-.47 1.25-1.25 1.25h-9c-.77 0-1.25-.47-1.25-1.25v-1c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "line", as: "line", d: "M3.25 14.25h9.5" },
]

/* It comes down on the page. */
const motion: IconMotion = {
  handle: nudge(0, 0.9),
  base: nudge(0, 0.9),
  line: stretch(1.12, "8px 14.25px"),
}

function StampIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StampIcon }
