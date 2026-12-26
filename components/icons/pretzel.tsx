import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pretzel", as: "line", d: "M4.5 13.5l5.9-6.1c1.1-1.15 1.35-2 1.35-2.7 0-1.4-.95-2.2-2.1-2.2-.75 0-1.25.35-1.65 1-.4-.65-.9-1-1.65-1C5.2 2.5 4.25 3.3 4.25 4.7c0 .7.25 1.55 1.35 2.7l5.9 6.1", joined: true },
  { part: "arms", as: "line", d: "M5 2.9C2.9 3.2 1.5 4.8 1.5 7.1c0 2.7 2.2 4.9 6.5 4.9s6.5-2.2 6.5-4.9c0-2.3-1.4-3.9-3.5-4.2", stone: true },
]

/* It is given a twist. */
const motion: IconMotion = {
  pretzel: swing(6),
  arms: swing(6),
}

function PretzelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PretzelIcon }
