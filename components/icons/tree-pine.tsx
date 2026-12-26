import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "body", d: "M7.54 1.65C7.82 1.25 8.18 1.25 8.46 1.65L11.29 5.6C11.57 6 11.45 6.25 10.95 6.25L5.05 6.25C4.55 6.25 4.43 6 4.71 5.6Z", low: true },
  { part: "low", as: "body", d: "M5.75 6.25L2.4 11c-.55.75-.2 1.35.7 1.35h9.8c.9 0 1.25-.6.7-1.35l-3.35-4.75Z", low: true, joined: true },
  { part: "trunk", as: "line", d: "M8 9.5v5", lined: true, stone: true },
  { part: "trunk", as: "line", d: "M8 12.35v2.15", filled: true, stone: true },
  { part: "trunk", as: "line", d: "M8 9v1.9", cut: true, filled: true, stone: true },
]

/* The snow is shaken off. */
const motion: IconMotion = {
  top: swing(6, "8px 14.5px"),
  low: swing(4, "8px 14.5px"),
  trunk: settle(0.2),
}

function TreePineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TreePineIcon }
