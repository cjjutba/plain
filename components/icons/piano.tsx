import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "keys", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "lines", as: "line", d: "M5.85 10.25v3.25M10.15 10.25v3.25", cut: true },
  { part: "left", as: "body", d: "M4.6 2.5h2.5v5c0 .5-.25.75-.75.75h-1c-.5 0-.75-.25-.75-.75Z", cut: true, joined: true },
  { part: "right", as: "body", d: "M8.9 2.5h2.5v5c0 .5-.25.75-.75.75h-1c-.5 0-.75-.25-.75-.75Z", cut: true, joined: true, stone: true },
]

/* The keys are played one after the other. */
const motion: IconMotion = {
  keys: settle(0.25),
  lines: settle(0.25),
  left: stretchY(1.18, "8px 2.5px"),
  right: stretchY(1.18, "8px 2.5px", { delay: 100 }),
}

function PianoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PianoIcon }
