import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M4.05 1.75h7.9c1.38 0 2.3 .92 2.3 2.3v.4c0 1.45-.85 2.3-2.3 2.3h-7.9c-1.45 0-2.3-.85-2.3-2.3v-.4c0-1.38 .92-2.3 2.3-2.3Z" },
  { part: "top", as: "dot", d: "M3.9 4.25a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", cut: true, stone: true },
  { part: "top", as: "line", d: "M9 4.25h2.25", cut: true },
  { part: "bottom", as: "body", d: "M4.05 9.25h7.9c1.38 0 2.3 .92 2.3 2.3v.3c0 1.51-.89 2.4-2.4 2.4h-7.7c-1.51 0-2.4-.89-2.4-2.4v-.3c0-1.38 .92-2.3 2.3-2.3Z" },
  { part: "bottom", as: "dot", d: "M3.9 11.75a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", cut: true, stone: true },
  { part: "bottom", as: "line", d: "M9 11.75h2.25", cut: true },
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
