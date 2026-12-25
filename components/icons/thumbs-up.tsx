import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cuff", as: "body", d: "M2.96 7.54l.48-.06c.75-.09 1.31 .35 1.41 1.1l.5 4.04c.11 .91-.35 1.51-1.27 1.62l-.1 .01c-.91 .11-1.51-.35-1.62-1.27l-.5-4.04c-.09-.75 .35-1.31 1.1-1.41Z", stone: true },
  { part: "hand", as: "body", d: "M6.41 7.8c.94-1.09 1.35-2.51 1.44-4.18c.06-1.13 .52-1.77 1.38-1.88c1.11-.14 1.83 .61 1.9 1.92c.03 .63 0 1.22-.12 1.82l.72-.09c1.64-.2 2.65 .85 2.46 2.53l-.34 2.78c-.2 1.59-1.06 2.48-2.65 2.67l-1.54 .19c-.96 .12-1.81-.02-2.59-.41Z" },
]

/* The hand draws back, tips up from the wrist and springs home. */
const motion: IconMotion = {
  cuff: swing(-8, "3px 13px"),
  hand: swing(-12, "3px 13px"),
}

function ThumbsUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ThumbsUpIcon }
