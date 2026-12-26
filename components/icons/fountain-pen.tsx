import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M12.42 1.81l1.77 1.77c.55 .55 .54 1.22 0 1.77l-1.24 1.24c-.55 .55-1.22 .55-1.77 0l-1.77-1.77c-.54-.54-.55-1.22 0-1.77l1.24-1.24c.54-.54 1.22-.54 1.77 0Z", joined: true, stone: true },
  { part: "nib", as: "body", d: "M10.3 5.7L12.07 7.47L10.3 9.94C8.35 11.75 5.6 12.67 2.77 13.23C3.33 10.4 4.25 7.65 6.06 5.7L8.53 3.93L10.3 5.7Z", low: true },
  { part: "slit", as: "line", d: "M6.76 9.24l-2.47 2.47", cut: true, lined: true },
  { part: "hole", as: "line", d: "M7.12 8.88l.07 .07", cut: true, joined: true },
]

/* It writes a word. */
const motion: IconMotion = {
  cap: nudge(-0.8, 0.8),
  nib: nudge(-0.8, 0.8),
  slit: nudge(-0.8, 0.8),
  hole: nudge(-0.8, 0.8),
}

function FountainPenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FountainPenIcon }
