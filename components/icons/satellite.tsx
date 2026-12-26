import { Icon, drift, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M2.93 3.65l1.53-1.53c.32-.32 .7-.32 1.02 0l1.65 1.65c.32 .32 .32 .7 0 1.02l-1.53 1.53c-.32 .32-.7 .32-1.02 0l-1.65-1.65c-.32-.32-.32-.7 0-1.02Z", low: true, joined: true },
  { part: "left", as: "line", d: "M3.77 5.51l2.55-2.55", cut: true },
  { part: "arms", as: "line", d: "M6.36 5.56l.76 .76M9.67 8.87l.76 .76" },
  { part: "body", as: "body", d: "M6.62 6.84l1.02-1.02c.47-.47 1.05-.47 1.53 0l1.02 1.02c.47 .47 .47 1.05 0 1.53l-1.02 1.02c-.47 .47-1.05 .47-1.53 0l-1.02-1.02c-.47-.47-.47-1.05 0-1.53Z", joined: true },
  { part: "right", as: "body", d: "M9.67 10.4l1.53-1.53c.32-.32 .7-.32 1.02 0l1.65 1.65c.32 .32 .32 .7 0 1.02l-1.53 1.53c-.32 .32-.7 .32-1.02 0l-1.65-1.65c-.32-.32-.32-.7 0-1.02Z", low: true, joined: true },
  { part: "right", as: "line", d: "M10.49 12.23l2.55-2.55", cut: true },
  { part: "signal", as: "line", d: "M1.75 9.5c.15 2.75 2 4.6 4.75 4.75", stone: true },
]

/* It drifts, and its signal comes down. */
const motion: IconMotion = {
  left: drift(0.6),
  arms: drift(0.6),
  body: drift(0.6),
  right: drift(0.6),
  signal: nudge(-0.9, 0.9, { delay: 80 }),
}

function SatelliteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SatelliteIcon }
