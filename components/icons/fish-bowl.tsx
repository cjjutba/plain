import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bowl", as: "body", d: "M4.5 2h7c.5 0 .75.35.55.8L11.7 3.75c1.75 1.1 2.8 2.9 2.8 5a6 5.75 0 0 1-3 4.95c-.4.2-.7.3-1.2.3H5.7c-.5 0-.8-.1-1.2-.3a6 5.75 0 0 1-3-4.95c0-2.1 1.05-3.9 2.8-5L3.95 2.8c-.2-.45.05-.8.55-.8Z", low: true, joined: true },
  { part: "water", as: "line", d: "M2 7.25h12", cut: true },
  { part: "fish", as: "dot", d: "M5.75 10.35c1-1.15 2.6-1.2 3.75-.2l1.25-.9v2.2l-1.25-.9c-1.15 1-2.75.95-3.75-.2Z", cut: true, stone: true },
]

/* The fish turns around. */
const motion: IconMotion = {
  bowl: settle(0.1),
  water: nudge(0, -0.4),
  fish: nudge(-1.2, 0),
}

function FishBowlIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FishBowlIcon }
