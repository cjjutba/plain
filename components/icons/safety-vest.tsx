import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "vest", as: "body", d: "M4.75 1.5h1.5L8 5l1.75-3.5h1.5c.5 0 .75.25.75.75v2.5c0 .9.35 1.35 1.25 1.75v7c0 .65-.35 1-1 1h-8.5c-.65 0-1-.35-1-1v-7C3.65 6.1 4 5.65 4 4.75v-2.5c0-.5.25-.75.75-.75Z", low: true, joined: true },
  { part: "front", as: "line", d: "M8 5.25v9", cut: true },
  { part: "stripe", as: "line", d: "M3 9.5h10", cut: true, joined: true, stone: true },
]

/* It is put on. */
const motion: IconMotion = {
  vest: settle(0.5),
  front: settle(0.5),
  stripe: settle(0.5),
}

function SafetyVestIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SafetyVestIcon }
