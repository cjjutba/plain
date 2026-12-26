import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cone", as: "body", d: "M6.59 2.27C6.72 1.79 7.1 1.5 7.6 1.5L8.4 1.5C8.9 1.5 9.28 1.79 9.41 2.27L12.55 13.56C12.58 13.68 12.52 13.75 12.4 13.75L3.6 13.75C3.48 13.75 3.42 13.68 3.45 13.56Z", low: true, joined: true },
  { part: "stripes", as: "line", d: "M5.9 5.5h4.2M4.75 9.5h6.5", cut: true, stone: true },
  { part: "base", as: "line", d: "M1.5 14h13" },
]

/* It wobbles and stands still. */
const motion: IconMotion = {
  cone: swing(7, "8px 14px"),
  stripes: swing(7, "8px 14px"),
  base: settle(0.2),
}

function TrafficConeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrafficConeIcon }
