import { Icon, hop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M4 7.5v2.6c0 1.7 1.45 2.75 4 2.75s4-1.05 4-2.75V7.5" },
  { part: "cap", as: "body", d: "M6.5 2.9c1-.45 2-.45 3 0l4.3 1.95c1 .45 1 1.7 0 2.15L9.5 8.95c-1 .45-2 .45-3 0L2.2 7c-1-.45-1-1.7 0-2.15Z", over: true },
  { part: "tassel", as: "line", d: "M14.3 6.2v3.3" },
  { part: "bead", as: "dot", d: "M13.2 11.1a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z", stone: true },
]

/* The cap is thrown up and lands, and the tassel swings on after it. */
const motion: IconMotion = {
  cap: hop(1.4, "8px 9px"),
  head: hop(1.1, "8px 13px"),
  tassel: hop(1.4, "8px 9px"),
  bead: swing(16, "14.3px 6px", { delay: 60 }),
}

function GraduationCapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GraduationCapIcon }
