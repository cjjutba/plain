import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M5 2h6c1.95 0 3.25 1.3 3.25 3.25v4.25c0 2.84-1.66 4.5-4.5 4.5h-3.5c-2.83 0-4.5-1.66-4.5-4.5v-4.25c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "one", as: "line", d: "M5 5.4v4.9", cut: true },
  { part: "two", as: "line", d: "M8 5.4v2", cut: true },
  { part: "three", as: "line", d: "M11 5.4v3.4", cut: true, stone: true },
]

/* The cards change length in turn, as if work moves along the board. */
const motion: IconMotion = {
  one: stretchY(0.5, "5px 5.4px"),
  two: stretchY(1.9, "8px 5.4px", { delay: 60 }),
  three: stretchY(0.5, "11px 5.4px", { delay: 120 }),
}

function KanbanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KanbanIcon }
