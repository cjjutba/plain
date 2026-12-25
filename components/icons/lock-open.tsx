import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M5 6.75V5c0-1.9 1.1-3.25 3-3.25 1.45 0 2.4.75 2.8 1.95" },
  { part: "body", as: "body", d: "M5 6.75h6c1.5 0 2.5 1 2.5 2.5v.5c0 2.84-1.66 4.5-4.5 4.5h-2c-2.83 0-4.5-1.66-4.5-4.5v-.5c0-1.5 1-2.5 2.5-2.5Z" },
  { part: "hole", as: "dot", d: "M6.56 10.4a1.44 1.44 0 1 0 2.88 0a1.44 1.44 0 1 0 -2.87 0Z", cut: true, stone: true },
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
