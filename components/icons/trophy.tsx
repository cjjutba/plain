import { Icon, hop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "line", d: "M4.5 3H3c-1 0-1.5.5-1.5 1.5C1.5 6.1 2.7 7 4.6 7M11.5 3H13c1 0 1.5.5 1.5 1.5 0 1.6-1.2 2.5-3.1 2.5", low: true },
  { part: "cup", as: "body", d: "M5.5 1.5h5c.65 0 1 .35 1 1V6a3.5 3.5 0 0 1-7 0V2.5c0-.65.35-1 1-1Z", joined: true },
  { part: "foot", as: "line", d: "M8 9.5v5M5 14.5h6", low: true, stone: true },
]

/* It is held up, and the cup swings a little. */
const raising = hop(1.1, "8px 14.5px")
const motion: IconMotion = {
  cup: [...raising, swing(5, "8px 9.5px")],
  ears: [...raising, swing(5, "8px 9.5px")],
  foot: raising,
}

function TrophyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrophyIcon }
