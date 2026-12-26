import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M12.25 12.5v.25c0 1.15-.6 1.75-1.75 1.75H4C2.35 14.5 1.5 13.65 1.5 12V7.25C1.5 6.1 2.1 5.5 3.25 5.5h.25V10c0 1.65.85 2.5 2.5 2.5Z", low: true, filled: true },
  { part: "back", as: "line", d: "M12.1 14.1c-.35.25-.8.4-1.35.4H4C2.35 14.5 1.5 13.65 1.5 12V7c0-.6.15-1.05.45-1.4", lined: true },
  { part: "front", as: "body", d: "M6.5 2h1.35c.5 0 .85.15 1.15.5l.5.65c.25.3.5.45.95.45H12.5c1.35 0 2 .65 2 2V9.5c0 1.35-.65 2-2 2h-6c-1.35 0-2-.65-2-2V4c0-1.35.65-2 2-2Z", over: true },
  { part: "stone", as: "line", d: "M9.75 9h2.25", cut: true, stone: true },
]

/* The folder in front steps forward. */
const motion: IconMotion = {
  back: nudge(-0.7, 0.7),
  front: nudge(0.5, -0.5),
  stone: nudge(0.5, -0.5, { delay: 50 }),
}

function FoldersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FoldersIcon }
