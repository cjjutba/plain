import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "scale", as: "line", d: "M4.6 10.9a4.5 4.5 0 1 1 6.8 0", cut: true },
  { part: "needle", as: "line", d: "M8 8l1.75-1.75", cut: true, stone: true },
]

/* The dial is turned up. */
const motion: IconMotion = {
  case: settle(0.2),
  scale: settle(0.2),
  needle: twist(-70),
}

function ThermostatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ThermostatIcon }
