import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rest", as: "line", d: "M10.5 2v1c0 1.65.85 2.5 2.5 2.5h1M5.5 14v-1c0-1.65-.85-2.5-2.5-2.5H2" },
  { part: "stone", as: "line", d: "M2 5.5h1c1.65 0 2.5-.85 2.5-2.5V2M14 10.5h-1c-1.65 0-2.5.85-2.5 2.5v1", stone: true },
]

/* The four corners pull in. */
const motion: IconMotion = {
  rest: pop(0.86),
  stone: pop(0.86, "8px 8px", { delay: 40 }),
}

function MinimizeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MinimizeIcon }
