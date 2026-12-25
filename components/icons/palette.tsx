import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "palette", as: "body", d: "M8 1.5a6.5 6.5 0 0 0 0 13c1.2 0 1.75-.75 1.55-1.8-.25-1.35.45-2.2 1.8-2.2h1.15c1.3 0 2-.75 2-2C14.5 4.4 11.6 1.5 8 1.5Z", low: true },
  { part: "one", as: "dot", d: "M5.75 8.6a.85 .85 0 1 1 -1.7 0a.85 .85 0 1 1 1.7 0Z", cut: true },
  { part: "two", as: "dot", d: "M7.1 5.25a.85 .85 0 1 1 -1.7 0a.85 .85 0 1 1 1.7 0Z", cut: true },
  { part: "three", as: "dot", d: "M10.85 5.1a.85 .85 0 1 1 -1.7 0a.85 .85 0 1 1 1.7 0Z", cut: true, stone: true },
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
