import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M1.75 1.75h12.5", stone: true },
  { part: "dots", as: "line", d: "M1.75 4.95v.1M1.75 8v.1M1.75 11.25v.1M14.25 4.95v.1M14.25 8v.1M14.25 11.25v.1M4.75 14.25h.1M8 14.25h.1M11.25 14.25h.1M1.75 14.25h.1M14.25 14.25h.1M8 4.95v.1M8 8h.1M8 11.25v.1M4.75 8h.1M11.25 8h.1" },
]

/* The line is drawn. */
const motion: IconMotion = {
  mark: stretch(0.5),
  dots: settle(0.2),
}

function BorderTopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BorderTopIcon }
