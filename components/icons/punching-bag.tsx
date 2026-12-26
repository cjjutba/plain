import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chain", as: "line", d: "M8 1.5v2.25M6 3.75L8 2l2 1.75" },
  { part: "bag", as: "body", d: "M6.5 3.75h3c1.4 0 2.25 .86 2.25 2.25v6.25c0 1.4-.85 2.25-2.25 2.25h-3c-1.39 0-2.25-.85-2.25-2.25v-6.25c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M4.5 6.5h7M4.5 11.75h7", cut: true, stone: true },
]

/* It takes a hit. */
const motion: IconMotion = {
  chain: swing(8, "8px 1.5px"),
  bag: swing(8, "8px 1.5px"),
  lines: swing(8, "8px 1.5px"),
}

function PunchingBagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PunchingBagIcon }
