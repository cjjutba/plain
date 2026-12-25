import { Icon, beat, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "body", d: "M6.5 3.5c.65 3.4 1.85 4.6 5.25 5.25-3.4.65-4.6 1.85-5.25 5.25-.65-3.4-1.85-4.6-5.25-5.25 3.4-.65 4.6-1.85 5.25-5.25Z" },
  { part: "stone", as: "line", d: "M12.5 1.5v3M11 3h3", stone: true },
]

/* The big star dips as the stone goes out, then the stone springs back on. */
const motion: IconMotion = {
  star: beat("6.5px 8.45px"),
  stone: pop(0.1, "12.7px 3.6px", { delay: 100 }),
}

function SparklesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SparklesIcon }
