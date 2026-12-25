import { Icon, flip, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ribbons", as: "body", d: "M4.25 1.5h7.5l-2 4.75h-3.5Z", low: true },
  { part: "disc", as: "body", d: "M12.5 10a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z", over: true, low: true },
  { part: "mark", as: "line", d: "M7 8.75l1.25-.9v4.3", cut: true, stone: true },
]

/* It wins. */
const motion: IconMotion = {
  ribbons: settle(0.3),
  disc: flip(),
  mark: flip(),
}

function FirstPlaceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FirstPlaceIcon }
