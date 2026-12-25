import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M4.25 1.9v7.4" },
  { part: "root", as: "body", d: "M4.25 9.5c-1.32 0-2.25 .93-2.25 2.25s.93 2.25 2.25 2.25 2.25-.93 2.25-2.25-.93-2.25-2.25-2.25Z" },
  { part: "branch", as: "line", d: "M4.25 9.4c0-1 .7-1.6 2-1.6h3.4c1.35 0 2.1-.55 2.1-1.55" },
  { part: "tip", as: "body", d: "M11.75 1.65c-1.32 0-2.25 .93-2.25 2.25s.93 2.25 2.25 2.25 2.25-.93 2.25-2.25-.93-2.25-2.25-2.25Z", stone: true },
]

/* The branch is drawn again and its tip pops out at the end. */
const motion: IconMotion = {
  branch: draw(10),
  tip: pop(0.3, "11.75px 3.9px", { delay: 140 }),
  root: pop(0.85, "4.25px 11.75px"),
}

function GitBranchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitBranchIcon }
