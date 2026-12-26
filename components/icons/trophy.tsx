import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "line", d: "M4.5 3H3c-1 0-1.5.5-1.5 1.5C1.5 6.1 2.7 7 4.6 7M11.5 3H13c1 0 1.5.5 1.5 1.5 0 1.6-1.2 2.5-3.1 2.5", low: true },
  { part: "cup", as: "body", d: "M5.5 1.5h5c.65 0 1 .35 1 1V6a3.5 3.5 0 0 1-7 0V2.5c0-.65.35-1 1-1Z" },
  { part: "foot", as: "line", d: "M8 9.5v5M5 14.5h6", low: true, stone: true },
]

/* The cup is raised and comes back down onto its foot. */
const motion: IconMotion = {
  cup: hop(1.3, "8px 10px"),
  ears: hop(1.3, "8px 10px"),
  foot: settle(0.35, { delay: 430 }),
}

function TrophyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrophyIcon }
