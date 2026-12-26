import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M9.91 2.52l3.4 .85c1.06 .26 1.54 1.07 1.27 2.12l-1.57 6.31c-.26 1.06-1.06 1.54-2.12 1.27l-3.4-.85c-1.05-.26-1.54-1.06-1.27-2.12l1.57-6.31c.26-1.05 1.07-1.54 2.12-1.27Z", low: true },
  { part: "front", as: "body", d: "M3.61 4.03l3.96-.56c1.08-.15 1.83 .42 1.98 1.49l.97 6.93c.15 1.08-.41 1.82-1.49 1.98l-3.96 .56c-1.07 .15-1.82-.41-1.98-1.49l-.97-6.93c-.15-1.07 .42-1.83 1.49-1.98Z", over: true },
  { part: "suit", as: "body", d: "M6.19 8.04C6.3 7.69 6.57 7.46 6.89 7.42C7.41 7.34 7.85 7.7 7.93 8.25C8.04 9.02 7.53 9.75 6.76 10.41C6.69 10.47 6.62 10.5 6.54 10.52C6.46 10.53 6.38 10.52 6.3 10.48C5.37 10.05 4.69 9.49 4.58 8.72C4.5 8.17 4.83 7.71 5.35 7.63C5.67 7.59 5.99 7.74 6.19 8.04Z", cut: true, joined: true, stone: true },
]

/* The cards fan out. */
const motion: IconMotion = {
  back: swing(9, "8px 14px"),
  front: swing(-7, "7px 14px"),
  suit: swing(-7, "7px 14px"),
}

function PlayingCardsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlayingCardsIcon }
