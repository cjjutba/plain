import { Icon, settle, stretch, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "aerial", as: "line", d: "M5.5 4.5V1.5" },
  { part: "knob", as: "line", d: "M10.5 4.4V3", stone: true },
  { part: "case", as: "body", d: "M5.25 4.5h5.5c1.4 0 2.25 .86 2.25 2.25v5.5c0 1.4-.85 2.25-2.25 2.25h-5.5c-1.39 0-2.25-.85-2.25-2.25v-5.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "screen", as: "line", d: "M5.75 7.25h4.5", cut: true, stone: true },
  { part: "holes", as: "line", d: "M5.75 10h4.5M5.75 12h4.5", cut: true },
]

/* It crackles. */
const motion: IconMotion = {
  aerial: swing(6, "5.5px 4.5px"),
  knob: settle(0.2),
  case: settle(0.2),
  screen: stretch(0.6, "5.75px 7.25px"),
  holes: stretch(0.8, "5.75px 11px", { delay: 80 }),
}

function WalkieTalkieIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WalkieTalkieIcon }
