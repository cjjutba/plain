import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "line", d: "M4 11.5c-1.65 0-2.5-.85-2.5-2.5V5c0-1.65.85-2.5 2.5-2.5h8c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5", low: true },
  { part: "mark", as: "body", d: "M7.42 9.56C7.78 9.06 8.22 9.06 8.58 9.56L11.17 13.19C11.53 13.69 11.37 14 10.75 14L5.25 14C4.63 14 4.47 13.69 4.83 13.19Z", stone: true },
]

/* It goes up on the big screen. */
const motion: IconMotion = {
  screen: settle(0.2),
  mark: nudge(0, -0.9),
}

function ScreenMirrorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScreenMirrorIcon }
