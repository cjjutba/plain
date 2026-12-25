import { Icon, shift, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M6 1.9c-1.67 0-2.85 1.18-2.85 2.85s1.18 2.85 2.85 2.85 2.85-1.18 2.85-2.85-1.18-2.85-2.85-2.85Z" },
  { part: "shoulders", as: "body", d: "M6 9.8c2.7 0 4.3 1.05 4.3 2.7 0 1.1-.8 1.75-2.3 1.75H4c-1.5 0-2.3-.65-2.3-1.75 0-1.65 1.6-2.7 4.3-2.7Z" },
  { part: "minus", as: "line", d: "M10.85 5h3.8", stone: true },
]

/* The person nods as the minus draws in and springs back out. */
const motion: IconMotion = {
  head: shift(0, 1.1),
  minus: stretch(0.4, "12.75px 5px"),
}

function UserMinusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserMinusIcon }
