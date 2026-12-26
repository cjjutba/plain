import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M4.5 1.5v8.75", low: true },
  { part: "root", as: "body", d: "M6.5 12.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "branch", as: "line", d: "M4.5 10.25C4.5 8.75 5.4 8 6.75 8h2.5c1.35 0 2.25-.75 2.25-2.25", low: true, joined: true },
  { part: "tip", as: "body", d: "M13.5 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "mark", as: "line", d: "M12 10.25v4M10 12.25h4", stone: true },
]

/* The root swells, and the swell runs up the branch into the tip. */
const motion: IconMotion = {
  root: pop(1.2, "4.5px 10.25px"),
  tip: pop(1.25, "11.5px 5.75px", { delay: 150 }),
  mark: turn(90, "12px 12.25px"),
}

function GitBranchPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitBranchPlusIcon }
