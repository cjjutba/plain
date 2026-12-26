import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M8 4.25C6.9 3.1 5.4 2.5 3.5 2.5h-.75c-.8 0-1.25.45-1.25 1.25v7c0 .8.45 1.25 1.25 1.25h.9c1.85 0 3.3.6 4.35 1.75Z" },
  { part: "right", as: "body", d: "M8 4.25c1.1-1.15 2.6-1.75 4.5-1.75h.75c.8 0 1.25.45 1.25 1.25v7c0 .8-.45 1.25-1.25 1.25h-.9c-1.85 0-3.3.6-4.35 1.75Z", low: true, joined: true },
  { part: "spine", as: "line", d: "M8 4.25v9.5", cut: true, through: true, filled: true },
  { part: "text", as: "line", d: "M10.5 6.4c.6-.25 1.25-.4 2-.4M10.5 9.15c.6-.25 1.25-.4 2-.4", cut: true, stone: true },
]

/* The right page lifts, turns to the spine and falls open again. */
const motion: IconMotion = {
  right: stretch(0.55, "8px 8px"),
  text: stretch(0.55, "8px 8px"),
  left: settle(0.3, { delay: 260 }),
  spine: settle(0.3, { delay: 260 }),
}

function BookOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BookOpenIcon }
