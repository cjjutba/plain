import { Icon, draw, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "trunk", as: "line", d: "M4.5 5.75v8.75", low: true },
  { part: "root", as: "body", d: "M6.5 3.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "branch", as: "line", d: "M4.5 5.75c.2 3.1 1.9 5.2 5 5.4", low: true },
  { part: "tip", as: "body", d: "M13.5 11.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
]

/* The tip pops and the branch runs from it into the trunk again. */
const motion: IconMotion = {
  tip: pop(0.6, "11.6px 10.9px"),
  branch: draw(),
  root: pop(0.85, "4.25px 4.1px", { delay: 210 }),
  trunk: settle(0.25, { delay: 260 }),
}

function GitMergeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitMergeIcon }
