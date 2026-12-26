import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "small", as: "body", d: "M4.1 1.57C4.27 1.57 4.4 1.65 4.54 1.82C5.97 3.55 6.85 4.84 6.85 6.08C6.85 7.68 5.7 8.77 4.1 8.77C2.5 8.77 1.35 7.68 1.35 6.08C1.35 4.84 2.23 3.55 3.66 1.82C3.8 1.65 3.94 1.57 4.1 1.57Z", joined: true, stone: true },
  { part: "big", as: "body", d: "M10.3 4.25C10.53 4.25 10.73 4.37 10.92 4.6C12.95 7.06 14.2 8.89 14.2 10.65C14.2 12.91 12.56 14.47 10.3 14.47C8.04 14.47 6.4 12.91 6.4 10.65C6.4 8.89 7.65 7.06 9.68 4.6C9.87 4.37 10.07 4.25 10.3 4.25Z", low: true },
  { part: "shine", as: "line", d: "M8.4 10.7c0 1.1.6 1.75 1.5 1.85", cut: true },
]

/* The two drops fall one after the other. */
const motion: IconMotion = {
  small: nudge(0, 0.9),
  big: nudge(0, 0.9, { delay: 80 }),
  shine: nudge(0, 0.9, { delay: 80 }),
}

function DropletsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DropletsIcon }
