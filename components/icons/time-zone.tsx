import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "globe", as: "line", d: "M14.4 6.9A6.5 6.5 0 1 0 6.9 14.4M1.75 6h12.4M1.7 10h4.8M8 1.5C6.2 3.4 5.3 5.6 5.3 8c0 1.2.2 2.35.65 3.45M8 1.5c1 1.05 1.75 2.2 2.2 3.5" },
  { part: "clock", as: "body", d: "M14.5 11a3.5 3.5 0 1 1 -7 0a3.5 3.5 0 1 1 7 0Z", stone: true },
  { part: "hands", as: "line", d: "M11 9.25V11l1.25.75", cut: true },
]

/* The world turns. */
const motion: IconMotion = {
  globe: settle(0.4),
  clock: settle(0.3),
  hands: turn(360, "11px 11px"),
}

function TimeZoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TimeZoneIcon }
