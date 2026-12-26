import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "slice", as: "body", d: "M1.5 4.5h13C14.5 9.9 12.2 13.5 8 13.5S1.5 9.9 1.5 4.5Z", low: true, joined: true },
  { part: "rind", as: "line", d: "M4.1 4.75c.2 3.8 1.4 6.1 3.9 6.1s3.7-2.3 3.9-6.1", cut: true },
  { part: "seeds", as: "line", d: "M6.6 6.5h.1M9.3 6.5h.1M8 8.5h.1", cut: true, stone: true },
]

/* The slice rocks. */
const motion: IconMotion = {
  slice: swing(8, "8px 13px"),
  rind: swing(8, "8px 13px"),
  seeds: swing(8, "8px 13px"),
}

function WatermelonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WatermelonIcon }
