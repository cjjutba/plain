import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M4.75 6.5V4.75a3.25 3.25 0 0 1 6.3-1.1", low: true },
  { part: "body", as: "body", d: "M5 6.5h6c1.55 0 2.5 .95 2.5 2.5v3c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-3c0-1.55 .95-2.5 2.5-2.5Z", joined: true },
  { part: "hole", as: "line", d: "M8 9.75v1.5", cut: true, stone: true },
]

/* The shackle swings open and falls back. */
const motion: IconMotion = {
  shackle: swing(-13, "5px 6.75px"),
  body: settle(0.35, { delay: 80 }),
  hole: settle(0.35, { delay: 80 }),
}

function LockOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockOpenIcon }
