import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "filling", as: "body", d: "M2.6 8.5C1.7 7.2 2.4 5.4 4 5.4c.2-1.35 1.35-2.2 2.6-2 .7-.9 2.1-.9 2.8 0 1.25-.2 2.4.65 2.6 2 1.6 0 2.3 1.8 1.4 3.1Z", low: true, joined: true, stone: true },
  { part: "shell", as: "body", d: "M8 6.5a6.5 6.5 0 0 1 6.5 6c0 .5-.25.75-.75.75H2.25c-.5 0-.75-.25-.75-.75A6.5 6.5 0 0 1 8 6.5Z", over: true },
  { part: "marks", as: "line", d: "M5.5 10.5h.1M8 9.25h.1M10.5 10.5h.1", cut: true },
]

/* The shell opens and closes. */
const motion: IconMotion = {
  filling: nudge(0, -0.9),
  shell: settle(0.4),
  marks: settle(0.4),
}

function TacoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TacoIcon }
