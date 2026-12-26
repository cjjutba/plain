import { Icon, look, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.5v-.75C5.5 2.25 6.25 1.5 7.75 1.5h.5c1.5 0 2.25.75 2.25 2.25v.75" },
  { part: "case", as: "body", d: "M4 4.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M9.23 8.38a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0ZM8.79 9.69l1.31 1.31", cut: true, stone: true },
]

/* It looks for a job. */
const resting = settle(0.5)
const motion: IconMotion = {
  handle: [resting, stretchY(1.25, "8px 4.5px")],
  case: resting,
  mark: [...look(0.7), resting],
}

function BriefcaseSearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BriefcaseSearchIcon }
