import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.5v-.6c0-1.35.75-2.15 2.1-2.15h.8c1.35 0 2.1.8 2.1 2.15v.6" },
  { part: "case", as: "body", d: "M4.5 4.6h7c1.65 0 2.75 1.1 2.75 2.75v2.4c0 2.68-1.57 4.25-4.25 4.25h-4c-2.68 0-4.25-1.57-4.25-4.25v-2.4c0-1.65 1.1-2.75 2.75-2.75Z" },
  { part: "seam", as: "line", d: "M2.2 8.4c.95.5 1.95.85 3 1.1M10.8 9.5c1.05-.25 2.05-.6 3-1.1", cut: true },
  { part: "clasp", as: "dot", d: "M6.51 9.8a1.5 1.5 0 1 0 2.99 0a1.5 1.5 0 1 0 -2.99 0Z", cut: true, stone: true },
]

/* It is picked up by the handle, the case a beat behind, and dropped back down. */
const motion: IconMotion = {
  handle: hop(1.4, "8px 14px"),
  case: hop(1.1, "8px 14px"),
  seam: hop(1.1, "8px 14px"),
  clasp: hop(1.1, "8px 14px"),
}

function BriefcaseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BriefcaseIcon }
