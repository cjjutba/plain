import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.6v-.7c0-1.35.75-2.15 2.1-2.15h.8c1.35 0 2.1.8 2.1 2.15v.7" },
  { part: "case", as: "body", d: "M4.5 4.6h7c1.65 0 2.75 1.1 2.75 2.75v2.4c0 2.68-1.57 4.25-4.25 4.25h-4c-2.68 0-4.25-1.57-4.25-4.25v-2.4c0-1.65 1.1-2.75 2.75-2.75Z" },
  { part: "seam", as: "line", d: "M1.8 8.3c3.9 1.7 8.5 1.7 12.4 0", cut: true, stone: true },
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
