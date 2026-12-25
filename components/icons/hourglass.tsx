import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M4 2.5h8v1.4c0 1.4-.55 2.3-1.75 3.1L8.75 8l1.5 1c1.2.8 1.75 1.7 1.75 3.1v1.4H4v-1.4c0-1.4.55-2.3 1.75-3.1l1.5-1-1.5-1C4.55 6.2 4 5.3 4 3.9Z", low: true },
  { part: "sand", as: "line", d: "M6.25 5.25h3.5M6 11.5h4", cut: true, stone: true },
  { part: "caps", as: "line", d: "M3 2.5h10M3 13.5h10", over: true },
]

/* It is turned over twice. */
const motion: IconMotion = {
  glass: turn(360, "8px 8px", { duration: 900 }),
  sand: turn(360, "8px 8px", { duration: 900 }),
  caps: turn(360, "8px 8px", { duration: 900 }),
}

function HourglassIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HourglassIcon }
