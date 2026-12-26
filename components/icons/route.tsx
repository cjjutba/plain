import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "start", as: "body", d: "M5.25 12.25a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z" },
  { part: "path", as: "line", d: "M5.75 12.25h5.1a2.1 2.1 0 0 0 0-4.25h-5.7a2.1 2.1 0 0 1 0-4.25h5.1" },
  { part: "end", as: "body", d: "M14.25 3.75a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", stone: true },
]

/* The way is drawn from one point to the other. */
const motion: IconMotion = {
  start: pop(0.85, "3.5px 12.25px"),
  path: draw(),
  end: pop(1.25, "12.5px 3.75px", { delay: 340 }),
}

function RouteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RouteIcon }
