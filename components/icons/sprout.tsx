import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 13.75V7.5" },
  { part: "left", as: "body", d: "M8 9.75C5 9.75 2.6 8.1 2.25 4.75 5.6 4.75 7.9 6.6 8 9.75Z", low: true },
  { part: "right", as: "body", d: "M8 7.5C8 4 10.1 1.75 13.9 1.6 14 5.4 11.7 7.5 8 7.5Z", stone: true },
  { part: "soil", as: "line", d: "M4 14.25h8" },
]

/* It shoots up from the soil. */
const motion: IconMotion = {
  stem: stretchY(0.8, "8px 14px"),
  left: nudge(0, -0.8),
  right: nudge(0, -0.8, { delay: 40 }),
  soil: settle(0.2),
}

function SproutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SproutIcon }
