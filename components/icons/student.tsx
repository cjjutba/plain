import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M8 1.5C8.3 1.5 8.6 1.55 8.9 1.7L12.6 3.2C13.2 3.45 13.2 4 12.6 4.25L8.9 5.8C8.6 5.95 8.3 6 8 6C7.7 6 7.4 5.95 7.1 5.8L3.4 4.25C2.8 4 2.8 3.45 3.4 3.2L7.1 1.7C7.4 1.55 7.7 1.5 8 1.5Z", joined: true, stone: true },
  { part: "face", as: "line", d: "M5.25 5.75v1.4a2.75 2.75 0 0 0 5.5 0v-1.4" },
  { part: "body", as: "body", d: "M8 11C11.3 11 13.25 11.9 13.25 13.5C13.25 14.15 12.85 14.5 12.1 14.5L8 14.5L3.9 14.5C3.15 14.5 2.75 14.15 2.75 13.5C2.75 11.9 4.7 11 8 11Z", low: true },
]

/* The cap goes on. */
const motion: IconMotion = {
  cap: hop(1, "8px 5px"),
  face: settle(0.2),
  body: settle(0.2),
}

function StudentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StudentIcon }
