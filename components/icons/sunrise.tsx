import { Icon, nudge, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sun", as: "body", d: "M4.5 11.75a3.5 3.5 0 0 1 7 0Z", low: true },
  { part: "rays", as: "line", d: "M1.5 11.75h.75M13.75 11.75h.75M3.4 7.15l.55.55M12.6 7.15l-.55.55" },
  { part: "sea", as: "line", d: "M3.5 14.25h9" },
  { part: "arrow", as: "line", d: "M8 6V1.75", stone: true },
  { part: "arrow", as: "line", d: "M6.1 3.15L7.55 1.7Q8 1.09 8.45 1.7L9.9 3.15", stone: true },
]

/* The sun comes up. */
const motion: IconMotion = {
  sun: nudge(0, -0.5),
  rays: pop(1.1, "8px 11.75px"),
  sea: stretch(0.7, "8px 14.25px"),
  arrow: nudge(0, -0.8),
}

function SunriseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SunriseIcon }
