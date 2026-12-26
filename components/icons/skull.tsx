import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "skull", as: "body", d: "M8 1.5C11.6 1.5 14 3.7 14 7C14 9.2 13 10.75 11.5 11.5L11.5 13C11.5 14 11 14.5 10 14.5L8 14.5L6 14.5C5 14.5 4.5 14 4.5 13L4.5 11.5C3 10.75 2 9.2 2 7C2 3.7 4.4 1.5 8 1.5Z", low: true, joined: true },
  { part: "eyes", as: "dot", d: "M6.95 7.4a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", cut: true, stone: true },
  { part: "eyes", as: "dot", d: "M11.75 7.4a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", cut: true, stone: true },
  { part: "teeth", as: "line", d: "M6.75 12v2.25M9.25 12v2.25", cut: true },
]

/* The jaw rattles. */
const motion: IconMotion = {
  skull: jiggle(4, "8px 14px"),
  eyes: jiggle(4, "8px 14px"),
  teeth: settle(0.5),
}

function SkullIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SkullIcon }
