import { Icon, scribble, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "body", d: "M13.13 2.17l0 0c.55 .55 .54 1.22 0 1.77l-9.19 9.19c-.55 .55-1.22 .55-1.77 0l0 0c-.54-.54-.55-1.22 0-1.77l9.19-9.19c.54-.54 1.22-.54 1.77 0Z", low: true, joined: true },
  { part: "bristles", as: "line", d: "M12.6 4.82l1.24 1.24M11.18 6.23l1.24 1.24M9.77 7.65l1.24 1.24", stone: true },
]

/* It brushes back and forth. */
const motion: IconMotion = {
  handle: scribble(),
  bristles: scribble(),
}

function ToothbrushIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ToothbrushIcon }
