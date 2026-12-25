import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "moon", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "one", as: "line", d: "M7.4 6.25a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", cut: true, stone: true },
  { part: "two", as: "line", d: "M11.4 9.4a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true },
  { part: "two", as: "line", d: "M6.25 11.25h.1M10.4 5h.1", cut: true },
]

/* It glows. */
const motion: IconMotion = {
  moon: settle(0.3),
  one: pop(1.12, "6px 6.25px"),
  two: pop(1.12, "10px 9px"),
}

function FullMoonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FullMoonIcon }
