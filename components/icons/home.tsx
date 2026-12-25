import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M2 8c0-1.2.5-2.2 1.4-3L6.2 2.5c1.1-.95 2.5-.95 3.6 0L12.6 5C13.5 5.8 14 6.8 14 8v1.4c0 2.9-1.7 4.6-4.6 4.6H6.6C3.7 14 2 12.3 2 9.4Z" },
  { part: "stone", as: "dot", d: "M6.4 9.6a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z", cut: true, stone: true },
]

/* The house ducks, stretches up and settles, and the stone in the door hops with it. */
const motion: IconMotion = {
  house: hop(0.9, "8px 14px"),
  stone: hop(1.6, "8px 14px"),
}

function HomeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HomeIcon }
