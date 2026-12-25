import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3 8.4h.2c.84 0 1.4 .56 1.4 1.4v2.8c0 .88-.52 1.4-1.4 1.4h-.2c-.88 0-1.4-.52-1.4-1.4v-2.8c0-.84 .56-1.4 1.4-1.4Z" },
  { part: "two", as: "body", d: "M7.9 2h.2c.84 0 1.4 .56 1.4 1.4v9.2c0 .88-.52 1.4-1.4 1.4h-.2c-.88 0-1.4-.52-1.4-1.4v-9.2c0-.84 .56-1.4 1.4-1.4Z" },
  { part: "three", as: "body", d: "M12.8 5.6h.2c.84 0 1.4 .56 1.4 1.4v5.6c0 .88-.52 1.4-1.4 1.4h-.2c-.88 0-1.4-.52-1.4-1.4v-5.6c0-.84 .56-1.4 1.4-1.4Z", stone: true },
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
