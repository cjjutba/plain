import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "food", as: "body", d: "M4 7.5a4 3.25 0 0 1 8 0Z", joined: true, stone: true },
  { part: "bowl", as: "body", d: "M3.6 7.5h8.8c.5 0 .8.25.95.75l1.1 3.9c.25.85-.1 1.35-1 1.35H2.55c-.9 0-1.25-.5-1-1.35l1.1-3.9c.15-.5.45-.75.95-.75Z", low: true },
  { part: "mark", as: "line", d: "M6.6 10.5h2.8", cut: true },
]

/* Dinner is ready. */
const resting = settle(0.3)
const motion: IconMotion = {
  food: [resting, stretchY(1.2, "8px 7.5px")],
  bowl: resting,
  mark: resting,
}

function PetBowlIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PetBowlIcon }
