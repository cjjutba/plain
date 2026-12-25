import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M8 4.4C6.85 3.3 5.4 2.75 3.75 2.75c-1.25 0-2 .75-2 2v5c0 1.15.65 1.85 1.8 1.95 1.75.15 3.2.65 4.45 1.8Z" },
  { part: "right", as: "body", d: "M8 4.4c1.15-1.1 2.6-1.65 4.25-1.65 1.25 0 2 .75 2 2v5c0 1.15-.65 1.85-1.8 1.95-1.75.15-3.2.65-4.45 1.8Z" },
  { part: "spine", as: "line", d: "M8 4.4v9.1", cut: true },
  { part: "text", as: "line", d: "M10.4 6.6c.45-.2.95-.35 1.5-.4", cut: true, stone: true },
]

/* The right page lifts, turns to the spine and falls open again. */
const motion: IconMotion = {
  right: stretch(0.55, "8px 8px"),
  text: stretch(0.55, "8px 8px"),
  left: settle(0.3, { delay: 200 }),
}

function BookOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookOpenIcon }
