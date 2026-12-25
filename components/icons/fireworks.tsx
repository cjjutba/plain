import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "burst", as: "line", d: "M8 5.25V2M8 10.75V14M5.25 8H2M10.75 8H14M6.05 6.05L3.75 3.75M9.95 6.05l2.3-2.3M6.05 9.95l-2.3 2.3M9.95 9.95l2.3 2.3" },
  { part: "core", as: "line", d: "M8 8h.1", stone: true },
]

/* They burst. */
const motion: IconMotion = {
  burst: pop(1.12),
  core: pop(1.5),
}

function FireworksIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FireworksIcon }
