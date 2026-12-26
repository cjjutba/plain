import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M3 6.5h10l-1 6.1c-.2 1.3-.9 1.9-2.15 1.9h-3.7C4.9 14.5 4.2 13.9 4 12.6Z", low: true },
  { part: "stripes", as: "line", d: "M6.4 9l.35 3.25M9.6 9l-.35 3.25", cut: true },
  { part: "corn", as: "body", d: "M3.75 7C2.6 7 1.9 6.3 1.9 5.4c0-.95.75-1.6 1.75-1.6C3.8 2.7 4.6 2 5.6 2c.45 0 .85.1 1.2.35C7.15 1.8 7.7 1.5 8.4 1.5c.9 0 1.6.5 1.85 1.3.2-.05.35-.05.55-.05 1 0 1.65.55 1.8 1.35 1 .05 1.6.65 1.6 1.45 0 .9-.7 1.45-1.75 1.45Z", over: true, stone: true },
]

/* The popcorn pops. */
const resting = settle(0.3)
const motion: IconMotion = {
  box: resting,
  stripes: resting,
  corn: [resting, stretchY(1.15, "8px 7px")],
}

function PopcornIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PopcornIcon }
