import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M3.25 3.5h9.5c1.09 0 1.75 .67 1.75 1.75v.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-.5c0-1.08 .67-1.75 1.75-1.75Z", joined: true, stone: true },
  { part: "teeth", as: "line", d: "M3 7.5v5M5.5 7.5v5M8 7.5v5M10.5 7.5v5M13 7.5v5" },
]

/* It combs through. */
const motion: IconMotion = {
  back: nudge(1.2, 0),
  teeth: nudge(1.2, 0),
}

function CombIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CombIcon }
