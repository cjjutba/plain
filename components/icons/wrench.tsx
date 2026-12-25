import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wrench", as: "body", d: "M10.4 5.6L11.6 6.8L14.07 4.33C14.93 6.01 14.58 7.73 13.38 8.93C12.18 10.13 10.74 10.33 9.34 9.75L6.11 12.97C5.08 14 3.99 13.93 3.03 12.97C2.07 12.01 2 10.92 3.03 9.89L6.25 6.66C5.67 5.26 5.87 3.82 7.07 2.62C8.27 1.42 9.99 1.07 11.67 1.93L9.2 4.4L10.4 5.6Z", low: true },
  { part: "hole", as: "line", d: "M4.91 11.09l-.07 .07", cut: true, stone: true },
]

/* It tightens a turn. */
const motion: IconMotion = {
  wrench: swing(-15, "12px 4px"),
  hole: swing(-15, "12px 4px"),
}

function WrenchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WrenchIcon }
