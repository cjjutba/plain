import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M9.41 6.59C10.69 7.86 10.83 9.27 9.91 10.19C9.34 10.76 8.64 10.62 8.21 11.04C7.72 11.54 8.28 12.53 7.15 13.66C5.88 14.93 4.18 14.65 2.77 13.23C1.35 11.82 1.07 10.12 2.34 8.85C3.47 7.72 4.46 8.28 4.96 7.79C5.38 7.36 5.24 6.66 5.81 6.09C6.73 5.17 8.14 5.31 9.41 6.59Z", low: true, joined: true },
  { part: "neck", as: "line", d: "M13.13 2.87l-6.19 6.19" },
  { part: "tail", as: "line", d: "M5.17 10.83l-.88 .88", cut: true },
  { part: "bow", as: "line", d: "M9 13.75L14.25 8.5", stone: true },
]

/* The bow is drawn across. */
const motion: IconMotion = {
  body: settle(0.3),
  neck: settle(0.2),
  tail: settle(0.3),
  bow: nudge(-1, 1),
}

function ViolinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ViolinIcon }
