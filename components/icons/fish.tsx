import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tail", as: "body", d: "M5.25 8L2.7 5.1c-.55-.6-1.3-.25-1.15.55L2 8l-.45 2.35c-.15.8.6 1.15 1.15.55Z", low: true, stone: true },
  { part: "fish", as: "body", d: "M4.75 8C6 5.25 8 3.75 10.15 3.75c2.15 0 3.65 1.6 4.35 4.25-.7 2.65-2.2 4.25-4.35 4.25C8 12.25 6 10.75 4.75 8Z", over: true },
  { part: "gill", as: "line", d: "M8.75 6.25c.75 1.1.75 2.4 0 3.5", cut: true },
  { part: "eye", as: "line", d: "M11.75 7.1h.1", cut: true },
]

/* It flicks its tail and swims on. */
const motion: IconMotion = {
  tail: stretch(0.6, "5px 8px"),
  fish: nudge(0.8, 0),
  gill: nudge(0.8, 0),
  eye: nudge(0.8, 0),
}

function FishIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FishIcon }
