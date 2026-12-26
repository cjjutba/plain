import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ice", as: "body", d: "M8 1.5c2.35 0 3.75 1.4 3.75 3.75v4.5c0 .85-.4 1.25-1.25 1.25h-5c-.85 0-1.25-.4-1.25-1.25v-4.5C4.25 2.9 5.65 1.5 8 1.5Z", low: true, joined: true },
  { part: "grooves", as: "line", d: "M6.75 5v3M9.25 5v3", cut: true, stone: true },
  { part: "stick", as: "line", d: "M8 11v3.5" },
]

/* It leans over, about to melt. */
const motion: IconMotion = {
  ice: swing(9, "8px 14.5px"),
  grooves: swing(9, "8px 14.5px"),
  stick: swing(9, "8px 14.5px"),
}

function PopsicleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PopsicleIcon }
