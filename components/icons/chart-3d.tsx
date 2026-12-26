import { Icon, hop, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M8 1.5v7M8 8.5L1.75 12.5M8 8.5l6.25 4" },
  { part: "heads", as: "line", d: "M6.5 2.9L8 1.5l1.5 1.4M3.9 12.75l-2.15-.25.35-2.1M12.1 12.75l2.15-.25-.35-2.1", joined: true },
  { part: "mark", as: "dot", d: "M12.5 5.75a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
  { part: "mark", as: "dot", d: "M5.75 7a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
]

/* It breathes, and its points hop. */
const motion: IconMotion = {
  axis: pop(0.95, "8px 8.5px"),
  heads: pop(0.95, "8px 8.5px"),
  mark: hop(0.8, "8px 7px"),
}

function Chart3dIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { Chart3dIcon }
