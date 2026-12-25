import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "up", as: "line", d: "M1.5 11.5h1.4c1.1 0 1.95-.45 2.6-1.35l3-4.3c.65-.9 1.5-1.35 2.6-1.35H14" },
  { part: "up", as: "line", d: "M12.15 2.25L13.95 4.05Q14.56 4.5 13.95 4.95L12.15 6.75" },
  { part: "down", as: "line", d: "M1.5 4.5h1.4c1.1 0 1.95.45 2.6 1.35l.4.55M8.1 9.6l.4.55c.65.9 1.5 1.35 2.6 1.35H14", stone: true },
  { part: "down", as: "line", d: "M12.15 9.25L13.95 11.05Q14.56 11.5 13.95 11.95L12.15 13.75", stone: true },
]

/* The two lines swap sides. */
const motion: IconMotion = {
  up: nudge(1.4, 0),
  down: nudge(1.4, 0, { delay: 70 }),
}

function ShuffleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShuffleIcon }
