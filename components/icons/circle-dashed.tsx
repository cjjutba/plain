import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dashes", as: "line", d: "M6.5 1.9a6.3 6.3 0 0 1 3 0M12.4 3.6a6.3 6.3 0 0 1 1.5 2.6M13.9 9.8a6.3 6.3 0 0 1-1.5 2.6M9.5 14.1a6.3 6.3 0 0 1-3 0M3.6 12.4a6.3 6.3 0 0 1-1.5-2.6" },
  { part: "dashes", as: "line", d: "M2.1 6.2a6.3 6.3 0 0 1 1.5-2.6", stone: true },
]

/* The dashes spin once round and rock into place. */
const motion: IconMotion = {
  dashes: turn(360, "8px 8px", { duration: 850 }),
}

function CircleDashedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleDashedIcon }
