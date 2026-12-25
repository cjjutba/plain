import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "body", d: "M4.1 6.1h2c1.05 0 1.6.55 1.6 1.6v.6h1.2c1.05 0 1.6.55 1.6 1.6v1.6c0 1.75-1 2.75-2.75 2.75H5c-2.1 0-3.15-1.1-3.15-3.2V8.35c0-1.45.8-2.25 2.25-2.25Z" },
  { part: "loose", as: "body", d: "M11.3 1.75h1.1c1.14 0 1.9 .76 1.9 1.9v1.1c0 1.2-.7 1.9-1.9 1.9h-1.1c-1.2 0-1.9-.7-1.9-1.9v-1.1c0-1.14 .76-1.9 1.9-1.9Z", stone: true },
]

/* The loose block lifts, clicks into its corner and lets go. The rest feels the click. */
const motion: IconMotion = {
  loose: nudge(-1, 1),
  rest: settle(0.35, { delay: 170 }),
}

function BlocksIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BlocksIcon }
