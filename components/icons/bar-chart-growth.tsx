import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bars", as: "body", d: "M2.4 11h1.2c.56 0 .9 .34 .9 .9v1.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-1.7c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "bars", as: "body", d: "M7.4 9h1.2c.56 0 .9 .34 .9 .9v3.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-3.7c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "bars", as: "body", d: "M12.4 7h1.2c.56 0 .9 .34 .9 .9v5.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-5.7c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "arrow", as: "line", d: "M1.75 7.5L11 2.25M8 1.75h3.5v3.4", stone: true },
]

/* It keeps growing. */
const motion: IconMotion = {
  bars: stretchY(0.6, "8px 14.5px"),
  arrow: nudge(0.9, -0.6),
}

function BarChartGrowthIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BarChartGrowthIcon }
