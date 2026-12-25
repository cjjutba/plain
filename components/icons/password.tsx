import { Icon, blink, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "field", as: "body", d: "M3.5 4.5h9c1.24 0 2 .76 2 2v3c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-3c0-1.24 .76-2 2-2Z", low: true },
  { part: "mark", as: "line", d: "M4.5 8h.1M7 8h.1M9.5 8h.1", cut: true, stone: true },
  { part: "caret", as: "line", d: "M12 6.75v2.5", cut: true },
]

/* The dots are typed. */
const motion: IconMotion = {
  field: settle(0.2),
  mark: hop(0.6, "7px 8px"),
  caret: blink("12px 8px"),
}

function PasswordIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PasswordIcon }
