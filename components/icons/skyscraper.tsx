import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tip", as: "line", d: "M8 1v2.25" },
  { part: "tower", as: "body", d: "M8 3.25L9.5 3.25C10.1 3.25 10.5 3.6 10.5 4.2L10.5 6.5L11.4 6.5C12.1 6.5 12.5 6.9 12.5 7.6L12.5 14.5L8 14.5L3.5 14.5L3.5 7.6C3.5 6.9 3.9 6.5 4.6 6.5L5.5 6.5L5.5 4.2C5.5 3.6 5.9 3.25 6.5 3.25L8 3.25Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M8 6v6M5.75 8.75V12M10.25 8.75V12", cut: true, stone: true },
]

/* It reaches up. */
const growing = stretchY(0.87, "8px 14.5px")
const motion: IconMotion = {
  tip: [growing, stretchY(1.3, "8px 3.25px", { delay: 60 })],
  tower: growing,
  lines: growing,
}

function SkyscraperIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SkyscraperIcon }
