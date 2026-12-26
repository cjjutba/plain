import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "fruit", as: "body", d: "M8 6C10.6 6 12 7.6 12 10.25C12 13 10.6 14.75 8 14.75C5.4 14.75 4 13 4 10.25C4 7.6 5.4 6 8 6Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M5.1 9l5 4.25M10.9 9l-5 4.25", cut: true },
  { part: "leaves", as: "body", d: "M8 .75C9 2 9.2 3.1 9 4C9.6 3.1 10.4 2.6 11.5 2.5C11.4 4.2 10.5 5.5 9.25 6L8 6L6.75 6C5.5 5.5 4.6 4.2 4.5 2.5C5.6 2.6 6.4 3.1 7 4C6.8 3.1 7 2 8 .75Z", joined: true, stone: true },
]

/* The leaves shake. */
const motion: IconMotion = {
  leaves: swing(8, "8px 6px"),
  fruit: settle(0.4),
  lines: settle(0.4),
}

function PineappleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PineappleIcon }
