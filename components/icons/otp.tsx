import { Icon, blink, hop, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "boxes", as: "body", d: "M2.6 5h1.05c.68 0 1.1 .42 1.1 1.1v3.8c0 .68-.42 1.1-1.1 1.1h-1.05c-.68 0-1.1-.42-1.1-1.1v-3.8c0-.68 .42-1.1 1.1-1.1Z", low: true },
  { part: "boxes", as: "body", d: "M7.48 5h1.05c.68 0 1.1 .42 1.1 1.1v3.8c0 .68-.42 1.1-1.1 1.1h-1.05c-.68 0-1.1-.42-1.1-1.1v-3.8c0-.68 .42-1.1 1.1-1.1Z", low: true },
  { part: "mark", as: "body", d: "M12.35 5h1.05c.68 0 1.1 .42 1.1 1.1v3.8c0 .68-.42 1.1-1.1 1.1h-1.05c-.68 0-1.1-.42-1.1-1.1v-3.8c0-.68 .42-1.1 1.1-1.1Z", stone: true },
  { part: "text", as: "line", d: "M3.1 8v.1M8 8v.1", cut: true },
  { part: "caret", as: "line", d: "M12.9 7v2", cut: true },
]

/* The digits are typed. */
const motion: IconMotion = {
  boxes: settle(0.2),
  mark: pop(1.08, "12.75px 8px"),
  text: hop(0.6, "5.6px 8px"),
  caret: blink("12.75px 8px"),
}

function OtpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OtpIcon }
