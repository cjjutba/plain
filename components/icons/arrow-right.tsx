import { Icon, nudge, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M2 8h11.75" },
  { part: "head", as: "line", d: "M10 4L13.55 7.55Q14.16 8 13.55 8.45L10 12", joined: true, stone: true },
]

/* It draws back, darts the way it points and springs home. */
const darting = nudge(1.6, 0)
const motion: IconMotion = {
  shaft: [darting, stretch(0.88, "13.8px 8px")],
  head: [darting, stretchY(0.92, "13.8px 8px", { delay: 50 })],
}

function ArrowRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowRightIcon }
