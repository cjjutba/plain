import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "square", as: "body", d: "M3.6 2.4l10 10c.8.8.45 1.6-.7 1.6H3.75c-1.5 0-2.25-.75-2.25-2.25V3.2c0-1.2 1.2-1.7 2.1-.8Z", low: true },
  { part: "hole", as: "body", d: "M4.75 8.25C4.75 7.94 4.88 7.88 5.1 8.1L7.65 10.65C7.87 10.87 7.81 11 7.5 11L5.35 11C4.98 11 4.75 10.77 4.75 10.4Z", cut: true, stone: true },
]

/* It slides along the page. */
const motion: IconMotion = {
  square: nudge(1, 0),
  hole: nudge(1, 0),
}

function SetSquareIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SetSquareIcon }
