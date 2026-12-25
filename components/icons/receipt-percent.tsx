import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "paper", as: "body", d: "M5 1.5h6c1.65 0 2.5.85 2.5 2.5v10.5l-1.85-1.25L9.8 14.5 8 13.25 6.2 14.5l-1.85-1.25L2.5 14.5V4c0-1.65.85-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M9.9 5.1l-3.8 3.8", cut: true, stone: true },
  { part: "dots", as: "dot", d: "M6.9 5.1a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true },
  { part: "dots", as: "dot", d: "M10.7 8.9a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true },
]

/* The tax is on it. */
const motion: IconMotion = {
  paper: settle(0.4),
  mark: pop(1.15, "8px 7px"),
  dots: pop(1.15, "8px 7px"),
}

function ReceiptPercentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReceiptPercentIcon }
