import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "badge", as: "body", d: "M8 1.5C8.9 2.7 10.4 3.1 12.1 2.6C12.5 4.4 13.75 5.4 13.75 7.75C13.75 11 11.5 13.4 8 14.5C4.5 13.4 2.25 11 2.25 7.75C2.25 5.4 3.5 4.4 3.9 2.6C5.6 3.1 7.1 2.7 8 1.5Z", low: true },
  { part: "star", as: "body", d: "M7.79 5.37C7.92 5.08 8.08 5.08 8.21 5.37L8.79 6.68C8.86 6.82 9 6.92 9.16 6.94L10.57 7.09C10.89 7.12 10.94 7.28 10.7 7.49L9.65 8.45C9.53 8.56 9.47 8.72 9.51 8.88L9.8 10.27C9.87 10.59 9.74 10.68 9.46 10.52L8.23 9.81C8.09 9.73 7.91 9.73 7.77 9.81L6.54 10.52C6.26 10.68 6.13 10.59 6.2 10.27L6.49 8.88C6.53 8.72 6.47 8.56 6.35 8.45L5.3 7.49C5.06 7.28 5.11 7.12 5.43 7.09L6.84 6.94C7 6.92 7.14 6.82 7.21 6.68Z", cut: true, stone: true },
]

/* It catches the light. */
const motion: IconMotion = {
  badge: settle(0.4),
  star: turn(72, "8px 8.15px"),
}

function PoliceBadgeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PoliceBadgeIcon }
