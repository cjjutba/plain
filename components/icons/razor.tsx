import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M3.25 1.75h9.5c.78 0 1.25 .48 1.25 1.25v1.75c0 .78-.47 1.25-1.25 1.25h-9.5c-.77 0-1.25-.47-1.25-1.25v-1.75c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "blade", as: "line", d: "M4.5 4.1h7", cut: true, stone: true },
  { part: "handle", as: "body", d: "M6.75 6h2.5l-.2 7.4c0 .75-.4 1.1-1.05 1.1s-1.05-.35-1.05-1.1Z", low: true, joined: true },
]

/* It takes one smooth stroke. */
const motion: IconMotion = {
  head: nudge(0, 1),
  blade: nudge(0, 1),
  handle: nudge(0, 1),
}

function RazorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RazorIcon }
