import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stone", as: "body", d: "M5.3 2.5h5.4c.6 0 1 .2 1.35.7l1.95 2.75c.4.55.35 1.05-.1 1.6L8.9 13.4c-.55.6-1.25.6-1.8 0L2.1 7.55c-.45-.55-.5-1.05-.1-1.6L3.95 3.2c.35-.5.75-.7 1.35-.7Z", low: true, joined: true },
  { part: "cut", as: "line", d: "M1.9 6.75h12.2", cut: true, joined: true },
  { part: "face", as: "line", d: "M5.9 6.75L8 10.75l2.1-4", cut: true, stone: true },
]

/* The light runs over the stone. */
const motion: IconMotion = {
  stone: swing(8, "8px 14px"),
  cut: swing(8, "8px 14px"),
  face: swing(8, "8px 14px", { delay: 30 }),
}

function GemIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GemIcon }
