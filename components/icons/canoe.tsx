import { Icon, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "canoe", as: "body", d: "M1.5 7.5c1 .9 2.35 1.25 4.25 1.25h4.5c1.9 0 3.25-.35 4.25-1.25 0 3.6-1.75 5.25-5 5.25h-3c-3.25 0-5-1.65-5-5.25Z", low: true, joined: true },
  { part: "paddle", as: "line", d: "M11.75 1.5l-6.5 10", stone: true },
  { part: "sea", as: "line", d: "M3 14.75h10" },
]

/* The paddle dips in. */
const motion: IconMotion = {
  paddle: swing(-10, "8px 8px"),
  canoe: swing(4, "8px 12px"),
  sea: stretch(0.8, "8px 14.75px"),
}

function CanoeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CanoeIcon }
