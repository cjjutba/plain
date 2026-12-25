import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M2.33 2.83C1.88 2.31 2.02 2 2.7 2L13.3 2C13.98 2 14.12 2.31 13.67 2.83L8.59 8.62C8.23 9.04 7.77 9.04 7.41 8.62Z", low: true },
  { part: "level", as: "line", d: "M4.4 5h7.2", cut: true, stone: true },
  { part: "stem", as: "line", d: "M8 9.25v5.25M5 14.5h6" },
]

/* The glass tips, and what is in it stays level. */
const motion: IconMotion = {
  glass: swing(8, "8px 14.5px"),
  level: swing(-5, "8px 5px"),
  stem: swing(8, "8px 14.5px"),
}

function MartiniIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MartiniIcon }
