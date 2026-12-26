import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flame", as: "body", d: "M8 1.25C9.2 2.3 9.75 3.2 9.75 4.1C9.75 5.15 9 5.75 8 5.75C7 5.75 6.25 5.15 6.25 4.1C6.25 3.2 6.8 2.3 8 1.25Z", joined: true, stone: true },
  { part: "wick", as: "line", d: "M8 6v1.5" },
  { part: "wax", as: "body", d: "M6.25 7.5h3.5c.93 0 1.5 .57 1.5 1.5v5.5h-6.5v-5.5c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "drip", as: "line", d: "M7.25 7.75v1.75a.9.9 0 0 0 1.8 0", cut: true, joined: true },
  { part: "plate", as: "line", d: "M2.5 14.5h11" },
]

/* The flame flickers. */
const motion: IconMotion = {
  flame: swing(12, "8px 6px"),
  wick: settle(0.2),
  wax: settle(0.2),
  drip: settle(0.2),
  plate: settle(0.2),
}

function CandleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CandleIcon }
