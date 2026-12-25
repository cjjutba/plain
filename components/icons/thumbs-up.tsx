import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cuff", as: "body", d: "M2.5 6.5h1c.62 0 1 .38 1 1v5.5c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-5.5c0-.62 .38-1 1-1Z", low: true, stone: true },
  { part: "hand", as: "body", d: "M4.5 7.5c1.6-.9 2.6-2.4 2.9-4.5.15-1 .75-1.5 1.6-1.5 1.1 0 1.75.85 1.6 2.1-.1.85-.3 1.65-.6 2.4h2.2c1.6 0 2.5 1.15 2.15 2.7l-.8 3.3c-.35 1.4-1.25 2-2.65 2H7.5c-1.1 0-2.1-.3-3-1Z", over: true },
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
