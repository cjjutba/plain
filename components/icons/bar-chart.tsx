import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.5 8.5h1c.62 0 1 .38 1 1v4c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-4c0-.62 .38-1 1-1Z", low: true },
  { part: "two", as: "body", d: "M7.5 1.5h1c.62 0 1 .38 1 1v11c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-11c0-.62 .38-1 1-1Z", low: true },
  { part: "three", as: "body", d: "M12.5 5.5h1c.62 0 1 .38 1 1v7c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-7c0-.62 .38-1 1-1Z", stone: true },
]

/* The bars sink and grow back from the ground, one after the other. */
const motion: IconMotion = {
  one: stretchY(0.5, "3px 14px"),
  two: stretchY(0.5, "8px 14px", { delay: 60 }),
  three: stretchY(0.5, "13px 14px", { delay: 120 }),
}

function BarChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BarChartIcon }
