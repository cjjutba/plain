import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "badge", as: "body", d: "M5 3.5h6c1.55 0 2.5 .95 2.5 2.5v6c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-6c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "photo", as: "body", d: "M9.35 8.6a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", cut: true },
  { part: "name", as: "line", d: "M5.5 12h5", cut: true },
  { part: "clip", as: "body", d: "M7.35 1.25h1.3c.68 0 1.1 .42 1.1 1.1v1.8c0 .68-.42 1.1-1.1 1.1h-1.3c-.68 0-1.1-.42-1.1-1.1v-1.8c0-.68 .42-1.1 1.1-1.1Z", over: true, stone: true },
]

/* It swings on its clip. */
const motion: IconMotion = {
  clip: swing(5, "8px 1.5px"),
  badge: swing(5, "8px 1.5px"),
  photo: swing(5, "8px 1.5px"),
  name: swing(5, "8px 1.5px"),
}

function NameBadgeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NameBadgeIcon }
