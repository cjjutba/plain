import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "feet", as: "line", d: "M4.4 13L3 14.5M11.6 13l1.4 1.5", low: true },
  { part: "face", as: "body", d: "M13.25 8.75a5.25 5.25 0 1 1 -10.5 0a5.25 5.25 0 1 1 10.5 0Z", low: true, joined: true },
  { part: "hands", as: "line", d: "M8 6v2.75l1.75 1.25", cut: true },
  { part: "bells", as: "line", d: "M1.5 4.5L4.25 2M14.5 4.5L11.75 2", stone: true },
]

/* It rings and shakes on its feet. */
const motion: IconMotion = {
  feet: jiggle(4, "8px 14px"),
  face: jiggle(6, "8px 14px"),
  hands: jiggle(6, "8px 14px"),
  bells: jiggle(12, "8px 14px"),
}

function AlarmClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlarmClockIcon }
