import { Icon, settle, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 9.5V6.25" },
  { part: "left", as: "body", d: "M8 8C5.3 8 3.5 6.5 3.25 3.75 6.1 3.8 7.9 5.3 8 8Z", joined: true, stone: true },
  { part: "right", as: "body", d: "M8 6.25C8 3.4 9.75 1.6 13 1.5c.05 3.1-1.75 4.8-5 4.75Z", joined: true, stone: true },
  { part: "pot", as: "body", d: "M3.75 9.5h8.5l-.7 3.2c-.25 1.2-1 1.8-2.25 1.8H6.7c-1.25 0-2-.6-2.25-1.8Z", low: true, joined: true },
]

/* The leaves sway in the pot. */
const swaying = swing(5, "8px 9.5px")
const motion: IconMotion = {
  stem: swaying,
  left: [swaying, trail(swaying, 5, "8px 8px")],
  right: [swaying, trail(swaying, 7, "8px 6.25px")],
  pot: settle(0.1),
}

function PlantIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlantIcon }
