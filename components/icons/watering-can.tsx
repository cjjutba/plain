import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M7 6.5c0-2.5 1.35-4 3.5-4s3.5 1.5 3.5 4v1.75c0 1.35-.6 2-1.75 2" },
  { part: "spout", as: "line", d: "M5.5 10.75L2.75 6.25M1.5 7l2.5-1.5", stone: true },
  { part: "can", as: "body", d: "M6.4 6.5h4.95c.56 0 .9 .34 .9 .9v4.6c0 1.24-.76 2-2 2h-2.75c-1.24 0-2-.76-2-2v-4.6c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "line", as: "line", d: "M5.75 9.25h6.25", cut: true },
]

/* It is tipped over the flowers. */
const motion: IconMotion = {
  handle: swing(-9, "11px 13px"),
  spout: swing(-9, "11px 13px"),
  can: swing(-9, "11px 13px"),
  line: swing(-9, "11px 13px"),
}

function WateringCanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WateringCanIcon }
