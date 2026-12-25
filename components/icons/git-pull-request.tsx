import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3.75 1.9c-1.23 0-2.1 .87-2.1 2.1s.87 2.1 2.1 2.1 2.1-.87 2.1-2.1-.87-2.1-2.1-2.1Z" },
  { part: "trunk", as: "line", d: "M3.75 6.3v7.8" },
  { part: "two", as: "body", d: "M12.1 9.85c-1.26 0-2.15 .89-2.15 2.15s.89 2.15 2.15 2.15 2.15-.89 2.15-2.15-.89-2.15-2.15-2.15Z" },
  { part: "pull", as: "line", d: "M12.1 9.7V6.9c0-1.95-1-3-2.9-3h-.4", stone: true },
  { part: "pull", as: "line", d: "M10.2 6C9.9 4.97 9.31 4.27 8.3 3.9C9.31 3.53 9.9 2.83 10.2 1.8", stone: true },
]

/* The change is pulled across and the branch it comes from gives a start. */
const motion: IconMotion = {
  pull: nudge(-1, 0),
  one: pop(0.85, "3.9px 4px", { delay: 80 }),
  two: pop(0.85, "12.1px 12px"),
}

function GitPullRequestIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitPullRequestIcon }
