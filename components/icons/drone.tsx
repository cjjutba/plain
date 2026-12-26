import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arms", as: "line", d: "M5.3 5.3l5.4 5.4M10.7 5.3l-5.4 5.4" },
  { part: "rotors", as: "body", d: "M6 3.75a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true, joined: true },
  { part: "rotors", as: "body", d: "M14.5 3.75a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true, joined: true },
  { part: "rotors", as: "body", d: "M6 12.25a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true, joined: true },
  { part: "rotors", as: "body", d: "M14.5 12.25a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", low: true, joined: true },
  { part: "body", as: "body", d: "M7.25 5.75h1.5c.93 0 1.5 .57 1.5 1.5v1.5c0 .93-.57 1.5-1.5 1.5h-1.5c-.93 0-1.5-.57-1.5-1.5v-1.5c0-.93 .57-1.5 1.5-1.5Z", over: true, stone: true },
]

/* It hovers. */
const motion: IconMotion = {
  arms: nudge(0, -0.8),
  rotors: nudge(0, -0.8),
  body: nudge(0, -0.8),
}

function DroneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DroneIcon }
