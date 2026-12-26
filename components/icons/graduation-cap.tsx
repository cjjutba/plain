import { Icon, hop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M4 6.5v4c0 1.7 1.6 3 4 3s4-1.3 4-3v-4Z", low: true },
  { part: "cap", as: "body", d: "M8 2.5C8.4 2.5 8.8 2.6 9.15 2.75L14 5C14.7 5.35 14.7 6.15 14 6.5L9.15 8.75C8.8 8.9 8.4 9 8 9C7.6 9 7.2 8.9 6.85 8.75L2 6.5C1.3 6.15 1.3 5.35 2 5L6.85 2.75C7.2 2.6 7.6 2.5 8 2.5Z", over: true },
  { part: "tassel", as: "line", d: "M14.5 6v4.5", stone: true },
]

/* The cap is thrown up and lands, and the tassel swings on after it. */
const thrown = hop(1.3, "8px 13px")
const motion: IconMotion = {
  cap: thrown,
  head: thrown,
  tassel: [...thrown, swing(16, "14.5px 6px", { delay: 60 })],
}

function GraduationCapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GraduationCapIcon }
