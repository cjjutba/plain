import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dome", as: "body", d: "M8 2.5C10.2 2.5 11.5 3.9 11.5 6.25L8 6.25L4.5 6.25C4.5 3.9 5.8 2.5 8 2.5Z", joined: true, stone: true },
  { part: "disc", as: "body", d: "M8 6.25L11.5 6.25C13.4 6.25 14.5 7 14.5 8.1C14.5 9.6 12 10.5 8 10.5C4 10.5 1.5 9.6 1.5 8.1C1.5 7 2.6 6.25 4.5 6.25L8 6.25Z", low: true },
  { part: "lights", as: "line", d: "M4.75 8.35h.1M8 8.6h.1M11.15 8.35h.1", cut: true },
  { part: "beam", as: "line", d: "M5.75 12.25L5 14.5M10.25 12.25l.75 2.25" },
]

/* It hovers. */
const motion: IconMotion = {
  dome: nudge(0, -0.9),
  disc: nudge(0, -0.9),
  lights: nudge(0, -0.9),
  beam: stretchY(0.6, "8px 12.25px"),
}

function UfoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UfoIcon }
