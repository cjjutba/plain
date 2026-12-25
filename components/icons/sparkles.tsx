import { Icon, beat, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "body", d: "M6.5 3.4c.6 3.05 1.9 4.4 4.95 5.05-3.05.65-4.35 2-4.95 5.05-.6-3.05-1.9-4.4-4.95-5.05C4.6 7.8 5.9 6.45 6.5 3.4Z" },
  { part: "stone", as: "dot", d: "M11.15 3.4a1.45 1.45 0 1 0 2.9 0a1.45 1.45 0 1 0 -2.9 0Z", stone: true },
]

/* The big star dips as the stone goes out, then the stone springs back on. */
const motion: IconMotion = {
  star: beat("6.5px 8.45px"),
  stone: pop(0.1, "12.6px 3.4px", { delay: 100 }),
}

function SparklesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SparklesIcon }
