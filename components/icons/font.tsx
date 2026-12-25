import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "big", as: "line", d: "M1.5 12.5L5.25 3.5 9 12.5M2.75 9.5h5" },
  { part: "small", as: "line", d: "M14.25 7.25v5.25M14.25 9.9c0 1.55-.85 2.6-2.1 2.6S10.1 11.45 10.1 9.9s.8-2.65 2.05-2.65 2.1 1.1 2.1 2.65Z", stone: true },
]

/* The letters stand up. */
const motion: IconMotion = {
  big: stretchY(1.05, "8px 12.5px"),
  small: nudge(0, -0.6),
}

function FontIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FontIcon }
