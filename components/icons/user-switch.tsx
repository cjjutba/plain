import { Icon, hop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "line", d: "M10.75 3.5h3.5M13.25 2.25L14.05 3.05Q14.66 3.5 14.05 3.95L13.25 4.75M14.25 6.75h-3.5M11.75 8L10.95 7.2Q10.34 6.75 10.95 6.3L11.75 5.5", stone: true },
]

/* One goes, one comes. */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: stretch(1.15, "12.5px 5px"),
}

function UserSwitchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserSwitchIcon }
