import { Icon, beat, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bulb", as: "body", d: "M8 1.5C11 1.5 13 3.5 13 6.3C13 7.9 12.3 9.1 11.35 10C10.75 10.55 10.4 11.05 10.3 11.75C10.27 11.92 10.15 12 10 12L8 12L6 12C5.85 12 5.73 11.92 5.7 11.75C5.6 11.05 5.25 10.55 4.65 10C3.7 9.1 3 7.9 3 6.3C3 3.5 5 1.5 8 1.5Z", low: true },
  { part: "mark", as: "body", d: "M8 3.65C8.44 5.56 8.84 5.96 10.75 6.4C8.84 6.84 8.44 7.24 8 9.15C7.56 7.24 7.16 6.84 5.25 6.4C7.16 5.96 7.56 5.56 8 3.65Z", cut: true, stone: true },
  { part: "cap", as: "line", d: "M6.5 14.5h3" },
]

/* A bright idea. */
const motion: IconMotion = {
  bulb: beat("8px 11px"),
  mark: turn(90, "8px 6.4px"),
  cap: settle(0.3),
}

function LightbulbSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LightbulbSparkleIcon }
