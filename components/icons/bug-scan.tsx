import { Icon, jiggle, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "corners", as: "line", d: "M1.5 5V4c0-1.65.85-2.5 2.5-2.5h1M11 1.5h1c1.65 0 2.5.85 2.5 2.5v1M14.5 11v1c0 1.65-.85 2.5-2.5 2.5h-1M5 14.5H4c-1.65 0-2.5-.85-2.5-2.5v-1" },
  { part: "mark", as: "body", d: "M7.95 5.25h.1c1.36 0 2.2 .84 2.2 2.2v1.6c0 1.36-.84 2.2-2.2 2.2h-.1c-1.36 0-2.2-.84-2.2-2.2v-1.6c0-1.36 .84-2.2 2.2-2.2Z", joined: true, stone: true },
  { part: "legs", as: "line", d: "M3.9 6.5l1.85.75M3.75 9.25h2M12.1 6.5l-1.85.75M12.25 9.25h-2" },
]

/* It finds the bug. */
const motion: IconMotion = {
  corners: pop(0.92),
  mark: jiggle(6),
  legs: jiggle(6),
}

function BugScanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BugScanIcon }
