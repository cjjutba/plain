import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cane", as: "body", d: "M4.25 6.25V5C4.25 2.9 5.75 1.5 8 1.5s3.75 1.4 3.75 3.5v8.25c0 .85-.4 1.25-1.25 1.25s-1.25-.4-1.25-1.25V5c0-.75-.45-1.25-1.25-1.25S6.75 4.25 6.75 5v1.25c0 .85-.4 1.25-1.25 1.25s-1.25-.4-1.25-1.25Z", low: true, joined: true },
  { part: "stripes", as: "line", d: "M9.5 8.4l2-1.1M9.5 11.4l2-1.1M8.6 3.75l1-1.9", cut: true, stone: true },
]

/* It sways. */
const motion: IconMotion = {
  cane: swing(7, "10.5px 14.5px"),
  stripes: swing(7, "10.5px 14.5px"),
}

function CandyCaneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CandyCaneIcon }
