import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M11 4.5a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", stone: true },
  { part: "shoulders", as: "body", d: "M8 9.5C11.2 9.5 13.5 10.95 13.5 12.85C13.5 13.95 12.9 14.5 11.9 14.5L8 14.5L4.1 14.5C3.1 14.5 2.5 13.95 2.5 12.85C2.5 10.95 4.8 9.5 8 9.5Z", low: true },
]

/* A nod: the head dips and the shoulders follow. */
const motion: IconMotion = {
  head: nudge(0, 1.1),
  shoulders: settle(0.4, { delay: 90 }),
}

function UserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserIcon }
