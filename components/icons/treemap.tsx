import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "big", as: "body", d: "M3.75 1.5h3.65c.37 0 .6 .23 .6 .6v11.8c0 .37-.23 .6-.6 .6h-3.65c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "body", d: "M10.35 1.5h1.9c1.4 0 2.25 .86 2.25 2.25v4.15c0 .37-.23 .6-.6 .6h-3.55c-.37 0-.6-.23-.6-.6v-5.8c0-.37 .23-.6 .6-.6Z", stone: true },
  { part: "small", as: "body", d: "M10.35 9.75h3.55c.37 0 .6 .23 .6 .6v1.9c0 1.4-.85 2.25-2.25 2.25h-1.9c-.37 0-.6-.23-.6-.6v-3.55c0-.37 .23-.6 .6-.6Z", low: true },
]

/* The blocks settle. */
const motion: IconMotion = {
  big: nudge(-0.5, 0),
  mark: nudge(0.5, -0.5),
  small: nudge(0.5, 0.5),
}

function TreemapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TreemapIcon }
