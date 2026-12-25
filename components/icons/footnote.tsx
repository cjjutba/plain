import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M1.75 4h7.5M1.75 8h12.5M1.75 12h9" },
  { part: "mark", as: "line", d: "M12 2.4l1.25-.9v3.75", stone: true },
]

/* The note is added. */
const motion: IconMotion = {
  lines: settle(0.1),
  mark: nudge(0, -0.7),
}

function FootnoteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FootnoteIcon }
