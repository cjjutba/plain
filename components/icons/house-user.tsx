import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M8 1.75C8.7 1.75 9.2 2 9.75 2.45L13.1 5.3C13.75 5.85 14 6.4 14 7.2L14 11.5C14 13.35 13.1 14.25 11.25 14.25L8 14.25L4.75 14.25C2.9 14.25 2 13.35 2 11.5L2 7.2C2 6.4 2.25 5.85 2.9 5.3L6.25 2.45C6.8 2 7.3 1.75 8 1.75Z", low: true },
  { part: "mark", as: "dot", d: "M9.35 7.4a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", cut: true, stone: true },
  { part: "mark", as: "line", d: "M5.25 11.6c.25-1.35 1.2-2 2.75-2s2.5.65 2.75 2", cut: true, stone: true },
]

/* Someone lives here. */
const motion: IconMotion = {
  house: settle(0.4),
  mark: hop(0.7, "8px 11.5px"),
}

function HouseUserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HouseUserIcon }
