import { Icon, hop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "body", d: "M12.4 1.65C12.82 3.46 13.19 3.83 15 4.25C13.19 4.67 12.82 5.04 12.4 6.85C11.98 5.04 11.61 4.67 9.8 4.25C11.61 3.83 11.98 3.46 12.4 1.65Z", stone: true },
]

/* Someone with ideas. */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: turn(90, "12.4px 4.25px"),
}

function UserSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserSparkleIcon }
