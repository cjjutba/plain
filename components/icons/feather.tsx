import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "feather", as: "body", d: "M13.2 2.8c1.75 1.75 1.75 4.3-.1 6.15l-3.35 3.3H3.75v-6l3.3-3.35c1.85-1.85 4.4-1.85 6.15-.1Z", low: true, joined: true },
  { part: "quill", as: "line", d: "M1.5 14.5l8.75-8.75M7.5 8.75h4.75", lined: true, stone: true },
  { part: "quill", as: "line", d: "M1.5 14.5l2.25-2.25", filled: true, stone: true },
  { part: "quill", as: "line", d: "M5 11l5.25-5.25M7.5 8.75h4.75", cut: true, filled: true, stone: true },
]

/* It floats down. */
const motion: IconMotion = {
  feather: swing(9, "2px 14px"),
  quill: swing(9, "2px 14px"),
}

function FeatherIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FeatherIcon }
