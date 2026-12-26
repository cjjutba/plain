import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "dough", as: "body", d: "M8 4.25C11.8 4.25 14.5 7.1 14.5 10.4C14.5 11.6 13.9 12.25 12.7 12.25L8 12.25L3.3 12.25C2.1 12.25 1.5 11.6 1.5 10.4C1.5 7.1 4.2 4.25 8 4.25Z", low: true, joined: true },
  { part: "folds", as: "line", d: "M4.9 5.5l.9 2.1M8 4.5v2.4M11.1 5.5l-.9 2.1", cut: true, stone: true },
]

/* It is steaming hot. */
const motion: IconMotion = {
  dough: settle(0.6),
  folds: settle(0.6),
}

function DumplingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DumplingIcon }
