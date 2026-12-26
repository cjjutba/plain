import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tomato", as: "body", d: "M8 3.5c3.9 0 6.5 1.9 6.5 5.4 0 3.4-2.6 5.6-6.5 5.6s-6.5-2.2-6.5-5.6C1.5 5.4 4.1 3.5 8 3.5Z", low: true, joined: true },
  { part: "leaves", as: "line", d: "M8 1.5V3", stone: true },
  { part: "leaves", as: "line", d: "M8 3.75L5 5.25M8 3.75l3 1.5M8 3.75v2.5", cut: true, stone: true },
]

/* It drops and gives a little. */
const motion: IconMotion = {
  tomato: settle(0.7),
  leaves: settle(0.7),
}

function TomatoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TomatoIcon }
