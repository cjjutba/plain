import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cone", as: "body", d: "M4.9 6.35l4.75 4.75c.45.45.35.95-.25 1.2L2.9 14.4c-.95.35-1.65-.35-1.3-1.3L3.7 6.6c.25-.6.75-.7 1.2-.25Z" },
  { part: "streams", as: "line", d: "M8.25 7.25C9.6 6.1 9.9 4.5 9 2.5M8.75 7.75c1.5-.9 3.3-.6 5.25.75", low: true },
  { part: "bits", as: "line", d: "M11.75 5l1.5-1.5M5.25 2v.75M13.75 12.25v.75", stone: true },
]

/* It goes off, and the paper flies. */
const motion: IconMotion = {
  cone: nudge(-0.7, 0.7),
  streams: pop(1.18, "7px 9px", { delay: 70 }),
  bits: pop(1.25, "7px 9px", { delay: 100 }),
}

function PartyPopperIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PartyPopperIcon }
