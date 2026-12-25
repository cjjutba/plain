import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "body", d: "M2.75 1.5l10.5 0c.78 0 1.25 .48 1.25 1.25l0 1c0 .78-.47 1.25-1.25 1.25l-10.5 0c-.77 0-1.25-.47-1.25-1.25l0-1c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "rows", as: "body", d: "M2.75 11l10.5 0c.78 0 1.25 .48 1.25 1.25l0 1c0 .78-.47 1.25-1.25 1.25l-10.5 0c-.77 0-1.25-.47-1.25-1.25l0-1c0-.77 .48-1.25 1.25-1.25Z", low: true },
  { part: "mark", as: "line", d: "M6.65 6.65l2.7 2.7M9.35 6.65l-2.7 2.7M1.75 8l2 0M12.25 8l2 0", stone: true },
]

/* The row is taken out. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: stretch(0.7),
}

function RowDeleteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RowDeleteIcon }
