import { Icon, nudge, swing, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "prongs", as: "line", d: "M4.25 4.75V2M8.25 4.75V2" },
  { part: "plug", as: "body", d: "M2.5 4.75h7.5c.5 0 .75.25.75.75v1.5c0 2.35-1.75 3.75-4.5 3.75S1.75 9.35 1.75 7V5.5c0-.5.25-.75.75-.75Z", low: true, joined: true },
  { part: "cable", as: "line", d: "M6.25 10.75v1c0 1.85.75 2.75 2.4 2.75" },
  { part: "spark", as: "body", d: "M12.1 9.6C12.48 11.27 12.83 11.62 14.5 12C12.83 12.38 12.48 12.73 12.1 14.4C11.72 12.73 11.37 12.38 9.7 12C11.37 11.62 11.72 11.27 12.1 9.6Z", stone: true },
]

/* The plug is pushed in, and the spark at the end of its cable turns. */
const pushing = nudge(0, -0.9)
const motion: IconMotion = {
  prongs: pushing,
  plug: pushing,
  cable: [pushing, swing(6, "6.25px 10.75px", { delay: 60 })],
  spark: turn(90, "12.1px 12px", { delay: 80 }),
}

function PlugSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlugSparkleIcon }
