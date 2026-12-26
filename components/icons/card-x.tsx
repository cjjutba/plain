import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M3.75 2.75h8.5c1.5 0 2.25.75 2.25 2.25v3.25c-.7-.5-1.5-.75-2.4-.75-2.4 0-4.1 1.7-4.1 4 0 .45.05.85.2 1.25H3.75c-1.5 0-2.25-.75-2.25-2.25V5c0-1.5.75-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "line", as: "line", d: "M1.75 6h12.5", cut: true },
  { part: "mark", as: "line", d: "M10.4 10.15l3.2 3.2M13.6 10.15l-3.2 3.2", stone: true },
]

/* The payment is refused. */
const motion: IconMotion = {
  card: settle(0.3),
  line: settle(0.3),
  mark: jiggle(10, "12px 11.75px"),
}

function CardXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CardXIcon }
