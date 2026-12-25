import { Icon, hop, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "line", d: "M10.75 8.25l.35-1.75 2.6-2.6c.3-.3.65-.3.95 0l.4.4c.3.3.3.65 0 .95L12.5 7.9Z", stone: true },
]

/* It is edited. */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: nudge(0.6, -0.6),
}

function UserPenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserPenIcon }
