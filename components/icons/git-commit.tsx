import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.25 8H5M11 8h3.75", low: true },
  { part: "commit", as: "body", d: "M11 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", stone: true },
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
