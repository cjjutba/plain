import { Icon, pop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lamp", as: "body", d: "M4.5 11.5V9a3.5 3.5 0 0 1 7 0v2.5Z" },
  { part: "glint", as: "line", d: "M6.75 9c0-.75.5-1.25 1.25-1.25", cut: true },
  { part: "base", as: "line", d: "M3 14h10", low: true },
  { part: "rays", as: "line", d: "M8 1.5v1.75M2.6 3.6l1.2 1.2M13.4 3.6l-1.2 1.2", stone: true },
]

/* The light flashes over its base. */
const motion: IconMotion = {
  lamp: pop(1.05, "8px 11.5px"),
  glint: swing(20, "8px 9px"),
  base: settle(0.3),
  rays: pop(1.25, "8px 9px"),
}

function SirenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SirenIcon }
