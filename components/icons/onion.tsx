import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "onion", as: "body", d: "M8 1.5C8.5 3.6 9.6 4.4 11.2 5.25C13.2 6.3 14 7.5 14 9.2C14 11.9 11.4 13.5 8 13.5C4.6 13.5 2 11.9 2 9.2C2 7.5 2.8 6.3 4.8 5.25C6.4 4.4 7.5 3.6 8 1.5Z", low: true, joined: true },
  { part: "layers", as: "line", d: "M8 4.75c-1.9 2.6-1.9 5.4 0 8M8 4.75c1.9 2.6 1.9 5.4 0 8", cut: true, stone: true },
  { part: "root", as: "line", d: "M7 14.75h2" },
]

/* It rolls from side to side. */
const motion: IconMotion = {
  onion: swing(6, "8px 14px"),
  layers: swing(6, "8px 14px"),
  root: swing(6, "8px 14px"),
}

function OnionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OnionIcon }
