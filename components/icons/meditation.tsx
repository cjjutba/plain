import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M9.6 3.1a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", stone: true },
  { part: "body", as: "body", d: "M8 6.25C9.75 6.25 10.4 7.1 10.4 8.5L10.4 10.4C12.4 10.6 14 11.2 14 12.5C14 13.5 13.2 14 11.75 14L8 14L4.25 14C2.8 14 2 13.5 2 12.5C2 11.2 3.6 10.6 5.6 10.4L5.6 8.5C5.6 7.1 6.25 6.25 8 6.25Z", low: true },
  { part: "legs", as: "line", d: "M5.25 12.1c1.9-.3 3.6-.3 5.5 0", cut: true },
  { part: "arms", as: "line", d: "M4.4 7.25L2 10M11.6 7.25L14 10" },
]

/* A slow breath in and out. */
const motion: IconMotion = {
  head: nudge(0, -0.5),
  body: pop(1.04, "8px 14px"),
  legs: pop(1.04, "8px 14px"),
  arms: nudge(0, -0.4),
}

function MeditationIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MeditationIcon }
