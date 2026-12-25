import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M7 1.25h2c.62 0 1 .38 1 1v4c0 .62-.38 1-1 1h-2c-.62 0-1-.38-1-1v-4c0-.62 .38-1 1-1Z", stone: true },
  { part: "bottle", as: "body", d: "M5.75 7.25h4.5c2.1.45 3.25 1.6 3.25 3.4v1.1c0 1.85-.9 2.75-2.75 2.75h-5.5c-1.85 0-2.75-.9-2.75-2.75v-1.1c0-1.8 1.15-2.95 3.25-3.4Z", low: true },
  { part: "level", as: "line", d: "M5.25 11h3", cut: true },
]

/* The cap is lifted. */
const motion: IconMotion = {
  cap: nudge(0, -0.9),
  bottle: settle(0.4),
  level: settle(0.4),
}

function NailPolishIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NailPolishIcon }
