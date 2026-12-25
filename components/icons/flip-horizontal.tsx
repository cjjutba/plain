import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M8 1.5v2M8 7v2M8 12.5v2" },
  { part: "left", as: "body", d: "M5.5 4v8c0 .5-.3.7-.75.45L2 11c-.35-.2-.5-.45-.5-.85v-4.3c0-.4.15-.65.5-.85l2.75-1.45c.45-.25.75-.05.75.45Z", low: true },
  { part: "right", as: "body", d: "M10.5 4v8c0 .5.3.7.75.45L14 11c.35-.2.5-.45.5-.85v-4.3c0-.4-.15-.65-.5-.85l-2.75-1.45c-.45-.25-.75-.05-.75.45Z", stone: true },
]

/* It turns over. */
const motion: IconMotion = {
  line: settle(0.1),
  left: stretch(0.8, "5.5px 8px"),
  right: stretch(0.8, "10.5px 8px"),
}

function FlipHorizontalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlipHorizontalIcon }
