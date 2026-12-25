import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.75 2h2c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-2c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", stone: true },
  { part: "text", as: "line", d: "M9 3h5.5M9 5.75h3.5" },
  { part: "two", as: "body", d: "M2.75 9.5h2c.78 0 1.25 .48 1.25 1.25v2c0 .78-.47 1.25-1.25 1.25h-2c-.77 0-1.25-.47-1.25-1.25v-2c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "text", as: "line", d: "M9 10.5h5.5M9 13.25h3.5" },
]

/* The rows slide in. */
const motion: IconMotion = {
  one: settle(0.3),
  two: settle(0.3),
  text: nudge(0.8, 0),
}

function LayoutListIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LayoutListIcon }
