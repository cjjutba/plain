import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M8.93 1.3l4.51 3.15l-6.17 8.81a2.75 2.75 0 0 1 -4.51-3.15Z", low: true, joined: true },
  { part: "rim", as: "line", d: "M7.85 .24l6.96 4.88" },
  { part: "level", as: "line", d: "M5.41 6.77l4.1 2.87", cut: true, stone: true },
]

/* It is tilted and set upright. */
const motion: IconMotion = {
  glass: swing(-14),
  rim: swing(-14),
  level: swing(-14),
}

function TestTubeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TestTubeIcon }
