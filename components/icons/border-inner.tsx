import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M8 1.75v12.5M1.75 8h12.5", stone: true },
  { part: "dots", as: "line", d: "M1.75 4.75v.1M1.75 11.25v.1M14.25 4.75v.1M14.25 11.25v.1M4.75 1.75h.1M11.25 1.75h.1M4.75 14.25h.1M11.25 14.25h.1M1.75 1.75h.1M14.25 1.75h.1M1.75 14.25h.1M14.25 14.25h.1" },
]

/* The cross is drawn. */
const motion: IconMotion = {
  mark: settle(0.5),
  dots: settle(0.2),
}

function BorderInnerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BorderInnerIcon }
