import { Icon, draw, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bars", as: "body", d: "M2.4 9.5h1.2c.56 0 .9 .34 .9 .9v3.2c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-3.2c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "bars", as: "body", d: "M7.4 7.5h1.2c.56 0 .9 .34 .9 .9v5.2c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-5.2c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "bars", as: "body", d: "M12.4 8.75h1.2c.56 0 .9 .34 .9 .9v3.95c0 .56-.34 .9-.9 .9h-1.2c-.56 0-.9-.34-.9-.9v-3.95c0-.56 .34-.9 .9-.9Z", low: true },
  { part: "mark", as: "line", d: "M2.5 6.25L6.6 3.4c.5-.35 1-.35 1.45 0l1.9 1.45c.45.35.9.35 1.35 0L14 2.5", stone: true },
]

/* The line follows the bars. */
const motion: IconMotion = {
  bars: stretchY(0.7, "8px 14.5px"),
  mark: draw({ delay: 80 }),
}

function ComboChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ComboChartIcon }
