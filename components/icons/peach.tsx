import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fruit", as: "body", d: "M8 4.75C11.3 3.4 14 5.4 14 8.7C14 11.9 11 14.5 8 14.5C5 14.5 2 11.9 2 8.7C2 5.4 4.7 3.4 8 4.75Z", low: true, joined: true },
  { part: "fold", as: "line", d: "M8 5c-1.75 2-1.75 4.4-.5 6.25", cut: true, stone: true },
  { part: "leaf", as: "body", d: "M8.25 3.5c.4-1.6 1.7-2.3 3.75-2-.4 1.6-1.7 2.3-3.75 2Z", joined: true },
]

/* The leaf moves. */
const motion: IconMotion = {
  fruit: settle(0.6),
  fold: settle(0.6),
  leaf: swing(-14, "8px 3.75px"),
}

function PeachIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PeachIcon }
