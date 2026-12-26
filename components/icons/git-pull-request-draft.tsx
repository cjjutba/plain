import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M6 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "trunk", as: "line", d: "M4 5.75v8.75", low: true },
  { part: "two", as: "body", d: "M14 12.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "mark", as: "line", d: "M12 7.75v.6M12 4.75v.6M12 1.75v.6", stone: true },
]

/* The line is not finished yet. */
const motion: IconMotion = {
  one: pop(0.85, "4px 3.75px"),
  trunk: settle(0.25),
  two: pop(0.85, "12px 12.25px"),
  mark: nudge(0, -0.8),
}

function GitPullRequestDraftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitPullRequestDraftIcon }
