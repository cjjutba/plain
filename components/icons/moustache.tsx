import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "moustache", as: "body", d: "M8 6.5C8.6 5.6 9.4 5.1 10.35 5.1C12.4 5.1 12 7.9 14.5 7.4C14.5 9.6 13.1 11 11.1 11C9.6 11 8.6 10.2 8 9.25C7.4 10.2 6.4 11 4.9 11C2.9 11 1.5 9.6 1.5 7.4C4 7.9 3.6 5.1 5.65 5.1C6.6 5.1 7.4 5.6 8 6.5Z", stone: true },
]

/* It twitches. */
const motion: IconMotion = {
  moustache: jiggle(6, "8px 7px"),
}

function MoustacheIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoustacheIcon }
