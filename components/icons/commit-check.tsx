import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.25 8h2.5M12.25 8h2.5" },
  { part: "ring", as: "body", d: "M12.25 8a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M6.1 8.24l1.28 1.28 2.52 -2.85", cut: true, stone: true },
]

/* It passes. */
const motion: IconMotion = {
  line: settle(0.1),
  ring: settle(0.4),
  mark: draw(),
}

function CommitCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CommitCheckIcon }
