import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M4 5.75v.75c0 1 .5 1.5 1.5 1.5h5c1 0 1.5-.5 1.5-1.5v-.75M8 8.25V10" },
  { part: "left", as: "body", d: "M5.75 3.75a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true, joined: true },
  { part: "right", as: "body", d: "M13.75 3.75a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true, joined: true },
  { part: "low", as: "body", d: "M9.75 12.25a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", joined: true, stone: true },
]

/* The commit at the bottom splits in two. */
const motion: IconMotion = {
  low: pop(1.14, "8px 10.5px"),
  left: pop(1.14, "4px 5.5px", { delay: 140 }),
  right: pop(1.14, "12px 5.5px", { delay: 200 }),
}

function GitForkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GitForkIcon }
