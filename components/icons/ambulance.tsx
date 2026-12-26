import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "light", as: "line", d: "M4.25 1.75h2" },
  { part: "van", as: "body", d: "M3.5 3.75h4c1.24 0 2 .76 2 2v4.75c0 .93-.57 1.5-1.5 1.5h-5c-.93 0-1.5-.57-1.5-1.5v-4.75c0-1.24 .76-2 2-2Z", low: true },
  { part: "van", as: "body", d: "M9.5 6h1.6c.65 0 1.1.25 1.45.75l1.5 2.05c.3.4.45.8.45 1.3v.15c0 1.15-.6 1.75-1.75 1.75H9.5Z", over: true, low: true },
  { part: "cross", as: "line", d: "M5.5 5.6v2.8M4.1 7h2.8", cut: true, stone: true },
  { part: "wheels", as: "body", d: "M6.25 12a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true },
  { part: "wheels", as: "body", d: "M12.75 12a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true },
]

/* It hurries off with its light on. */
const driving = nudge(1.2, 0)
const motion: IconMotion = {
  light: [driving, stretch(0.45, "5.25px 1.75px")],
  van: driving,
  cross: driving,
  wheels: driving,
}

function AmbulanceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AmbulanceIcon }
