import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M1.5 4.5H8M12 4.5h2.5", low: true },
  { part: "one", as: "body", d: "M12 4.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
  { part: "bottom", as: "line", d: "M1.5 11.5H4M8 11.5h6.5", low: true },
  { part: "two", as: "body", d: "M8 11.5a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
]

/* The two knobs slide past each other and spring back. */
const motion: IconMotion = {
  one: nudge(-2, 0),
  two: nudge(2, 0, { delay: 50 }),
  top: settle(0.25, { delay: 210 }),
  bottom: settle(0.25, { delay: 260 }),
}

function SlidersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SlidersIcon }
