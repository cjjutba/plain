import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "palette", as: "body", d: "M8.2 1.75C4.2 1.75 1.75 4.1 1.75 8S4.2 14.25 8 14.25c1.35 0 1.95-.85 1.6-2-.4-1.35.3-2.25 1.7-2.25h.9c1.35 0 2.05-.75 2.05-2.2 0-3.8-2.25-6.05-6.05-6.05Z" },
  { part: "one", as: "dot", d: "M3.85 8.6a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0Z", cut: true },
  { part: "two", as: "dot", d: "M5.25 5.2a1.05 1.05 0 1 0 2.1 0a1.05 1.05 0 1 0 -2.1 0Z", cut: true },
  { part: "three", as: "dot", d: "M9.1 5.3a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z", cut: true, stone: true },
]

/* The palette tips one way and the other, less each time. */
const motion: IconMotion = {
  palette: swing(-10),
  one: pop(0.4, "4.9px 8.6px"),
  two: pop(0.4, "6.3px 5.2px", { delay: 60 }),
  three: pop(0.4, "10.2px 5.3px", { delay: 120 }),
}

function PaletteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaletteIcon }
