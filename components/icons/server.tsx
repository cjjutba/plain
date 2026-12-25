import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M4.15 1.9h7.7c1.44 0 2.4 .96 2.4 2.4v.6c0 1.51-.89 2.4-2.4 2.4h-7.7c-1.51 0-2.4-.89-2.4-2.4v-.6c0-1.44 .96-2.4 2.4-2.4Z" },
  { part: "top", as: "dot", d: "M3.9 4.6a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", cut: true, stone: true },
  { part: "top", as: "line", d: "M9 4.6h2.25", cut: true },
  { part: "bottom", as: "body", d: "M4.15 8.7h7.7c1.44 0 2.4 .96 2.4 2.4v.4c0 1.64-.96 2.6-2.6 2.6h-7.3c-1.64 0-2.6-.96-2.6-2.6v-.4c0-1.44 .96-2.4 2.4-2.4Z" },
  { part: "bottom", as: "dot", d: "M3.9 11.4a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", cut: true, stone: true },
  { part: "bottom", as: "line", d: "M9 11.4h2.25", cut: true },
]

/* The two machines give a start and their lights blink. */
const motion: IconMotion = {
  top: nudge(-0.7, 0),
  bottom: nudge(0.7, 0, { delay: 60 }),
}

function ServerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ServerIcon }
