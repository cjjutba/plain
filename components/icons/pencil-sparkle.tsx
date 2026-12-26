import { Icon, nudge, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pencil", as: "body", d: "M2.2 11.1L9.6 3.7c.65-.65 1.35-.65 2 0l.7.7c.65.65.65 1.35 0 2l-7.4 7.4c-.35.35-.75.5-1.2.55l-1.3.1c-.6.05-.9-.25-.85-.85l.1-1.3c.05-.45.2-.85.55-1.2Z", low: true, joined: true },
  { part: "tip", as: "line", d: "M8.25 5.25l2.5 2.5", cut: true },
  { part: "mark", as: "body", d: "M12.9 9.9C13.24 11.36 13.54 11.66 15 12C13.54 12.34 13.24 12.64 12.9 14.1C12.56 12.64 12.26 12.34 10.8 12C12.26 11.66 12.56 11.36 12.9 9.9Z", stone: true },
]

/* It writes by itself. */
const motion: IconMotion = {
  pencil: nudge(-0.7, 0.7),
  tip: nudge(-0.7, 0.7),
  mark: turn(90, "12.9px 12px"),
}

function PencilSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PencilSparkleIcon }
