import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4 2.5h8c1.55 0 2.5 .95 2.5 2.5v6c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-6c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M4.75 5.5v5", cut: true, stone: true },
  { part: "text", as: "line", d: "M7.5 6.25h4M7.5 9.75h2.5", cut: true },
]

/* It stands out. */
const motion: IconMotion = {
  box: settle(0.2),
  mark: stretchY(0.5, "4.75px 8px"),
  text: settle(0.3),
}

function CalloutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalloutIcon }
