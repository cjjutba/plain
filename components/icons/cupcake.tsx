import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M3 9.5h10l-.85 3.6c-.2.95-.8 1.4-1.8 1.4h-4.7c-1 0-1.6-.45-1.8-1.4Z", low: true },
  { part: "folds", as: "line", d: "M6.5 11.25l.2 1.5M9.5 11.25l-.2 1.5", cut: true },
  { part: "icing", as: "body", d: "M3.6 9.5c-1.3 0-2.1-.7-2.1-1.7 0-.95.7-1.6 1.7-1.65C3.3 4.5 4.4 3.5 6 3.4 6.4 2.2 7 1.5 8 1.5s1.6.7 2 1.9c1.6.1 2.7 1.1 2.8 2.75 1 .05 1.7.7 1.7 1.65 0 1-.8 1.7-2.1 1.7Z", over: true, stone: true },
]

/* The icing wobbles. */
const motion: IconMotion = {
  case: settle(0.3),
  folds: settle(0.3),
  icing: swing(6, "8px 9.5px"),
}

function CupcakeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CupcakeIcon }
