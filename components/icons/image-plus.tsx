import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5H8.6v3.4c0 1.15.6 1.75 1.75 1.75h4.15v3.1c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75v-5.5C1.5 3.4 2.4 2.5 4.25 2.5Z", low: true, filled: true },
  { part: "frame", as: "line", d: "M8 2.5H4.25C2.4 2.5 1.5 3.4 1.5 5.25v5.5c0 1.85.9 2.75 2.75 2.75h7.5c1.85 0 2.75-.9 2.75-2.75V8.5", lined: true, joined: true },
  { part: "sun", as: "body", d: "M6.25 6a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true },
  { part: "hill", as: "line", d: "M2.1 12.1l2.6-2.4c.5-.5 1.15-.5 1.7 0l3.9 3.75", cut: true },
  { part: "mark", as: "line", d: "M12.25 1.75v4.5M10 4h4.5", stone: true },
]

/* The plus turns beside the picture. */
const motion: IconMotion = {
  frame: settle(0.3, { delay: 120 }),
  sun: settle(0.3, { delay: 120 }),
  hill: settle(0.3, { delay: 120 }),
  mark: turn(180, "12.25px 4px"),
}

function ImagePlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ImagePlusIcon }
