import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sock", as: "body", d: "M5 5h6.5v3.75c0 .9-.35 1.4-1 2l-3 2.85c-1.2 1.15-2.9 1.15-4 .1-1.1-1.1-1-2.75.15-3.8C4.5 9.1 5 8.75 5 7.75Z", low: true, joined: true },
  { part: "cuff", as: "body", d: "M5.1 1.5h6.3c.68 0 1.1 .42 1.1 1.1v1.3c0 .68-.42 1.1-1.1 1.1h-6.3c-.68 0-1.1-.42-1.1-1.1v-1.3c0-.68 .42-1.1 1.1-1.1Z", joined: true, stone: true },
  { part: "heel", as: "line", d: "M11.25 8.25c-1.6 0-2.4.75-2.4 2.1", cut: true },
]

/* It is filled with presents. */
const motion: IconMotion = {
  sock: swing(6, "8.25px 1.5px"),
  cuff: swing(6, "8.25px 1.5px"),
  heel: swing(6, "8.25px 1.5px"),
}

function StockingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StockingIcon }
