import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "body", d: "M4.1 10.5h.3c.68 0 1.1 .42 1.1 1.1v.8c0 .68-.42 1.1-1.1 1.1h-.3c-.68 0-1.1-.42-1.1-1.1v-.8c0-.68 .42-1.1 1.1-1.1Z", low: true, joined: true },
  { part: "legs", as: "body", d: "M9.1 10.5h.3c.68 0 1.1 .42 1.1 1.1v.8c0 .68-.42 1.1-1.1 1.1h-.3c-.68 0-1.1-.42-1.1-1.1v-.8c0-.68 .42-1.1 1.1-1.1Z", low: true, joined: true },
  { part: "head", as: "body", d: "M11.5 8.5V7.25c0-1.1.65-1.75 1.6-1.75s1.6.65 1.6 1.75v1.5c0 1.75-.9 2.75-2.6 2.75h-1.6Z", low: true, joined: true },
  { part: "shell", as: "body", d: "M6.75 3.25c3.2 0 5.25 2.4 5.25 7.25H1.25c0-4.85 2.25-7.25 5.5-7.25Z", over: true, stone: true },
  { part: "lines", as: "line", d: "M5 10.25l.75-3h2l.75 3M5.75 7.25l-1-1.75M7.75 7.25l1-1.75", cut: true },
]

/* It takes a slow step. */
const motion: IconMotion = {
  legs: nudge(0.5, 0),
  head: nudge(0.7, 0),
  shell: settle(0.3),
  lines: settle(0.3),
}

function TurtleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TurtleIcon }
