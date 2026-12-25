import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "mark", as: "body", d: "M7.82 5C7.93 4.75 8.07 4.75 8.18 5L8.67 6.1C8.73 6.23 8.84 6.31 8.98 6.33L10.18 6.45C10.45 6.48 10.49 6.61 10.29 6.79L9.39 7.6C9.29 7.69 9.25 7.83 9.27 7.96L9.53 9.14C9.58 9.41 9.47 9.49 9.24 9.35L8.19 8.75C8.07 8.68 7.93 8.68 7.81 8.75L6.76 9.35C6.53 9.49 6.42 9.41 6.47 9.14L6.73 7.96C6.75 7.83 6.71 7.69 6.61 7.6L5.71 6.79C5.51 6.61 5.55 6.48 5.82 6.45L7.02 6.33C7.16 6.31 7.27 6.23 7.33 6.1Z", cut: true, stone: true },
]

/* Kind words. */
const motion: IconMotion = {
  bubble: settle(0.5),
  mark: turn(72, "8px 7.25px"),
}

function MessageStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageStarIcon }
