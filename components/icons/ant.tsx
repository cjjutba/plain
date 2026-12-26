import { Icon, nudge, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M6.6 6.5L3.5 5M9.4 6.5L12.5 5M6.4 7.5L2.75 8M9.6 7.5l3.65.5M6.7 8.4L3.5 11.5M9.3 8.4l3.2 3.1" },
  { part: "feelers", as: "line", d: "M7.1 2.1L6 .9M8.9 2.1L10 .9" },
  { part: "tail", as: "body", d: "M8 9C9.7 9 10.6 10.1 10.6 11.6C10.6 13.4 9.5 14.75 8 14.75C6.5 14.75 5.4 13.4 5.4 11.6C5.4 10.1 6.3 9 8 9Z", low: true, joined: true },
  { part: "middle", as: "body", d: "M9.4 7.25a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", joined: true },
  { part: "head", as: "body", d: "M9.75 3.6a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", joined: true, stone: true },
]

/* It marches on, and its feelers wiggle. */
const marching = nudge(0, -0.6)
const motion: IconMotion = {
  legs: stretchY(0.8, "8px 7.5px"),
  feelers: [marching, stretch(1.25, "8px 2.1px")],
  tail: marching,
  middle: marching,
  head: marching,
}

function AntIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AntIcon }
