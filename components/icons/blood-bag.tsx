import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hook", as: "line", d: "M6.75 1.5h2.5" },
  { part: "bag", as: "body", d: "M6 1.5h4c1.55 0 2.5 .95 2.5 2.5v4.75c0 1.55-.95 2.5-2.5 2.5h-4c-1.55 0-2.5-.95-2.5-2.5v-4.75c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "drop", as: "body", d: "M8 3.75C9.2 5 9.9 5.95 9.9 6.85C9.9 7.95 9.1 8.75 8 8.75C6.9 8.75 6.1 7.95 6.1 6.85C6.1 5.95 6.8 5 8 3.75Z", cut: true, stone: true },
  { part: "tubes", as: "line", d: "M6.25 11.25v3.25M9.75 11.25v1.25" },
]

/* A drop runs down the tube. */
const motion: IconMotion = {
  hook: settle(0.2),
  bag: settle(0.3),
  drop: nudge(0, 0.7),
  tubes: stretchY(1.12, "8px 11.25px"),
}

function BloodBagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BloodBagIcon }
