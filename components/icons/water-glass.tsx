import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M3.6 1.5h8.8c.65 0 .95.35.9 1l-.85 9.9c-.15 1.35-.95 2.1-2.3 2.1h-4.3c-1.35 0-2.15-.75-2.3-2.1L2.7 2.5c-.05-.65.25-1 .9-1Z", low: true, joined: true },
  { part: "water", as: "line", d: "M3.2 6.75c1.6-1.1 3.2-1.1 4.8 0s3.2 1.1 4.8 0", cut: true, stone: true },
]

/* The water settles. */
const motion: IconMotion = {
  glass: settle(0.2),
  water: nudge(0, 0.8),
}

function WaterGlassIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WaterGlassIcon }
