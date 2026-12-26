import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rack", as: "line", d: "M3 1.75h6.25M4.25 1.75v1.5M8 1.75v1.5" },
  { part: "body", as: "body", d: "M2.5 3.5h7.25c.65 0 1 .35 1 1V7.25h1.75c1.35 0 2 .65 2 2V11c0 .65-.35 1-1 1h-11c-.65 0-1-.35-1-1V4.5c0-.65.35-1 1-1Z", low: true, joined: true },
  { part: "windows", as: "line", d: "M3.75 5.75h1.1M7.4 5.75h1.1", cut: true },
  { part: "stripe", as: "line", d: "M1.75 8.5h9", cut: true, stone: true },
  { part: "wheels", as: "body", d: "M6 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M13 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
]

/* It rolls by. */
const motion: IconMotion = {
  rack: nudge(1.1, 0),
  body: nudge(1.1, 0),
  windows: nudge(1.1, 0),
  stripe: nudge(1.1, 0),
  wheels: nudge(1.1, 0, { delay: 45 }),
}

function JeepneyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JeepneyIcon }
