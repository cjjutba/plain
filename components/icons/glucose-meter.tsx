import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "meter", as: "body", d: "M6.5 1.5h3c1.55 0 2.5 .95 2.5 2.5v5c0 1.55-.95 2.5-2.5 2.5h-3c-1.55 0-2.5-.95-2.5-2.5v-5c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "screen", as: "line", d: "M6.6 3.75h2.8c.37 0 .6 .23 .6 .6v1.55c0 .37-.23 .6-.6 .6h-2.8c-.37 0-.6-.23-.6-.6v-1.55c0-.37 .23-.6 .6-.6Z", cut: true },
  { part: "button", as: "dot", d: "M8.8 9a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z", cut: true },
  { part: "drop", as: "dot", d: "M8 12C8.75 12.85 9.1 13.35 9.1 13.85C9.1 14.5 8.6 14.95 8 14.95C7.4 14.95 6.9 14.5 6.9 13.85C6.9 13.35 7.25 12.85 8 12Z", stone: true },
]

/* A drop, and a number. */
const motion: IconMotion = {
  meter: settle(0.2),
  screen: stretchY(0.6, "8px 5.1px", { delay: 120 }),
  button: settle(0.2),
  drop: nudge(0, -0.5),
}

function GlucoseMeterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GlucoseMeterIcon }
