import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cone", as: "body", d: "M4.04 7.76C3.95 7.6 4.01 7.5 4.2 7.5L11.8 7.5C11.99 7.5 12.05 7.6 11.96 7.76L8.52 14.23C8.2 14.83 7.8 14.83 7.48 14.23Z", low: true },
  { part: "cone", as: "line", d: "M6.2 11.2l3.5-3.4", cut: true },
  { part: "scoop", as: "body", d: "M3.75 8c-1 0-1.6-.55-1.6-1.35 0-.7.45-1.2 1.2-1.3C3.7 3.1 5.6 1.5 8 1.5s4.3 1.6 4.65 3.85c.75.1 1.2.6 1.2 1.3 0 .8-.6 1.35-1.6 1.35Z", over: true, stone: true },
]

/* The scoop wobbles on the cone. */
const motion: IconMotion = {
  cone: swing(4, "8px 14.5px"),
  scoop: swing(9, "8px 14.5px"),
}

function IceCreamIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IceCreamIcon }
