import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.25 9.5h.6c.41 0 .75 .34 .75 .75v3.5c0 .41-.34 .75-.75 .75h-.6c-.41 0-.75-.34-.75-.75v-3.5c0-.41 .34-.75 .75-.75Z", low: true },
  { part: "two", as: "body", d: "M5.88 6h.6c.41 0 .75 .34 .75 .75v3c0 .41-.34 .75-.75 .75h-.6c-.41 0-.75-.34-.75-.75v-3c0-.41 .34-.75 .75-.75Z", low: true },
  { part: "three", as: "body", d: "M9.52 3.5h.6c.41 0 .75 .34 .75 .75v2c0 .41-.34 .75-.75 .75h-.6c-.41 0-.75-.34-.75-.75v-2c0-.41 .34-.75 .75-.75Z", low: true },
  { part: "four", as: "body", d: "M13.15 1.5h.6c.41 0 .75 .34 .75 .75v11.5c0 .41-.34 .75-.75 .75h-.6c-.41 0-.75-.34-.75-.75v-11.5c0-.41 .34-.75 .75-.75Z", stone: true },
]

/* It goes up, step by step. */
const motion: IconMotion = {
  one: nudge(0, -0.5),
  two: nudge(0, -0.7, { delay: 60 }),
  three: nudge(0, -0.9, { delay: 120 }),
  four: stretchY(0.7, "13.45px 14.5px", { delay: 180 }),
}

function WaterfallChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WaterfallChartIcon }
