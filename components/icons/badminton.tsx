import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "feathers", as: "body", d: "M9.14 .8l-3.1 7.19l2.3 1.93l6.54-4.3C14.08 5.27 13.58 4.85 13.25 3.92C12.16 3.66 11.55 3.15 11.11 2.12C10.13 1.96 9.64 1.54 9.14 .8Z", low: true, joined: true },
  { part: "ribs", as: "line", d: "M7.77 4.54l3.68 3.09M11.79 3.48l-4.5 5.36", cut: true },
  { part: "cork", as: "body", d: "M5.59 7.61l3.22 2.7l-1.03 1.23c-.9 1.07-1.96 1.16-2.99 .3s-1.13-1.92-.23-3Z", joined: true, stone: true },
]

/* It flies over the net. */
const motion: IconMotion = {
  feathers: nudge(-0.8, 0.8),
  ribs: nudge(-0.8, 0.8),
  cork: nudge(-0.8, 0.8),
}

function BadmintonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BadmintonIcon }
