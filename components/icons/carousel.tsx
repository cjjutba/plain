import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "slide", as: "body", d: "M5.75 3h4.5c1.09 0 1.75 .67 1.75 1.75v4.5c0 1.09-.66 1.75-1.75 1.75h-4.5c-1.08 0-1.75-.66-1.75-1.75v-4.5c0-1.08 .67-1.75 1.75-1.75Z", stone: true },
  { part: "sides", as: "line", d: "M1.5 4.5v5M14.5 4.5v5" },
  { part: "dots", as: "line", d: "M5.5 13.75h.1M8 13.75h.1M10.4 13.75h.1" },
]

/* It moves on to the next. */
const motion: IconMotion = {
  slide: nudge(-1, 0),
  sides: nudge(-0.6, 0),
  dots: settle(0.2),
}

function CarouselIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CarouselIcon }
