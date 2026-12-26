import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4.75 3h6.5c1.4 0 2.25 .86 2.25 2.25v5.25c0 .31-.19 .5-.5 .5h-10c-.31 0-.5-.19-.5-.5v-5.25c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "base", as: "line", d: "M1.5 13h13", stone: true },
]

/* The lid opens a little wider. */
const motion: IconMotion = {
  screen: stretchY(0.86, "8px 11px"),
  base: settle(0.3, { delay: 210 }),
}

function LaptopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LaptopIcon }
