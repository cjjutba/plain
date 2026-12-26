import { Icon, hop, squash, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "door", as: "line", d: "M6.25 13.1V11c0-1.1.65-1.75 1.75-1.75s1.75.65 1.75 1.75V13.1", lined: true, stone: true },
  { part: "house", as: "body", d: "M8 1.85C8.5 1.85 8.95 2 9.35 2.35L12.45 5C13.15 5.6 13.5 6.3 13.5 7.2L13.5 11C13.5 12.65 12.65 13.5 11 13.5L8 13.5L5 13.5C3.35 13.5 2.5 12.65 2.5 11L2.5 7.2C2.5 6.3 2.85 5.6 3.55 5L6.65 2.35C7.05 2 7.5 1.85 8 1.85Z", low: true, joined: true },
  { part: "door", as: "body", d: "M6.25 13.5V11c0-1.1.65-1.75 1.75-1.75s1.75.65 1.75 1.75v2.5Z", cut: true, filled: true, stone: true },
]

/* The house ducks, jumps and lands with its weight, and the door gives a moment later. It stands on the floor all the time. */
const jumping = hop(1.5, "8px 14px")
const motion: IconMotion = {
  house: jumping,
  door: [...jumping, squash(0.1, "8px 13.5px", { delay: 60 })],
}

function HomeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HomeIcon }
