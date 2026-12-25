import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M6 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "left", as: "line", d: "M4 5.75v4c0 1.65.85 2.5 2.5 2.5h1.75", low: true },
  { part: "left", as: "line", d: "M6.65 10.5L7.95 11.8Q8.56 12.25 7.95 12.7L6.65 14", low: true },
  { part: "two", as: "body", d: "M14 12.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
  { part: "right", as: "line", d: "M12 10.25v-4c0-1.65-.85-2.5-2.5-2.5H7.75", stone: true },
  { part: "right", as: "line", d: "M9.35 5.5L8.05 4.2Q7.44 3.75 8.05 3.3L9.35 2", stone: true },
]

/* The two sides trade places. */
const motion: IconMotion = {
  one: pop(0.85, "4px 3.75px"),
  two: pop(0.85, "12px 12.25px"),
  left: nudge(1, 0),
  right: nudge(-1, 0),
}

function GitCompareIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitCompareIcon }
