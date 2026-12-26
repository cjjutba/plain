import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dome", as: "body", d: "M2.75 11V9.25C2.75 5.85 4.85 3.5 8 3.5s5.25 2.35 5.25 5.75V11Z", low: true, joined: true },
  { part: "ridge", as: "body", d: "M6 5V4c0-1 .5-1.5 1.5-1.5h1c1 0 1.5.5 1.5 1.5v1Z", low: true, filled: true },
  { part: "ridge", as: "line", d: "M6 7.75V4c0-1 .5-1.5 1.5-1.5h1c1 0 1.5.5 1.5 1.5v3.75", lined: true, stone: true },
  { part: "ridge", as: "line", d: "M6 8V5.25M10 8V5.25", cut: true, filled: true, stone: true },
  { part: "brim", as: "body", d: "M2.35 11h11.3c.68 0 1.1 .42 1.1 1.1v.3c0 .68-.42 1.1-1.1 1.1h-11.3c-.68 0-1.1-.42-1.1-1.1v-.3c0-.68 .42-1.1 1.1-1.1Z", joined: true },
]

/* It is put on. */
const motion: IconMotion = {
  dome: nudge(0, 1),
  ridge: nudge(0, 1),
  brim: nudge(0, 1),
}

function HardHatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HardHatIcon }
