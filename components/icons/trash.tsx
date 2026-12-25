import { Icon, settle, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bin", as: "body", d: "M3.4 6.4h9.2l-.35 3.9c-.2 2.55-1.75 3.95-4.25 3.95s-4.05-1.4-4.25-3.95Z" },
  { part: "bin", as: "line", d: "M8 9v2.2", cut: true },
  { part: "lid", as: "line", d: "M2.5 4.1c3.6-.7 7.4-.7 11 0M6.4 1.8h3.2", stone: true },
]

/* The lid tips open on its right corner, hangs, and drops shut. The bin takes the knock. */
const motion: IconMotion = {
  lid: tip(16, "13.4px 4.1px"),
  bin: settle(0.5, { delay: 330 }),
}

function TrashIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrashIcon }
