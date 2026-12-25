import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M1.75 4.75v.1M1.75 8v.1M1.75 11.25v.1M14.25 4.75v.1M14.25 8v.1M14.25 11.25v.1M4.75 1.75h.1M8 1.75h.1M11.25 1.75h.1M4.75 14.25h.1M8 14.25h.1M11.25 14.25h.1M1.75 1.75h.1M14.25 1.75h.1M1.75 14.25h.1M14.25 14.25h.1" },
  { part: "inner", as: "line", d: "M8 4.75v.1M8 8h.1M8 11.25v.1M4.75 8h.1M11.25 8h.1", stone: true },
]

/* The lines are gone. */
const motion: IconMotion = {
  mark: pop(1.08),
  inner: settle(0.2),
}

function BorderNoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BorderNoneIcon }
