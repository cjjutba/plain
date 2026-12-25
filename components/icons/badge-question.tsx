import { Icon, pop, swing, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "seal", as: "body", d: "M7 2.06C7.62 1.46 8.38 1.46 9 2.06L9.32 2.37C9.77 2.79 10.43 3.07 11.05 3.08L11.49 3.09C12.35 3.11 12.89 3.65 12.91 4.51L12.92 4.95C12.93 5.57 13.21 6.23 13.63 6.68L13.94 7C14.54 7.62 14.54 8.38 13.94 9L13.63 9.32C13.21 9.77 12.93 10.43 12.92 11.05L12.91 11.49C12.89 12.35 12.35 12.89 11.49 12.91L11.05 12.92C10.43 12.93 9.77 13.21 9.32 13.63L9 13.94C8.38 14.54 7.62 14.54 7 13.94L6.68 13.63C6.23 13.21 5.57 12.93 4.95 12.92L4.51 12.91C3.65 12.89 3.11 12.35 3.09 11.49L3.08 11.05C3.07 10.43 2.79 9.77 2.37 9.32L2.06 9C1.46 8.38 1.46 7.62 2.06 7L2.37 6.68C2.79 6.23 3.07 5.57 3.08 4.95L3.09 4.51C3.11 3.65 3.65 3.11 4.51 3.09L4.95 3.08C5.57 3.07 6.23 2.79 6.68 2.37Z", low: true },
  { part: "mark", as: "line", d: "M6.25 6.4c0-1.1.7-1.75 1.75-1.75s1.75.6 1.75 1.55c0 1.35-1.75 1.35-1.75 2.6", cut: true },
  { part: "dot", as: "dot", d: "M8.75 11.1a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
]

/* It asks a question. */
const motion: IconMotion = {
  seal: turn(45),
  mark: swing(12, "8px 11px"),
  dot: pop(0.6, "8px 11.1px"),
}

function BadgeQuestionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BadgeQuestionIcon }
