import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plug", as: "body", d: "M2.65 9h1.7c.56 0 .9 .34 .9 .9v1.7c0 .56-.34 .9-.9 .9h-1.7c-.56 0-.9-.34-.9-.9v-1.7c0-.56 .34-.9 .9-.9Z", stone: true },
  { part: "plug", as: "line", d: "M3.5 14.5v-2" },
  { part: "socket", as: "body", d: "M11.65 3.5h1.7c.56 0 .9 .34 .9 .9v1.7c0 .56-.34 .9-.9 .9h-1.7c-.56 0-.9-.34-.9-.9v-1.7c0-.56 .34-.9 .9-.9Z", stone: true },
  { part: "socket", as: "line", d: "M12.5 1.5v2" },
  { part: "cord", as: "line", d: "M3.5 9V7c0-1.5.8-2.25 2.25-2.25S8 5.5 8 7v2c0 1.5.8 2.25 2.25 2.25S12.5 10.5 12.5 9V7" },
]

/* It is plugged in. */
const motion: IconMotion = {
  plug: nudge(0, 0.6),
  socket: nudge(0, -0.6),
  cord: settle(0.3),
}

function CableIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CableIcon }
