import { Icon, blink, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8 1.5C11.5 1.5 13.75 3.7 13.75 6.9C13.75 10.4 10.6 14.5 8 14.5C5.4 14.5 2.25 10.4 2.25 6.9C2.25 3.7 4.5 1.5 8 1.5Z", low: true },
  { part: "eyes", as: "body", d: "M4.4 7.1c1.7.1 2.7 1.05 2.75 2.65-1.7-.05-2.75-1-2.75-2.65ZM11.6 7.1c-1.7.1-2.7 1.05-2.75 2.65 1.7-.05 2.75-1 2.75-2.65Z", cut: true, stone: true },
  { part: "mouth", as: "line", d: "M7.4 12.15h1.2", cut: true },
]

/* It blinks at you. */
const motion: IconMotion = {
  head: settle(0.4),
  eyes: [settle(0.4), blink("8px 8.5px")],
  mouth: settle(0.4),
}

function AlienIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlienIcon }
