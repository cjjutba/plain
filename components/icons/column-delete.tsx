import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "body", d: "M14.5 2.75l0 10.5c0 .78-.48 1.25-1.25 1.25l-1 0c-.78 0-1.25-.47-1.25-1.25l0-10.5c0-.77 .47-1.25 1.25-1.25l1 0c.77 0 1.25 .48 1.25 1.25Z", low: true },
  { part: "rows", as: "body", d: "M5 2.75l0 10.5c0 .78-.48 1.25-1.25 1.25l-1 0c-.78 0-1.25-.47-1.25-1.25l0-10.5c0-.77 .47-1.25 1.25-1.25l1 0c.77 0 1.25 .48 1.25 1.25Z", low: true },
  { part: "mark", as: "line", d: "M9.35 6.65l-2.7 2.7M9.35 9.35l-2.7-2.7M8 1.75l0 2M8 12.25l0 2", stone: true },
]

/* The column is taken out. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: stretchY(0.7),
}

function ColumnDeleteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ColumnDeleteIcon }
