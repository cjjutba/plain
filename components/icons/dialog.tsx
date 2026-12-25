import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "text", as: "line", d: "M4.5 5.75h5M4.5 8.25h3", cut: true },
  { part: "mark", as: "line", d: "M9.75 11h2", cut: true, stone: true },
]

/* It comes to the front. */
const motion: IconMotion = {
  box: pop(0.94),
  text: settle(0.2),
  mark: nudge(0, -0.5),
}

function DialogIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DialogIcon }
