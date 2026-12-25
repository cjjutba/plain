import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M13.9 5.25A6.5 6.5 0 1 0 8.6 14.45 4 4 0 0 1 14.45 8.6 6.5 6.5 0 0 0 13.9 5.25Z", low: true },
  { part: "mark", as: "body", d: "M11.55 9.6c-.45 1.6.9 3.1 2.6 2.7.3-.05.5.2.4.45A2.6 2.6 0 1 1 11.1 9.3c.3-.1.5.05.45.3Z", stone: true },
]

/* It dozes off. */
const motion: IconMotion = {
  face: settle(0.3),
  mark: swing(-14, "12px 12px"),
}

function StatusAwayIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StatusAwayIcon }
