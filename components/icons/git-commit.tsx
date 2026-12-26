import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "before", as: "line", d: "M1.25 8h3.5", low: true },
  { part: "after", as: "line", d: "M11 8h3.75", low: true },
  { part: "commit", as: "body", d: "M11 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", joined: true, stone: true },
]

/* The commit draws back, slides along the line and springs home. */
const motion: IconMotion = {
  before: stretch(1.43, "1.25px 8px"),
  commit: nudge(1.5, 0),
  after: stretch(0.6, "14.75px 8px"),
}

function GitCommitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitCommitIcon }
