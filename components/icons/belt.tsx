import { Icon, nudge, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strap", as: "body", d: "M4.5 5.75H2.25c-.5 0-.75.25-.75.75v3c0 .5.25.75.75.75H4.5Z", low: true },
  { part: "strap", as: "body", d: "M10.5 5.75h3.25c.5 0 .75.25.75.75v3c0 .5-.25.75-.75.75H10.5Z", low: true, joined: true },
  { part: "buckle", as: "body", d: "M6 3.75h3c.93 0 1.5 .57 1.5 1.5v5.5c0 .93-.57 1.5-1.5 1.5h-3c-.93 0-1.5-.57-1.5-1.5v-5.5c0-.93 .57-1.5 1.5-1.5Z", joined: true, stone: true },
  { part: "pin", as: "line", d: "M8 8h3.75", cut: true },
]

/* The buckle is pulled tight. */
const motion: IconMotion = {
  strap: stretch(0.94),
  buckle: pop(1.07, "7.5px 8px"),
  pin: nudge(0.5, 0),
}

function BeltIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BeltIcon }
