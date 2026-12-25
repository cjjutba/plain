import { Icon, hop, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M8.75 4.5a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z" },
  { part: "shoulders", as: "body", d: "M6 9.5C8.75 9.5 10.5 10.9 10.5 12.85C10.5 13.95 9.9 14.5 8.9 14.5L6 14.5L3.1 14.5C2.1 14.5 1.5 13.95 1.5 12.85C1.5 10.9 3.25 9.5 6 9.5Z", low: true },
  { part: "mark", as: "body", d: "M12.31 2.72C12.43 2.46 12.57 2.46 12.69 2.72L13.19 3.86C13.25 3.99 13.37 4.08 13.51 4.09L14.76 4.22C15.04 4.25 15.08 4.39 14.87 4.57L13.94 5.41C13.84 5.51 13.79 5.65 13.82 5.79L14.08 7.01C14.14 7.29 14.03 7.37 13.78 7.23L12.7 6.6C12.58 6.53 12.42 6.53 12.3 6.6L11.22 7.23C10.97 7.37 10.86 7.29 10.92 7.01L11.18 5.79C11.21 5.65 11.16 5.51 11.06 5.41L10.13 4.57C9.92 4.39 9.96 4.25 10.24 4.22L11.49 4.09C11.63 4.08 11.75 3.99 11.81 3.86Z", stone: true },
]

/* The star twinkles. */
const motion: IconMotion = {
  head: hop(0.9, "6px 7.25px"),
  shoulders: settle(0.5, { delay: 80 }),
  mark: turn(72, "12.5px 5.15px"),
}

function UserStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UserStarIcon }
