import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.5v-.75C5.5 2.25 6.25 1.5 7.75 1.5h.5c1.5 0 2.25.75 2.25 2.25v.75", low: true },
  { part: "case", as: "body", d: "M4 4.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M1.5 8c2 1 4.2 1.5 6.5 1.5s4.5-.5 6.5-1.5", lined: true, stone: true },
  { part: "seam", as: "body", d: "M4 4.5h8c1.65 0 2.5.85 2.5 2.5v1c-2 1-4.2 1.5-6.5 1.5S3.5 9 1.5 8V7c0-1.65.85-2.5 2.5-2.5Z", over: true, filled: true },
]

/* It is picked up by the handle, the case a beat behind, and dropped back down. */
const motion: IconMotion = {
  handle: hop(1.4, "8px 14px"),
  case: hop(1.1, "8px 14px"),
  seam: hop(1.1, "8px 14px"),
}

function BriefcaseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BriefcaseIcon }
