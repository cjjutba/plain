import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bat", as: "body", d: "M8 5.6L8.8 5.6L9.6 4L10.1 6C11.1 5.4 11.9 4.6 12.4 3.5C14 4.9 14.8 7 14.5 10C13.4 9.1 12.3 9.1 11.4 10C10.5 9.5 9.7 9.8 9.3 10.6L8 12.75L6.7 10.6C6.3 9.8 5.5 9.5 4.6 10C3.7 9.1 2.6 9.1 1.5 10C1.2 7 2 4.9 3.6 3.5C4.1 4.6 4.9 5.4 5.9 6L6.4 4L7.2 5.6L8 5.6Z", stone: true },
  { part: "eyes", as: "line", d: "M7.25 7.6v.1M8.75 7.6v.1", cut: true },
]

/* It flaps by. */
const motion: IconMotion = {
  bat: stretch(0.7),
  eyes: stretch(0.7),
}

function BatAnimalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatAnimalIcon }
