import { Icon, hop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "body", d: "M14.75 6a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", stone: true },
  { part: "hand", as: "line", d: "M12.5 4.95v1.2l.65.45", cut: true },
]

/* The hand moves. */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: settle(0.3),
  hand: [settle(0.3), swing(20, "12.5px 6.15px")],
}

function UserClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserClockIcon }
