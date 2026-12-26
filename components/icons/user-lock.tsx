import { Icon, hop, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "line", d: "M11.4 5.25V4.4a1.35 1.35 0 0 1 2.7 0v.85", stone: true },
  { part: "lock", as: "body", d: "M11.4 5.25h2.7c.56 0 .9 .34 .9 .9v1.7c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.7c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
]

/* The lock clicks shut. */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: [settle(0.4), stretchY(0.75, "12.75px 5.25px")],
  lock: settle(0.4),
}

function UserLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserLockIcon }
