import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plug", as: "body", d: "M11.55 2.63l1.82 1.82c.38 .38 .38 .84 0 1.22l-2.13 2.13l-3.04-3.04l2.13-2.13c.38-.38 .84-.38 1.22 0Z", low: true },
  { part: "plug", as: "line", d: "M10.79 4.3l-.3 .3M11.7 5.21l-.3 .3", cut: true },
  { part: "body", as: "body", d: "M8.05 4.6l3.34 3.34c.47 .47 .47 1.05 0 1.52l-3.8 3.8c-1.13 1.13-2.52 1.13-3.65 0l-1.22-1.22c-1.13-1.13-1.13-2.52 0-3.65l3.8-3.8c.47-.47 1.05-.47 1.52 0Z", over: true },
  { part: "light", as: "line", d: "M7.6 8.4l-1.37 1.37", cut: true, stone: true },
]

/* It is plugged in. */
const motion: IconMotion = {
  plug: nudge(1.2, -1.2),
  body: nudge(1.2, -1.2),
  light: nudge(1.2, -1.2, { delay: 50 }),
}

function UsbIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UsbIcon }
