import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "van", as: "body", d: "M4 3h7c1.15 0 1.85.5 2.2 1.55l1.1 3.4c.15.45.2.85.2 1.3V11c0 .65-.35 1-1 1h-11c-.65 0-1-.35-1-1V5.5C1.5 3.85 2.35 3 4 3Z", low: true },
  { part: "windows", as: "line", d: "M4 5.5h3v2.25H4ZM9.75 5.5h1.75l.75 2.25h-2.5Z", cut: true, stone: true },
  { part: "wheels", as: "body", d: "M6.25 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M12.75 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
]

/* It drives off. */
const motion: IconMotion = {
  van: nudge(1.1, 0),
  windows: nudge(1.1, 0),
  wheels: nudge(1.1, 0, { delay: 45 }),
}

function CamperVanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CamperVanIcon }
