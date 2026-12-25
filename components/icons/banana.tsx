import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "banana", as: "body", d: "M10.9 2c.85-.4 1.6-.25 1.8.4.15.5.1 1 .45 1.7 1.2 2.35 1.1 5-.35 7.1-1.95 2.85-5.75 3.8-9.6 2.65-.95-.3-1.45-.85-1.3-1.55.15-.55.6-.8 1.3-.8 3.25.05 5.9-1.25 7.05-3.75.7-1.55.75-2.85.5-4.3-.15-.8-.2-1.25.15-1.45Z", low: true },
  { part: "edge", as: "line", d: "M5.5 13.1c3-.1 5.2-1.5 6.1-3.85", cut: true, stone: true },
]

/* It swings from its stem. */
const motion: IconMotion = {
  banana: swing(9, "11.5px 2px"),
  edge: swing(9, "11.5px 2px"),
}

function BananaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BananaIcon }
