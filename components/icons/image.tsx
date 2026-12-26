import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "sun", as: "body", d: "M11.9 5.9a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", cut: true, stone: true },
  { part: "hill", as: "line", d: "M1.75 11l3-2.9c.55-.5 1.25-.5 1.8 0L9 10.5l.9-.85c.55-.5 1.25-.5 1.8 0l2.55 2.4", lined: true },
  { part: "hill", as: "body", d: "M1.5 11.25l3.25-3.15c.55-.5 1.25-.5 1.8 0L9 10.5l.9-.85c.55-.5 1.25-.5 1.8 0l2.65 2.5c-.4.9-1.25 1.35-2.6 1.35h-7.5c-1.6 0-2.5-.7-2.75-2.1Z", over: true, filled: true },
]

/* The sun dips towards the hill and springs back up. */
const motion: IconMotion = {
  sun: nudge(0, 1.7),
  hill: settle(-0.4, { delay: 60 }),
  frame: settle(0.25, { delay: 210 }),
}

function ImageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ImageIcon }
