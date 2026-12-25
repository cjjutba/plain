import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "drop", as: "body", d: "M8 1.4C8.3 1.4 8.55 1.55 8.8 1.85C11.4 5 13 7.35 13 9.6C13 12.5 10.9 14.5 8 14.5C5.1 14.5 3 12.5 3 9.6C3 7.35 4.6 5 7.2 1.85C7.45 1.55 7.7 1.4 8 1.4Z", low: true },
  { part: "shine", as: "line", d: "M5.5 9.75c0 1.4.85 2.3 2.1 2.4", cut: true, stone: true },
]

/* It drips and wobbles. */
const motion: IconMotion = {
  drop: stretchY(1.12, "8px 14.5px"),
  shine: stretchY(1.12, "8px 14.5px"),
}

function DropletIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DropletIcon }
