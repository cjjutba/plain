import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cabin", as: "line", d: "M4 7.4V5c0-.65.35-1 1-1h6c.65 0 1 .35 1 1v2.4M6.75 4V1.5h2.5V4" },
  { part: "hull", as: "body", d: "M2.04 9.33C1.83 8.82 2.02 8.39 2.55 8.22L7.24 6.65C7.71 6.5 8.29 6.5 8.76 6.65L13.45 8.22C13.98 8.39 14.17 8.82 13.96 9.33L13.28 10.96C12.95 11.76 12.22 12.25 11.35 12.25L4.65 12.25C3.78 12.25 3.05 11.76 2.72 10.96Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M8 6.75v5.25", cut: true },
  { part: "sea", as: "line", d: "M1.5 14.5c1.1 0 1.1-.6 2.2-.6s1.1.6 2.15.6S6.95 13.9 8 13.9s1.1.6 2.15.6 1.1-.6 2.15-.6 1.1.6 2.2.6", stone: true },
]

/* It rises and falls on the sea. */
const motion: IconMotion = {
  cabin: nudge(0, -0.7),
  hull: nudge(0, -0.7),
  seam: nudge(0, -0.7),
  sea: nudge(0.8, 0),
}

function ShipIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShipIcon }
