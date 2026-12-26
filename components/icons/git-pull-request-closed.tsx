import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M6 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "trunk", as: "line", d: "M4 5.75v8.75", low: true },
  { part: "two", as: "body", d: "M14 12.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "line", as: "line", d: "M12 10.25V8", low: true },
  { part: "mark", as: "line", d: "M10.4 2.4l3.2 3.2M13.6 2.4l-3.2 3.2", stone: true },
]

/* The request is turned down. */
const motion: IconMotion = {
  one: pop(0.85, "4px 3.75px"),
  trunk: settle(0.25),
  two: pop(0.85, "12px 12.25px"),
  line: settle(0.2),
  mark: pop(0.6, "12px 4px"),
}

function GitPullRequestClosedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitPullRequestClosedIcon }
