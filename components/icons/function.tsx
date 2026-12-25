import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "f", as: "line", d: "M9.25 2.1C7.3 1.5 6.1 2.3 5.75 4.5l-1.3 7.6c-.3 1.75-1.2 2.4-2.7 2.1M3.25 6.5h5" },
  { part: "x", as: "line", d: "M9.5 8.5l4.25 5M13.75 8.5l-4.25 5", stone: true },
]

/* The x is worked out. */
const motion: IconMotion = {
  f: swing(5, "5px 13px"),
  x: pop(1.15, "11.6px 11px", { delay: 60 }),
}

function FunctionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FunctionIcon }
