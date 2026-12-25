import { Icon, draw, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.5v-.75C5.5 2.25 6.25 1.5 7.75 1.5h.5c1.5 0 2.25.75 2.25 2.25v.75" },
  { part: "case", as: "body", d: "M4 4.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M5.9 9.51l1.42 1.42 2.78 -3.15", cut: true, stone: true },
]

/* You got the job. */
const motion: IconMotion = {
  handle: hop(0.7, "8px 14px"),
  case: settle(0.5),
  mark: draw(),
}

function BriefcaseCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BriefcaseCheckIcon }
