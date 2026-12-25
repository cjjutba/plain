import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M6 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "trunk", as: "line", d: "M4 5.75v8.75", low: true },
  { part: "two", as: "body", d: "M14 12.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "pull", as: "line", d: "M12 10.25V6.5c0-1.75-1-2.75-2.75-2.75H7.75", stone: true },
  { part: "pull", as: "line", d: "M9.5 5.75L7.95 4.2Q7.34 3.75 7.95 3.3L9.5 1.75", stone: true },
]

/* The change is pulled across and the branch it comes from gives a start. */
const motion: IconMotion = {
  pull: nudge(-1, 0),
  one: pop(0.85, "3.5px 4px", { delay: 80 }),
  two: pop(0.85, "12.4px 12px"),
  trunk: settle(0.25, { delay: 120 }),
}

function GitPullRequestIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitPullRequestIcon }
