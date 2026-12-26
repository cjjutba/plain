import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cable", as: "line", d: "M1.5 3.75l13-2", joined: true },
  { part: "hanger", as: "line", d: "M8 2.75v3.5" },
  { part: "cabin", as: "body", d: "M5 6.25h6c1.4 0 2.25 .86 2.25 2.25v3.5c0 1.4-.85 2.25-2.25 2.25h-6c-1.39 0-2.25-.85-2.25-2.25v-3.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "window", as: "line", d: "M3 10.25h10M8 6.5v3.5", cut: true, joined: true, stone: true },
]

/* It swings on the cable. */
const motion: IconMotion = {
  cable: settle(0.1),
  hanger: swing(7, "8px 2.75px"),
  cabin: swing(7, "8px 2.75px"),
  window: swing(7, "8px 2.75px"),
}

function CableCarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CableCarIcon }
