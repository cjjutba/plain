import { Icon, settle, shift, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "minus", as: "line", d: "M10.5 5.5h4", stone: true },
]

/* The person nods as the minus draws in and springs back out. */
const motion: IconMotion = {
  head: shift(0, 1.1),
  minus: stretch(0.4, "12.75px 5px"),
  shoulders: settle(0.5, { delay: 80 }),
}

function UserMinusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserMinusIcon }
