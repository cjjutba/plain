import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "smoke", as: "line", d: "M12 4V2.75c0-.75.9-.75.9-1.5", stone: true },
  { part: "house", as: "body", d: "M3 8h10v4.75c0 1-.5 1.5-1.5 1.5h-7c-1 0-1.5-.5-1.5-1.5Z", low: true, joined: true },
  { part: "door", as: "line", d: "M6.5 14v-3h3v3", cut: true },
  { part: "roof", as: "line", d: "M1.5 8.5L8 2.5l6.5 6" },
]

/* Smoke rises from the chimney. */
const motion: IconMotion = {
  smoke: nudge(0, -0.8),
  house: settle(0.3),
  door: settle(0.3),
  roof: settle(0.3),
}

function CabinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CabinIcon }
