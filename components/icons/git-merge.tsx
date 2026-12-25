import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M4.25 6.4v7.7" },
  { part: "root", as: "body", d: "M4.25 1.85c-1.32 0-2.25 .93-2.25 2.25s.93 2.25 2.25 2.25 2.25-.93 2.25-2.25-.93-2.25-2.25-2.25Z" },
  { part: "branch", as: "line", d: "M4.4 6.5c.35 2.7 1.9 4.1 4.8 4.3" },
  { part: "tip", as: "body", d: "M11.6 8.65c-1.32 0-2.25 .93-2.25 2.25s.93 2.25 2.25 2.25 2.25-.93 2.25-2.25-.93-2.25-2.25-2.25Z", stone: true },
]

/* The tip pops and the branch runs from it into the trunk again. */
const motion: IconMotion = {
  tip: pop(0.6, "11.6px 10.9px"),
  branch: draw(8),
  root: pop(0.85, "4.25px 4.1px", { delay: 160 }),
}

function GitMergeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitMergeIcon }
