import { Icon, beat, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wall", as: "body", d: "M8 1.5C10 1.5 11 2.4 12.3 3.3C13.8 4.4 14.5 5.9 14.5 8C14.5 10.3 13.6 11.8 12 12.9C10.8 13.8 9.8 14.5 8 14.5C6.2 14.5 5.2 13.8 4 12.9C2.4 11.8 1.5 10.3 1.5 8C1.5 5.9 2.2 4.4 3.7 3.3C5 2.4 6 1.5 8 1.5Z", low: true },
  { part: "core", as: "body", d: "M10.8 7.6a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z", cut: true, stone: true },
  { part: "bits", as: "line", d: "M4.6 9.5v.1M6 11.75h1M11.6 11v.1M5 5.25v.1", cut: true },
]

/* The cell breathes. */
const motion: IconMotion = {
  wall: pop(1.04),
  core: beat("8.4px 7.6px"),
  bits: pop(1.04),
}

function CellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CellIcon }
