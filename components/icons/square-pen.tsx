import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M4.75 2.5h5.5c2.02 0 3.25 1.24 3.25 3.25v5.5c0 2.02-1.24 3.25-3.25 3.25h-5.5c-2.01 0-3.25-1.24-3.25-3.25v-5.5c0-2.01 1.24-3.25 3.25-3.25Z", low: true, filled: true },
  { part: "page", as: "line", d: "M8 2.5H4.75C2.65 2.5 1.5 3.65 1.5 5.75v5.5c0 2.1 1.15 3.25 3.25 3.25h5.5c2.1 0 3.25-1.15 3.25-3.25V8", lined: true },
  { part: "pen", as: "body", d: "M11.1 2.15c.65-.65 1.65-.65 2.3 0l.45.45c.65.65.65 1.65 0 2.3L8.9 9.85c-.3.3-.65.5-1.05.6l-1.65.4c-.6.15-1.05-.3-.9-.9l.4-1.65c.1-.4.3-.8.6-1.1Z", over: true, stone: true },
]

/* The pen makes a short stroke on the page and lifts off. */
const motion: IconMotion = {
  pen: nudge(-1.4, 1.4),
  page: settle(0.35, { delay: 260 }),
}

function SquarePenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquarePenIcon }
