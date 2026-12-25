import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "marks", as: "line", d: "M8 1.25V3.5M8 12.5v2.25M1.25 8H3.5M12.5 8h2.25" },
  { part: "ring", as: "body", d: "M12.5 8a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z", low: true },
  { part: "dot", as: "dot", d: "M9.5 8a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", cut: true, stone: true },
]

/* The sight opens, closes in on the spot and the spot lights up. */
const motion: IconMotion = {
  marks: pop(1.12),
  ring: pop(0.88, "8px 8px", { delay: 60 }),
  dot: pop(0.4, "8px 8px", { delay: 100 }),
}

function LocateIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LocateIcon }
