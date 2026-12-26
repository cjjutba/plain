import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M4 6V4.5C4 2.5 5 1.5 7 1.5h2c2 0 3 1 3 3V6", low: true, fill: "M4 9V4.5C4 2.5 5 1.5 7 1.5h2c2 0 3 1 3 3V9Z" },
  { part: "seat", as: "body", d: "M3.4 6.25c.85 0 1.35.5 1.35 1.35v1.65h6.5V7.6c0-.85.5-1.35 1.35-1.35S14 6.75 14 7.6v2.65c0 1.65-.85 2.5-2.5 2.5h-7c-1.65 0-2.5-.85-2.5-2.5V7.6c0-.85.55-1.35 1.4-1.35Z", over: true, stone: true },
  { part: "feet", as: "line", d: "M4.25 13v1.5M11.75 13v1.5" },
]

/* The cushion sinks and comes back up. */
const motion: IconMotion = {
  back: settle(0.4),
  seat: settle(0.8),
  feet: settle(0.1),
}

function ArmchairIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArmchairIcon }
