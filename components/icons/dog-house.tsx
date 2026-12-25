import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 4L12.5 7.5L12.5 12.5C12.5 13.85 11.85 14.5 10.5 14.5L8 14.5L5.5 14.5C4.15 14.5 3.5 13.85 3.5 12.5L3.5 7.5L8 4Z", low: true },
  { part: "roof", as: "line", d: "M1.5 8.25L7.25 2.6c.5-.45 1-.45 1.5 0L14.5 8.25" },
  { part: "door", as: "body", d: "M5.75 14.5v-3a2.25 2.25 0 0 1 4.5 0v3Z", cut: true, stone: true },
]

/* Someone is home. */
const motion: IconMotion = {
  house: settle(0.2),
  roof: nudge(0, -0.6),
  door: settle(0.3),
}

function DogHouseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DogHouseIcon }
