import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.4 8h2.9M11.7 8h2.9" },
  { part: "commit", as: "body", d: "M8 4.6c-1.99 0-3.4 1.41-3.4 3.4s1.41 3.4 3.4 3.4 3.4-1.41 3.4-3.4-1.41-3.4-3.4-3.4Z", stone: true },
]

/* The commit draws back, slides along the line and springs home. */
const motion: IconMotion = {
  commit: nudge(1.5, 0),
  line: settle(0.1),
}

function GitCommitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitCommitIcon }
