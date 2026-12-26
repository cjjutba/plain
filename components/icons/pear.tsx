import { Icon, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 4c0-1.1-.3-1.85-.9-2.4" },
  { part: "pear", as: "body", d: "M8 4C9.6 4 10.35 5.1 10.6 6.5C10.85 7.8 13 8.5 13 10.9C13 13.1 11 14.5 8 14.5C5 14.5 3 13.1 3 10.9C3 8.5 5.15 7.8 5.4 6.5C5.65 5.1 6.4 4 8 4Z", low: true, joined: true },
  { part: "leaf", as: "body", d: "M8.6 3c.3-1.2 1.2-1.75 2.6-1.5-.3 1.2-1.2 1.75-2.6 1.5Z", joined: true, stone: true },
  { part: "shine", as: "line", d: "M5.4 11.4c0 .7.35 1.15 1 1.4", cut: true },
]

/* It wobbles, and the leaf flutters. */
const wobbling = swing(6, "8px 14px")
const motion: IconMotion = {
  stem: wobbling,
  pear: wobbling,
  shine: wobbling,
  leaf: [wobbling, trail(wobbling, 18, "8.6px 3px")],
}

function PearIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PearIcon }
