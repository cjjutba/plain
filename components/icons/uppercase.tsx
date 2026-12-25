import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M1.25 12L4.5 4h.5l3.25 8M2.3 9.5h4.9" },
  { part: "two", as: "line", d: "M10 4v8h2.4a2.1 2.1 0 0 0 .3-4.15A1.9 1.9 0 0 0 12.1 4ZM10 7.85h2.5", stone: true },
]

/* The letters stand up. */
const motion: IconMotion = {
  one: hop(0.9, "4.75px 12px"),
  two: hop(0.9, "12px 12px", { delay: 70 }),
}

function UppercaseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UppercaseIcon }
