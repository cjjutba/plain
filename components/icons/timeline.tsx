import { Icon, pop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "before", as: "line", d: "M4.5 8h2" },
  { part: "after", as: "line", d: "M9.5 8h2" },
  { part: "dots", as: "body", d: "M4.5 8a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M9.5 8a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", joined: true, stone: true },
  { part: "dots", as: "body", d: "M14.5 8a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true, joined: true },
  { part: "text", as: "line", d: "M1.75 4.25h2.5M11.75 4.25h2.5M6.75 11.75h2.5" },
]

/* It moves along. */
const motion: IconMotion = {
  before: stretch(0.85, "4.5px 8px"),
  after: stretch(0.85, "11.5px 8px"),
  mark: pop(1.2),
  text: settle(0.4, { delay: 100 }),
}

function TimelineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TimelineIcon }
