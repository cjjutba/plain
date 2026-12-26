import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "a", as: "line", d: "M3.4 10.1L4.9 5.9 6.4 10.1M4 8.75h1.8", cut: true },
  { part: "line", as: "line", d: "M8 2.75v10.5", cut: true },
  { part: "b", as: "line", d: "M9.9 5.9v4.2h1.4a1.15 1.15 0 0 0 0-2.3H9.9M9.9 5.9h1.1a.95.95 0 0 1 0 1.9", cut: true, stone: true },
]

/* Which one wins? */
const motion: IconMotion = {
  frame: settle(0.2),
  a: nudge(0, -0.7),
  line: settle(0.2),
  b: nudge(0, -0.7, { delay: 120 }),
}

function AbTestIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AbTestIcon }
