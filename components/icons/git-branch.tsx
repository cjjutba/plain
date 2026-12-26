import { Icon, draw, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M4.5 1.5v8.75", low: true },
  { part: "root", as: "body", d: "M6.5 12.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "branch", as: "line", d: "M4.5 10.25C4.5 8.75 5.4 8 6.75 8h2.5c1.35 0 2.25-.75 2.25-2.25", low: true },
  { part: "tip", as: "body", d: "M13.5 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
]

/* The branch is drawn again and its tip pops out at the end. */
const motion: IconMotion = {
  branch: draw(),
  tip: pop(0.3, "11.75px 3.9px", { delay: 140 }),
  root: pop(0.85, "4.25px 11.75px"),
  trunk: settle(0.25, { delay: 260 }),
}

function GitBranchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitBranchIcon }
