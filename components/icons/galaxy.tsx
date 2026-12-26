import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arms", as: "line", d: "M8 5.25c3.4-1.35 6.5.1 6.5 3.1 0 2.3-1.7 4.15-4.4 5.15M8 10.75c-3.4 1.35-6.5-.1-6.5-3.1C1.5 5.35 3.2 3.5 5.9 2.5" },
  { part: "core", as: "body", d: "M10 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true, stone: true },
  { part: "stars", as: "line", d: "M12.5 2.5h.1M3.4 13.5h.1" },
]

/* The arms spin. */
const motion: IconMotion = {
  arms: turn(180),
  core: pop(1.12),
  stars: turn(180),
}

function GalaxyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GalaxyIcon }
