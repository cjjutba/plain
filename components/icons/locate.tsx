import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "marks", as: "line", d: "M8 1.4v2M8 12.6v2M1.4 8h2M12.6 8h2" },
  { part: "ring", as: "body", d: "M8 3.4c-2.94 0-4.6 1.66-4.6 4.6s1.66 4.6 4.6 4.6 4.6-1.66 4.6-4.6-1.66-4.6-4.6-4.6Z" },
  { part: "dot", as: "dot", d: "M6.5 8a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z", cut: true, stone: true },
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
