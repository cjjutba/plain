import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stick", as: "line", d: "M12.95 3.05l-9.9 9.9" },
  { part: "bits", as: "body", d: "M10.58 3.51l1.91 1.91c.4 .4 .4 .88 0 1.27l-.42 .42c-.4 .4-.88 .4-1.27 0l-1.91-1.91c-.4-.4-.4-.88 0-1.27l.42-.42c.4-.4 .88-.4 1.27 0Z", over: true },
  { part: "mid", as: "body", d: "M8 5.74l2.26 2.26c.4 .4 .4 .88 0 1.27l-.42 .42c-.4 .4-.88 .4-1.27 0l-2.26-2.26c-.4-.4-.4-.88 0-1.27l.42-.42c.4-.4 .88-.4 1.27 0Z", over: true, stone: true },
  { part: "bits", as: "body", d: "M5.77 8.32l1.91 1.91c.4 .4 .4 .88 0 1.27l-.42 .42c-.4 .4-.88 .4-1.27 0l-1.91-1.91c-.4-.4-.4-.88 0-1.27l.42-.42c.4-.4 .88-.4 1.27 0Z", over: true },
]

/* It turns over the fire. */
const motion: IconMotion = {
  stick: swing(7),
  bits: swing(7),
  mid: swing(7),
}

function KebabIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KebabIcon }
