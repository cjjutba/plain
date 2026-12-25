import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "planet", as: "body", d: "M12.5 8a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z", low: true },
  { part: "ring", as: "line", d: "M11.9 3.6c1.75-.6 2.9-.6 3.2.1.6 1.3-2.1 4.05-6 6.05-4 2-7.6 2.6-8.2 1.3-.35-.7.3-1.75 1.65-2.9", over: true, stone: true },
]

/* The planet sinks a little, and its ring rocks. */
const motion: IconMotion = {
  planet: settle(0.3),
  ring: swing(9),
}

function PlanetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlanetIcon }
