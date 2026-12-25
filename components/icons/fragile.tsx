import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4.25 1.5h7.5c1.71 0 2.75 1.05 2.75 2.75v7.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-7.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "mark", as: "line", d: "M5.25 4h5.5v1.25a2.75 2.75 0 0 1-5.5 0ZM8 8.25v3.5M6 12h4", cut: true, stone: true },
]

/* The glass wobbles. */
const motion: IconMotion = {
  box: settle(0.2),
  mark: swing(9, "8px 12px"),
}

function FragileIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FragileIcon }
