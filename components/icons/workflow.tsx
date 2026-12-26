import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3 1.5h2.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "line", as: "line", d: "M4.25 7.25v2.5c0 1.35.65 2 2 2H8.75" },
  { part: "two", as: "body", d: "M10.5 9h2.5c.93 0 1.5 .57 1.5 1.5v2.5c0 .93-.57 1.5-1.5 1.5h-2.5c-.93 0-1.5-.57-1.5-1.5v-2.5c0-.93 .57-1.5 1.5-1.5Z", stone: true },
]

/* One step hands over to the next. */
const motion: IconMotion = {
  one: settle(0.5),
  line: draw({ delay: 60 }),
  two: settle(0.6, { delay: 230 }),
}

function WorkflowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WorkflowIcon }
