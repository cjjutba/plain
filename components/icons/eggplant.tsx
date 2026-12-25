import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M9.2 4.4c2.6 1.2 3.6 3.3 2.7 5.75C11 12.7 8.7 14.5 5.9 14.5c-2.7 0-4.4-1.5-4.4-3.75 0-2.35 1.9-3 3.6-3.9 1.4-.75 2.2-1.6 2.9-2.8Z", low: true },
  { part: "shine", as: "line", d: "M4.1 10.6c0-.8.45-1.2 1.2-1.5", cut: true },
  { part: "cap", as: "body", d: "M12.9 1.5l-1.4 1.6c1 .85 1.5 1.9 1.4 3.4-1.1.3-2-.1-2.7-1-1.15.15-2.1-.25-2.7-1.2 1-1.2 2.15-1.7 3.4-1.4", over: true, stone: true },
]

/* It rocks on its round end. */
const motion: IconMotion = {
  body: swing(7, "6px 14px"),
  shine: swing(7, "6px 14px"),
  cap: swing(7, "6px 14px"),
}

function EggplantIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EggplantIcon }
