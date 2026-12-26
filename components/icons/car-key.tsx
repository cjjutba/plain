import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "blade", as: "line", d: "M8 1.5v5M8 2.25h1.75M8 4.25h1.25", stone: true },
  { part: "fob", as: "body", d: "M6.75 6.5h2.5c1.71 0 2.75 1.05 2.75 2.75v2.5c0 1.71-1.04 2.75-2.75 2.75h-2.5c-1.7 0-2.75-1.04-2.75-2.75v-2.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "buttons", as: "line", d: "M6.75 9.4h2.5M6.75 11.75h2.5", cut: true },
]

/* It unlocks. */
const motion: IconMotion = {
  blade: swing(-16, "8px 6.5px"),
  fob: settle(0.3),
  buttons: settle(0.6),
}

function CarKeyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CarKeyIcon }
