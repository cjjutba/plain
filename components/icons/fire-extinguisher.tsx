import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hose", as: "line", d: "M7.5 3.25H5.75C3.9 3.25 3 4.2 3 6v2.25", stone: true },
  { part: "top", as: "line", d: "M8.5 5V1.5M8.5 3.25l4-1.5M8.5 3.25h3.75" },
  { part: "bottle", as: "body", d: "M8.5 5c2 0 3.25 1.15 3.25 3v4.5c0 1.35-.65 2-2 2h-2.5c-1.35 0-2-.65-2-2V8c0-1.85 1.25-3 3.25-3Z", low: true, joined: true },
  { part: "label", as: "line", d: "M5.5 8.75h6M5.5 11.5h6", cut: true },
]

/* A short burst. */
const motion: IconMotion = {
  hose: swing(9, "7.5px 3.25px"),
  top: settle(0.6),
  bottle: settle(0.2),
  label: settle(0.2),
}

function FireExtinguisherIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FireExtinguisherIcon }
