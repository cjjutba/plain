import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wool", as: "body", d: "M9.99 2.7A2.3 2.3 0 0 1 12.8 5.51A2.3 2.3 0 0 1 12.8 9.49A2.3 2.3 0 0 1 9.99 12.3A2.3 2.3 0 0 1 6.01 12.3A2.3 2.3 0 0 1 3.2 9.49A2.3 2.3 0 0 1 3.2 5.51A2.3 2.3 0 0 1 6.01 2.7A2.3 2.3 0 0 1 9.99 2.7Z", low: true },
  { part: "face", as: "body", d: "M8 5.75C9.9 5.75 11 6.9 11 8.75C11 11.5 9.75 13.5 8 13.5C6.25 13.5 5 11.5 5 8.75C5 6.9 6.1 5.75 8 5.75Z", over: true, stone: true },
  { part: "eyes", as: "line", d: "M6.9 9v.3M9.1 9v.3", cut: true },
]

/* The sheep nods. */
const motion: IconMotion = {
  wool: settle(0.4),
  face: settle(0.7),
  eyes: settle(0.7),
}

function SheepIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SheepIcon }
