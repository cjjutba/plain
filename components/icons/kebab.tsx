import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stick", as: "line", d: "M12.95 3.05l-9.9 9.9" },
  { part: "bits", as: "body", d: "M10.59 3.69l1.72 1.72c.36 .36 .36 .79 0 1.14l-.38 .38c-.36 .36 -.79 .36 -1.14 0l-1.72 -1.72c-.36 -.36 -.36 -.79 0 -1.14l.38 -.38c.36 -.36 .79 -.36 1.14 0Z", over: true },
  { part: "mid", as: "body", d: "M8.03 5.94l2.03 2.03c.36 .36 .36 .79 0 1.14l-.38 .38c-.36 .36 -.79 .36 -1.14 0l-2.03 -2.03c-.36 -.36 -.36 -.79 0 -1.14l.38 -.38c.36 -.36 .79 -.36 1.14 0Z", over: true, stone: true },
  { part: "bits", as: "body", d: "M5.78 8.5l1.72 1.72c.36 .36 .36 .79 0 1.14l-.38 .38c-.36 .36 -.79 .36 -1.14 0l-1.72 -1.72c-.36 -.36 -.36 -.79 0 -1.14l.38 -.38c.36 -.36 .79 -.36 1.14 0Z", over: true },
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
