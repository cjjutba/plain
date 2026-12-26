import { Icon, pop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stems", as: "line", d: "M6.9 14c-3-.9-4.9-3.3-4.9-6.4 0-1.6.45-3 1.3-4.35M9.1 14c3-.9 4.9-3.3 4.9-6.4 0-1.6-.45-3-1.3-4.35", joined: true },
  { part: "leaves", as: "line", d: "M3.35 11.5c1.3-.4 2.05-1.3 2.15-2.75M2.05 7.75c1.25-.45 1.95-1.3 2.05-2.6M12.65 11.5c-1.3-.4-2.05-1.3-2.15-2.75M13.95 7.75c-1.25-.45-1.95-1.3-2.05-2.6" },
  { part: "mark", as: "body", d: "M7.84 4.35C7.94 4.13 8.06 4.13 8.16 4.35L8.58 5.31C8.63 5.42 8.74 5.5 8.85 5.51L9.9 5.62C10.14 5.64 10.17 5.76 10 5.92L9.22 6.62C9.13 6.7 9.09 6.82 9.11 6.94L9.33 7.97C9.38 8.2 9.28 8.27 9.08 8.15L8.17 7.62C8.06 7.56 7.94 7.56 7.83 7.62L6.92 8.15C6.72 8.27 6.62 8.2 6.67 7.97L6.89 6.94C6.91 6.82 6.87 6.7 6.78 6.62L6 5.92C5.83 5.76 5.86 5.64 6.1 5.62L7.15 5.51C7.26 5.5 7.37 5.42 7.42 5.31Z", stone: true },
]

/* The leaves open. */
const motion: IconMotion = {
  stems: settle(0.2),
  leaves: pop(1.05, "8px 9px"),
  mark: turn(72, "8px 6.4px"),
}

function LaurelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LaurelIcon }
