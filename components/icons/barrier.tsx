import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M4 2v2M12 2v2M4 9.25v5.25M12 9.25v5.25M2.25 14.5h3.5M10.25 14.5h3.5" },
  { part: "board", as: "body", d: "M3 4h10c.93 0 1.5 .57 1.5 1.5v2.25c0 .93-.57 1.5-1.5 1.5h-10c-.93 0-1.5-.57-1.5-1.5v-2.25c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "stripes", as: "line", d: "M4.25 9L6.4 4.25M8.25 9l2.15-4.75", cut: true, joined: true, stone: true },
]

/* It wobbles on its feet. */
const motion: IconMotion = {
  legs: jiggle(2.5, "8px 14px"),
  board: jiggle(2.5, "8px 14px"),
  stripes: jiggle(2.5, "8px 14px"),
}

function BarrierIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BarrierIcon }
