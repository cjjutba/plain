import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cuff", as: "body", d: "M13.3 2.1h.1c.78 0 1.3 .52 1.3 1.3v4.35c0 .85-.5 1.35-1.35 1.35h0c-.85 0-1.35-.5-1.35-1.35v-4.35c0-.78 .52-1.3 1.3-1.3Z", stone: true },
  { part: "hand", as: "body", d: "M9.6 8.4c-1.1 1-1.7 2.4-2 4.1-.2 1.15-.75 1.75-1.65 1.75-1.15 0-1.8-.85-1.7-2.2.05-.65.15-1.25.35-1.85h-.75c-1.7 0-2.6-1.2-2.2-2.9l.7-2.8c.4-1.6 1.4-2.4 3.05-2.4H7c1 0 1.85.25 2.6.75Z" },
]

/* The hand draws back, tips down from the wrist and springs home. */
const motion: IconMotion = {
  cuff: swing(-8, "13px 3px"),
  hand: swing(-12, "13px 3px"),
}

function ThumbsDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ThumbsDownIcon }
