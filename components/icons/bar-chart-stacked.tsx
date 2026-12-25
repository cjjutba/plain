import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "low", as: "body", d: "M2.4 9h1.2c.56 0 .9 .34 .9 .9v3.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-3.7c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "high", as: "body", d: "M2.4 5.5h1.2c.56 0 .9 .34 .9 .9v.2c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-.2c0-.56 .34-.9 .9-.9Z", stone: true },
  { part: "low", as: "body", d: "M7.4 7h1.2c.56 0 .9 .34 .9 .9v5.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-5.7c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "high", as: "body", d: "M7.4 1.5h1.2c.56 0 .9 .34 .9 .9v2.2c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-2.2c0-.56 .34-.9 .9-.9Z", stone: true },
  { part: "low", as: "body", d: "M12.4 10.5h1.2c.56 0 .9 .34 .9 .9v2.2c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-2.2c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "high", as: "body", d: "M12.4 3.5h1.2c.56 0 .9 .34 .9 .9v3.7c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-3.7c0-.56 .34-.9 .9-.9Z", stone: true },
]

/* The parts stack up. */
const motion: IconMotion = {
  low: settle(0.4),
  high: nudge(0, -0.9),
}

function BarChartStackedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BarChartStackedIcon }
