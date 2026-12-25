import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bag", as: "body", d: "M8 1.5C10.6 1.5 12 3.2 12 6L11.25 12.5C11.1 13.9 10.4 14.5 9 14.5L8 14.5L7 14.5C5.6 14.5 4.9 13.9 4.75 12.5L4 6C4 3.2 5.4 1.5 8 1.5Z", low: true },
  { part: "face", as: "body", d: "M9.85 5.1a1.85 1.85 0 1 1 -3.7 0a1.85 1.85 0 1 1 3.7 0Z", cut: true, stone: true },
  { part: "zip", as: "line", d: "M8 9v3.5", cut: true },
]

/* It is unzipped. */
const motion: IconMotion = {
  bag: settle(0.3),
  face: settle(0.5),
  zip: draw(),
}

function SleepingBagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SleepingBagIcon }
