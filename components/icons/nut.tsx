import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "nut", as: "body", d: "M6.61 1.7C7.47 1.2 8.53 1.2 9.39 1.7L12.81 3.65C13.67 4.15 14.2 5.06 14.2 6.05L14.2 9.95C14.2 10.94 13.67 11.85 12.81 12.35L9.39 14.3C8.53 14.8 7.47 14.8 6.61 14.3L3.19 12.35C2.33 11.85 1.8 10.94 1.8 9.95L1.8 6.05C1.8 5.06 2.33 4.15 3.19 3.65Z", low: true },
  { part: "hole", as: "body", d: "M10.5 8a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", cut: true, stone: true },
]

/* It is screwed on. */
const motion: IconMotion = {
  nut: turn(180),
  hole: settle(0.1),
}

function NutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NutIcon }
