import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.5 1.5h7c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-7c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", low: true },
  { part: "two", as: "body", d: "M2.5 6.5h11c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-11c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", stone: true },
  { part: "three", as: "body", d: "M2.5 11.5h4c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-4c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", low: true },
]

/* The bars grow. */
const motion: IconMotion = {
  one: stretch(0.6, "1.5px 3px"),
  two: stretch(0.6, "1.5px 8px", { delay: 60 }),
  three: stretch(0.6, "1.5px 13px", { delay: 120 }),
}

function BarChartHorizontalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BarChartHorizontalIcon }
