import { Icon, stretchY, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M2.75 5.25C3 2.9 5 1.5 8 1.5s5 1.4 5.25 3.75", stone: true },
  { part: "bucket", as: "body", d: "M2.5 5.5h11l-1.05 6.9c-.2 1.4-1 2.1-2.4 2.1h-4.1c-1.4 0-2.2-.7-2.4-2.1Z", low: true },
  { part: "water", as: "line", d: "M3.25 8.5c.8.65 1.55.65 2.35 0s1.6-.65 2.4 0 1.6.65 2.4 0 1.55-.65 2.35 0", cut: true },
]

/* The water slops from side to side. */
const motion: IconMotion = {
  handle: stretchY(0.8, "8px 5.25px"),
  bucket: swing(5, "8px 14.5px"),
  water: swing(-5, "8px 8.5px"),
}

function BucketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BucketIcon }
