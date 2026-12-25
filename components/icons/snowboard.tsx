import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M12.51 1.39l.16 .11c1.47 1.03 1.74 2.56 .71 4.04l-5.85 8.36c-1.03 1.47-2.56 1.74-4.04 .71l-.16-.11c-1.47-1.03-1.74-2.56-.71-4.04l5.85-8.36c1.03-1.47 2.56-1.74 4.04-.71Z", low: true },
  { part: "bindings", as: "line", d: "M8.49 4.68l2.46 1.72M5.05 9.6l2.46 1.72", cut: true, stone: true },
]

/* It carves down the slope. */
const motion: IconMotion = {
  board: swing(8),
  bindings: swing(8),
}

function SnowboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SnowboardIcon }
