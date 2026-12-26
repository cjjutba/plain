import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "factory", as: "body", d: "M1.5 7.5c0-.65.45-.9 1-.55l3.25 2.1V7.5c0-.65.45-.9 1-.55L10 9.05l.35-6.5c.05-.7.4-1.05 1.05-1.05h1.1c.65 0 1 .35 1.05 1.05L14.4 12c.1 1.65-.65 2.5-2.25 2.5H4c-1.65 0-2.5-.85-2.5-2.5Z", low: true },
  { part: "one", as: "line", d: "M4.25 11.75h.75", cut: true, stone: true },
  { part: "two", as: "line", d: "M7.6 11.75h.75", cut: true, stone: true },
  { part: "three", as: "line", d: "M10.95 11.75h.75", cut: true, stone: true },
]

/* It hums at work. */
const motion: IconMotion = {
  factory: settle(0.2),
  one: stretch(0.2, "4.63px 11.75px"),
  two: stretch(0.2, "7.98px 11.75px", { delay: 100 }),
  three: stretch(0.2, "11.33px 11.75px", { delay: 200 }),
}

function FactoryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FactoryIcon }
