import { Icon, blink, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "antlers", as: "line", d: "M6.25 5.5C4.5 5 3.6 3.75 3.6 1.5M 9.75  5.5C 11.5  5  12.4  3.75  12.4  1.5M3.9 3.6C2.7 3.6 2 3 1.75 1.9M 12.1  3.6C 13.3  3.6  14  3  14.25  1.9" },
  { part: "ears", as: "line", d: "M5 7.4L2.4 6.75C2.6 8.2 3.5 9 5.1 9M 11  7.4L 13.6  6.75C 13.4  8.2  12.5  9  10.9  9" },
  { part: "head", as: "body", d: "M8 5.5C9.9 5.5 11.1 6.6 11.1 8.4C11.1 10.7 10 14.5 8 14.5C6 14.5 4.9 10.7 4.9 8.4C4.9 6.6 6.1 5.5 8 5.5Z", low: true, joined: true },
  { part: "eyes", as: "line", d: "M6.6 8.4v.4M9.4 8.4v.4", cut: true },
  { part: "nose", as: "dot", d: "M8.9 12.4a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", cut: true, stone: true },
]

/* The deer looks up. */
const motion: IconMotion = {
  antlers: swing(4, "8px 6px"),
  ears: settle(0.4),
  head: settle(0.4),
  eyes: [settle(0.4), blink("8px 8.6px")],
  nose: settle(0.6),
}

function DeerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DeerIcon }
