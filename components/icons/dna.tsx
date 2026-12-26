import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rungs", as: "line", d: "M4 3.75h8M4 12.25h8M6.6 6.1h2.8M6.6 9.9h2.8", stone: true },
  { part: "one", as: "line", d: "M3.5 1.5v.5c0 5.25 9 6.75 9 12v.5", joined: true },
  { part: "two", as: "line", d: "M12.5 1.5v.5c0 2-1.35 3.45-3 4.7M6.5 9.3c-1.65 1.25-3 2.7-3 4.7v.5", joined: true },
]

/* The strands twist round each other. */
const motion: IconMotion = {
  rungs: stretch(0.75),
  one: stretch(0.75),
  two: stretch(0.75),
}

function DnaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DnaIcon }
