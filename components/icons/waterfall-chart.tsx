import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M2.3 9.5h1.15c.5 0 .8 .3 .8 .8v3.4c0 .5-.3 .8-.8 .8h-1.15c-.5 0-.8-.3-.8-.8v-3.4c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "two", as: "body", d: "M5.8 6h1.15c.5 0 .8 .3 .8 .8v2.9c0 .5-.3 .8-.8 .8h-1.15c-.5 0-.8-.3-.8-.8v-2.9c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "three", as: "body", d: "M9.3 3.5h1.15c.5 0 .8 .3 .8 .8v1.9c0 .5-.3 .8-.8 .8h-1.15c-.5 0-.8-.3-.8-.8v-1.9c0-.5 .3-.8 .8-.8Z", low: true },
  { part: "four", as: "body", d: "M12.55 1.5h1.15c.5 0 .8 .3 .8 .8v11.4c0 .5-.3 .8-.8 .8h-1.15c-.5 0-.8-.3-.8-.8v-11.4c0-.5 .3-.8 .8-.8Z", stone: true },
]

/* It goes up, step by step. */
const motion: IconMotion = {
  one: nudge(0, -0.5),
  two: nudge(0, -0.7),
  three: nudge(0, -0.9),
  four: stretchY(0.6, "13px 14.5px", { delay: 120 }),
}

function WaterfallChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WaterfallChartIcon }
