import { Icon, pop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M13.9 5.25A6.5 6.5 0 1 0 8.6 14.45 4 4 0 0 1 14.45 8.6 6.5 6.5 0 0 0 13.9 5.25Z", low: true },
  { part: "mark", as: "body", d: "M14.5 12a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true },
  { part: "bar", as: "line", d: "M11 12h2", cut: true },
]

/* Please do not disturb. */
const motion: IconMotion = {
  face: settle(0.3),
  mark: pop(0.8, "12px 12px"),
  bar: stretch(0.4, "12px 12px"),
}

function StatusBusyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StatusBusyIcon }
