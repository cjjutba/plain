import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "line", d: "M4.4 3.5H3.1c-.85 0-1.35.5-1.35 1.35 0 1.95 1.2 3.2 3.1 3.4M11.6 3.5h1.3c.85 0 1.35.5 1.35 1.35 0 1.95-1.2 3.2-3.1 3.4" },
  { part: "cup", as: "body", d: "M5.6 1.75h4.8c.8 0 1.25.45 1.25 1.25v3.1c0 2.6-1.3 4-3.65 4S4.35 8.7 4.35 6.1V3c0-.8.45-1.25 1.25-1.25Z" },
  { part: "cup", as: "line", d: "M8 4.4v1.8", cut: true, stone: true },
  { part: "foot", as: "line", d: "M8 10.1v4M5.4 14.1h5.2" },
]

/* The cup is raised and comes back down onto its foot. */
const motion: IconMotion = {
  cup: hop(1.3, "8px 10px"),
  ears: hop(1.3, "8px 10px"),
}

function TrophyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrophyIcon }
