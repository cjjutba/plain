import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "egg", as: "body", d: "M8 1.5C10.7 1.5 13 5.7 13 9.1C13 12.4 10.9 14.5 8 14.5C5.1 14.5 3 12.4 3 9.1C3 5.7 5.3 1.5 8 1.5Z", low: true },
  { part: "shine", as: "line", d: "M5.4 9.25c0-1.75.55-3.35 1.4-4.5", cut: true, stone: true },
]

/* It wobbles and stands up again. */
const motion: IconMotion = {
  egg: swing(10, "8px 14px"),
  shine: swing(10, "8px 14px"),
}

function EggIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EggIcon }
