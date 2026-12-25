import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4.75 3h6.5c1.4 0 2.25 .86 2.25 2.25v5.25c0 .31-.19 .5-.5 .5h-10c-.31 0-.5-.19-.5-.5v-5.25c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "line", d: "M5.9 7.51l1.42 1.42 2.78 -3.15", cut: true, stone: true },
  { part: "base", as: "line", d: "M1.5 13h13" },
]

/* The computer is ready. */
const motion: IconMotion = {
  screen: settle(0.3),
  mark: draw(),
  base: settle(0.3),
}

function LaptopCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LaptopCheckIcon }
