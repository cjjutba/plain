import { Icon, jiggle, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fork", as: "line", d: "M5.5 1.5V6c0 1.75.85 2.75 2.5 2.75s2.5-1 2.5-2.75V1.5", joined: true },
  { part: "handle", as: "line", d: "M8 8.75v5.75" },
  { part: "sound", as: "line", d: "M2.75 3v2.5M13.25 3v2.5", stone: true },
]

/* It hums. */
const motion: IconMotion = {
  fork: jiggle(3, "8px 8.75px"),
  handle: settle(0.1),
  sound: stretch(1.12),
}

function TuningForkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TuningForkIcon }
