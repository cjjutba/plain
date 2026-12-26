import { Icon, draw, scribble, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pen", as: "body", d: "M13.23 1.52l1.34 1.34c.62 .62 .62 1.39 0 2.02l-3.02 3.02c-.62 .62-1.39 .62-2.02 0l-1.34-1.34c-.62-.62-.62-1.39 0-2.02l3.02-3.02c.62-.62 1.39-.62 2.02 0Z", low: true },
  { part: "neck", as: "body", d: "M7.19 5.55l3.36 3.36l-2.85 1.51l-2.02-2.02Z", joined: true },
  { part: "nib", as: "line", d: "M6.52 9.58l-1.34 1.34" },
  { part: "mark", as: "line", d: "M7.5 14.5h7", stone: true },
]

/* It marks the line. */
const motion: IconMotion = {
  pen: scribble(),
  neck: scribble(),
  nib: scribble(),
  mark: draw({ delay: 100 }),
}

function HighlighterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HighlighterIcon }
