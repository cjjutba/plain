import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M9.5 3h2l1.6 7.75" },
  { part: "body", as: "body", d: "M1.75 9.5c0-1.65 1-2.5 2.75-2.5h2.25c1 0 1.5.5 1.5 1.5v2h1.9c.9 0 1.4-.4 1.6-1.25l.6 2.5H1.75Z", low: true },
  { part: "seat", as: "body", d: "M3.2 5h3.35c.59 0 .95 .36 .95 .95v.1c0 .59-.36 .95-.95 .95h-3.35c-.59 0-.95-.36-.95-.95v-.1c0-.59 .36-.95 .95-.95Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M5.95 12.4a1.7 1.7 0 1 1 -3.4 0a1.7 1.7 0 1 1 3.4 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M14.45 12.4a1.7 1.7 0 1 1 -3.4 0a1.7 1.7 0 1 1 3.4 0Z", over: true, low: true },
]

/* It rolls off. */
const motion: IconMotion = {
  bar: nudge(1, 0),
  body: nudge(1, 0),
  seat: nudge(1, 0),
  wheels: nudge(1, 0),
}

function MopedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MopedIcon }
