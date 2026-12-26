import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "leaves", as: "body", d: "M3 7C2.3 5.4 3.3 3.9 5 4c.3-1.5 1.5-2.5 3-2.5s2.6.9 3 2.25c1.9-.2 3 1.4 2.25 3.25Z", low: true, joined: true, stone: true },
  { part: "leaves", as: "line", d: "M7.75 6.75c0-1.2.4-2.1 1.25-2.75", cut: true },
  { part: "bowl", as: "body", d: "M2.25 7h11.5c.5 0 .75.25.75.75a6.5 6.5 0 0 1-13 0c0-.5.25-.75.75-.75Z", over: true },
  { part: "base", as: "line", d: "M6 10.5h4", cut: true },
]

/* It is tossed in the bowl. */
const resting = settle(0.3)
const motion: IconMotion = {
  leaves: [resting, stretchY(1.14, "8px 7px")],
  bowl: resting,
  base: resting,
}

function SaladIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SaladIcon }
