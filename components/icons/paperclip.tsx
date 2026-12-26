import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "clip", as: "line", d: "M13.5 7.25l-5.6 5.6a3.4 3.4 0 0 1-4.8-4.8l5.8-5.8a2.26 2.26 0 0 1 3.2 3.2l-5.7 5.7" },
  { part: "clip", as: "line", d: "M6.4 11.15a1.13 1.13 0 0 1-1.6-1.6l5-5", joined: true, stone: true },
]

/* It lifts off the page and slides back on. */
const motion: IconMotion = {
  clip: nudge(1.2, -1.2),
}

function PaperclipIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaperclipIcon }
