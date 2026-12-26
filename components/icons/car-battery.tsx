import { Icon, settle, stretch, stretchY, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "poles", as: "line", d: "M4.5 4.75V3h2v1.75M9.5 4.75V3h2v1.75", stone: true },
  { part: "battery", as: "body", d: "M3.25 4.75h9.5c1.09 0 1.75 .67 1.75 1.75v5.25c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-5.25c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "minus", as: "line", d: "M4 9.25h2.25", cut: true },
  { part: "plus", as: "line", d: "M10.9 8v2.5M9.65 9.25h2.5", cut: true },
]

/* It gives a spark. */
const resting = settle(0.3)
const motion: IconMotion = {
  poles: [resting, stretchY(1.3, "8px 4.75px")],
  battery: resting,
  minus: stretch(0.75, "5.1px 9.25px", { delay: 60 }),
  plus: turn(90, "10.9px 9.25px"),
}

function CarBatteryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CarBatteryIcon }
