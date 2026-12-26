import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "aerial", as: "line", d: "M11.5 9.5V7.25" },
  { part: "box", as: "body", d: "M3.25 9.5h9.5c1.09 0 1.75 .67 1.75 1.75v1c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-1c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "one", as: "line", d: "M4.5 11.75h.1", cut: true },
  { part: "two", as: "line", d: "M6.75 11.75h.1", cut: true },
  { part: "near", as: "line", d: "M9.75 5.6a2.5 2.5 0 0 1 3.5 0", stone: true },
  { part: "far", as: "line", d: "M8.25 3.55a4.6 4.6 0 0 1 6.5 0", stone: true },
]

/* The signal goes out from the aerial. */
const motion: IconMotion = {
  aerial: settle(0.2),
  box: settle(0.2),
  one: pop(0.1, "4.55px 11.75px"),
  two: pop(0.1, "6.8px 11.75px", { delay: 100 }),
  near: nudge(0, -0.6),
  far: nudge(0, -0.9, { delay: 80 }),
}

function RouterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RouterIcon }
