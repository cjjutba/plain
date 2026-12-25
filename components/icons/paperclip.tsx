import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "clip", as: "line", d: "M13.6 7.2l-5.1 5.2c-2 2-4.2 2.1-5.7.65-1.5-1.5-1.4-3.7.6-5.7l4.4-4.4c1.4-1.4 3-1.5 4.05-.45s.95 2.65-.45 4.05L7.1 10.8" },
  { part: "clip", as: "line", d: "M7.1 10.8c-.7.7-1.5.75-2 .2-.5-.5-.45-1.3.25-2L9.6 4.75", stone: true },
]

/* It lifts off the page and slides back on. */
const motion: IconMotion = {
  clip: nudge(1.2, -1.2),
}

function PaperclipIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaperclipIcon }
