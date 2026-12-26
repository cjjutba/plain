import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "second", as: "line", d: "M10.75 1.95a2.75 2.75 0 0 1 0 5.1M12.25 9.9c1.4.5 2.25 1.5 2.25 2.85 0 1.15-.6 1.75-1.75 1.75", low: true, stone: true },
  { part: "first", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "first", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z" },
]

/* The second person steps out from behind and the first makes room. */
const motion: IconMotion = {
  second: nudge(1, 0),
  first: nudge(-0.5, 0, { delay: 50 }),
}

function UsersIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UsersIcon }
