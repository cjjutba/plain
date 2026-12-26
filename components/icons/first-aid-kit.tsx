import { Icon, pop, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.25V3.5c0-1.15.6-1.75 1.75-1.75h1.5c1.15 0 1.75.6 1.75 1.75v.75" },
  { part: "kit", as: "body", d: "M4.25 4.25h7.5c1.71 0 2.75 1.05 2.75 2.75v4.25c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-4.25c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "cross", as: "line", d: "M8 7.1v4M6 9.1h4", cut: true, stone: true },
]

/* The lid jumps and the cross pops up. */
const resting = settle(0.5)
const motion: IconMotion = {
  handle: [resting, stretchY(1.25, "8px 4.25px")],
  kit: resting,
  cross: pop(1.2, "8px 9.1px", { delay: 60 }),
}

function FirstAidKitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FirstAidKitIcon }
