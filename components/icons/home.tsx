import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 1.85C8.5 1.85 8.95 2 9.35 2.35L12.45 5C13.15 5.6 13.5 6.3 13.5 7.2L13.5 11C13.5 12.65 12.65 13.5 11 13.5L8 13.5L5 13.5C3.35 13.5 2.5 12.65 2.5 11L2.5 7.2C2.5 6.3 2.85 5.6 3.55 5L6.65 2.35C7.05 2 7.5 1.85 8 1.85Z", low: true },
  { part: "stone", as: "body", d: "M6.25 13.5V11c0-1.1.65-1.75 1.75-1.75s1.75.65 1.75 1.75v2.5Z", cut: true, stone: true },
]

/* The house ducks, stretches up and settles, and the door hops with it. */
const motion: IconMotion = {
  house: hop(0.9, "8px 14px"),
  stone: hop(1.6, "8px 14px"),
}

function HomeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HomeIcon }
