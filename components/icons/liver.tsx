import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "liver", as: "body", d: "M3.75 3.5h7c2.35 0 3.75 1 3.75 2.6 0 1.75-1.8 2.65-3.75 3.1-1.35.3-2.1.9-2.6 2-.6 1.35-1.55 2.05-2.9 2.05-2.45 0-3.75-2.4-3.75-5.75C1.5 5 2.2 3.5 3.75 3.5Z", low: true, joined: true },
  { part: "line", as: "line", d: "M9 3.75c0 1.65-.5 3-1.5 4.25", cut: true, stone: true },
]

/* The liver works away. */
const motion: IconMotion = {
  liver: settle(0.6),
  line: settle(0.6),
}

function LiverIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LiverIcon }
