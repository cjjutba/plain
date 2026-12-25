import { Icon, drift, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "level", as: "body", d: "M2.75 5h10.5c.93 0 1.5 .57 1.5 1.5v3c0 .93-.57 1.5-1.5 1.5h-10.5c-.93 0-1.5-.57-1.5-1.5v-3c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "window", as: "body", d: "M6.15 6.5h3.7c.87 0 1.4 .53 1.4 1.4v.2c0 .87-.53 1.4-1.4 1.4h-3.7c-.87 0-1.4-.53-1.4-1.4v-.2c0-.87 .53-1.4 1.4-1.4Z", cut: true, lined: true },
  { part: "bubble", as: "line", d: "M7.6 8h.8", cut: true, stone: true },
]

/* The bubble finds the middle. */
const motion: IconMotion = {
  level: swing(4),
  window: swing(4),
  bubble: drift(1.4),
}

function LevelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LevelIcon }
