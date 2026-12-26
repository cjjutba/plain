import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M1.5 3v11M14.5 14v-2.5" },
  { part: "mattress", as: "body", d: "M7 6h4.5c2 0 3 1 3 3v2.5h-13V9H7Z", low: true, joined: true },
  { part: "pillow", as: "body", d: "M5.75 6.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", stone: true },
]

/* Someone turns over under the blanket. */
const motion: IconMotion = {
  frame: settle(0.2),
  mattress: settle(0.6),
  pillow: settle(0.6, { delay: 40 }),
}

function BedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BedIcon }
