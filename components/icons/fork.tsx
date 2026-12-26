import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tines", as: "line", d: "M8 1.25V7.75M5.25 1.25V5c0 1.75 1 2.75 2.75 2.75S10.75 6.75 10.75 5V1.25", joined: true, stone: true },
  { part: "handle", as: "line", d: "M8 7.75V14.75" },
]

/* It picks something up. */
const motion: IconMotion = {
  tines: hop(0.8, "8px 14px"),
  handle: hop(0.8, "8px 14px"),
}

function ForkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ForkIcon }
