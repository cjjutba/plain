import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "body", d: "M4 2h8c1.55 0 2.5 .95 2.5 2.5v7c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-7c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "bar", as: "line", d: "M1.75 5.25h12.5", cut: true },
  { part: "mark", as: "line", d: "M5 11.25V9.75M8 11.25V7.75M11 11.25V9", cut: true, stone: true },
]

/* The numbers come in. */
const motion: IconMotion = {
  window: settle(0.2),
  bar: settle(0.2),
  mark: stretchY(0.4, "8px 11.25px"),
}

function DashboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DashboardIcon }
