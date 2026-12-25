import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "line", d: "M4.25 7.75V6.25c0-.65.35-1 1-1h1.5M11.75 8.25v1.5c0 .65-.35 1-1 1h-1.5", cut: true, stone: true },
]

/* The corners stretch. */
const motion: IconMotion = {
  frame: settle(0.2),
  mark: pop(1.12),
}

function AspectRatioIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AspectRatioIcon }
