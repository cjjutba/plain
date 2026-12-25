import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3.5 1.95c-1.2 0-2.05 .85-2.05 2.05s.85 2.05 2.05 2.05 2.05-.85 2.05-2.05-.85-2.05-2.05-2.05Z" },
  { part: "trunk", as: "line", d: "M3.5 6.3v7.8" },
  { part: "two", as: "body", d: "M12.4 9.9c-1.23 0-2.1 .87-2.1 2.1s.87 2.1 2.1 2.1 2.1-.87 2.1-2.1-.87-2.1-2.1-2.1Z" },
  { part: "pull", as: "line", d: "M12.4 9.7V6.9c0-1.95-1-3-2.9-3H8.1", stone: true },
  { part: "pull", as: "line", d: "M9.8 6C9.49 4.97 8.87 4.27 7.8 3.9C8.87 3.53 9.49 2.83 9.8 1.8", stone: true },
]

/* The change is pulled across and the branch it comes from gives a start. */
const motion: IconMotion = {
  pull: nudge(-1, 0),
  one: pop(0.85, "3.5px 4px", { delay: 80 }),
  two: pop(0.85, "12.4px 12px"),
}

function GitPullRequestIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitPullRequestIcon }
