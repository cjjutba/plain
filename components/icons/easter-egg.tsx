import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "egg", as: "body", d: "M8 1.5C10.75 1.5 13 5.5 13 9C13 12.4 10.9 14.5 8 14.5C5.1 14.5 3 12.4 3 9C3 5.5 5.25 1.5 8 1.5Z", low: true, joined: true },
  { part: "zigzag", as: "line", d: "M3.25 9.5l1.6-1.5 1.6 1.5L8 8l1.55 1.5L11.15 8l1.6 1.5", cut: true },
  { part: "dots", as: "line", d: "M6.5 5.25h.1M9.4 5.25h.1M6.5 12h.1M9.4 12h.1", cut: true, stone: true },
]

/* It wobbles. */
const motion: IconMotion = {
  egg: jiggle(8, "8px 14.5px"),
  zigzag: jiggle(8, "8px 14.5px"),
  dots: jiggle(8, "8px 14.5px"),
}

function EasterEggIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EasterEggIcon }
