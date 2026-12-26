import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M6 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "trunk", as: "line", d: "M4 5.75v8.75", low: true },
  { part: "two", as: "body", d: "M14 12.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "pull", as: "line", d: "M12 10.25V6.5c0-1.75-1-2.75-2.75-2.75H7.75", stone: true },
  { part: "pull", as: "line", d: "M9.5 5.75L7.95 4.2Q7.34 3.75 7.95 3.3L9.5 1.75", stone: true },
]

/* The change is pulled across and the branch it comes from gives a start. */
const motion: IconMotion = {
  pull: stretch(1.16, "12px 8px"),
  one: pop(0.85, "4px 5.75px", { delay: 80 }),
  two: pop(0.85, "12px 10.25px"),
}

function GitPullRequestIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitPullRequestIcon }
