import { Icon, pop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M4.5 7h2.25M9.25 7h2.25", cut: true },
  { part: "mouth", as: "line", d: "M9 10.75a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
]

/* It yawns. */
const motion: IconMotion = {
  face: settle(0.3),
  eyes: stretch(0.85, "8px 7px"),
  mouth: pop(1.4, "8px 10.75px"),
}

function SleepyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SleepyIcon }
