import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.9 8.4h0c.78 0 1.3 .52 1.3 1.3v3c0 .82-.48 1.3-1.3 1.3h0c-.82 0-1.3-.48-1.3-1.3v-3c0-.78 .52-1.3 1.3-1.3Z" },
  { part: "two", as: "body", d: "M8 2h0c.78 0 1.3 .52 1.3 1.3v9.4c0 .82-.48 1.3-1.3 1.3h0c-.82 0-1.3-.48-1.3-1.3v-9.4c0-.78 .52-1.3 1.3-1.3Z" },
  { part: "three", as: "body", d: "M13.1 5.6h0c.78 0 1.3 .52 1.3 1.3v5.8c0 .82-.48 1.3-1.3 1.3h0c-.82 0-1.3-.48-1.3-1.3v-5.8c0-.78 .52-1.3 1.3-1.3Z", stone: true },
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
