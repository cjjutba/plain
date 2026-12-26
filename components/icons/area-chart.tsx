import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 1.5v9.75c0 2.1 1.15 3.25 3.25 3.25h9.75", low: true },
  { part: "area", as: "body", d: "M4.5 8.75l2.1-2.6c.45-.55.95-.6 1.45-.1l1.05 1c.5.5 1 .45 1.45-.1l2.4-3.1c.4-.5 1.05-.3 1.05.35v5.9c0 1.15-.6 1.75-1.75 1.75h-6c-1.15 0-1.75-.6-1.75-1.75Z", stone: true },
]

/* The hill rises from the axis. */
const motion: IconMotion = {
  axis: settle(0.25, { delay: 260 }),
  area: stretchY(0.6, "8px 11.85px"),
}

function AreaChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AreaChartIcon }
