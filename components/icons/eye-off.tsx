import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lid", as: "line", d: "M1.75 6.4c1.45 2.65 3.55 4 6.25 4s4.8-1.35 6.25-4" },
  { part: "lashes", as: "line", d: "M4 9.6l-1.15 1.9M8 10.6v2.3M12 9.6l1.15 1.9", stone: true },
]

/* The lid lifts for a peek, shuts again and the lashes land with it. */
const motion: IconMotion = {
  lid: stretchY(0.55, "8px 6.4px"),
  lashes: nudge(0, -1.4, { delay: 30 }),
}

function EyeOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EyeOffIcon }
