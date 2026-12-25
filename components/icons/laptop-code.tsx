import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4.75 3h6.5c1.4 0 2.25 .86 2.25 2.25v5.25c0 .31-.19 .5-.5 .5h-10c-.31 0-.5-.19-.5-.5v-5.25c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "line", d: "M6.6 5.4L5 7l1.6 1.6M9.4 5.4L11 7 9.4 8.6", cut: true, stone: true },
  { part: "base", as: "line", d: "M1.5 13h13" },
]

/* Code on the screen. */
const motion: IconMotion = {
  screen: settle(0.3),
  mark: stretch(1.15, "8px 7px"),
  base: settle(0.3),
}

function LaptopCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LaptopCodeIcon }
