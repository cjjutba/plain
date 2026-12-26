import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cells", as: "body", d: "M2.55 1.62h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", low: true },
  { part: "cells", as: "body", d: "M7.3 6.37h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", low: true },
  { part: "cells", as: "body", d: "M12.05 1.62h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", low: true },
  { part: "cells", as: "body", d: "M2.55 11.12h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", low: true },
  { part: "cells", as: "body", d: "M7.3 11.12h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", low: true },
  { part: "cells", as: "body", d: "M12.05 6.37h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", low: true },
  { part: "one", as: "body", d: "M7.3 1.62h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", stone: true },
  { part: "two", as: "body", d: "M2.55 6.37h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", stone: true },
  { part: "three", as: "body", d: "M12.05 11.12h1.4c.58 0 .93 .35 .93 .93v1.4c0 .58 -.35 .93 -.93 .93h-1.4c-.58 0 -.93 -.35 -.93 -.93v-1.4c0 -.58 .35 -.93 .93 -.93Z", stone: true },
]

/* The cells light up, one after the other. */
const motion: IconMotion = {
  one: pop(0.6, "8px 3.25px"),
  two: pop(0.6, "3.25px 8px", { delay: 100 }),
  three: pop(0.6, "12.75px 12.75px", { delay: 200 }),
}

function HeatmapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeatmapIcon }
