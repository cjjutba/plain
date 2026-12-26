import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M2.5 13.5v-1.5" },
  { part: "two", as: "line", d: "M6.25 13.5V9" },
  { part: "three", as: "line", d: "M10 13.5V6" },
  { part: "four", as: "line", d: "M13.5 13.5V2.5", stone: true },
]

/* The bars rise one after the other. */
const motion: IconMotion = {
  one: stretchY(0.4, "2px 13.5px"),
  two: stretchY(0.4, "6px 13.5px", { delay: 60 }),
  three: stretchY(0.4, "10px 13.5px", { delay: 120 }),
  four: stretchY(0.4, "13px 13.5px", { delay: 230 }),
}

function SignalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SignalIcon }
