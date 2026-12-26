import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "film", as: "body", d: "M4.5 1.5h7c1.86 0 3 1.14 3 3v7c0 1.86-1.14 3-3 3h-7c-1.86 0-3-1.14-3-3v-7c0-1.86 1.14-3 3-3Z", low: true },
  { part: "spine", as: "line", d: "M8 3.75v8.5", cut: true },
  { part: "ribs", as: "line", d: "M4.75 7c0-1.25 1.4-1.75 3.25-1.75S11.25 5.75 11.25 7M4.75 10c0-1.25 1.4-1.75 3.25-1.75s3.25.5 3.25 1.75", cut: true, joined: true, stone: true },
]

/* The ribs show up. */
const motion: IconMotion = {
  film: settle(0.3),
  spine: settle(0.3),
  ribs: stretch(0.8),
}

function XRayIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { XRayIcon }
