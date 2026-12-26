import { Icon, act, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.5 11.5l3.6-4c.45-.5 1-.5 1.45-.05l1.4 1.4c.45.45 1 .45 1.45-.05L14.1 3.9" },
  { part: "head", as: "line", d: "M10 3.5h3.5c.65 0 1 .35 1 1V8", joined: true, stone: true },
]

/* The line runs on and its tip shoots up. */
const motion: IconMotion = {
  line: act({ scaleX: 0.07, scaleY: 0.12 }, "1.5px 11.5px"),
  head: nudge(0.9, -0.9),
}

function TrendingUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrendingUpIcon }
