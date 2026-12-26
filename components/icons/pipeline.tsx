import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M4.6 8a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", joined: true },
  { part: "two", as: "body", d: "M9.6 8a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", joined: true },
  { part: "three", as: "body", d: "M14.6 8a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", joined: true, stone: true },
  { part: "links", as: "line", d: "M4.6 8h1.8M9.6 8h1.8" },
]

/* One step after the other. */
const motion: IconMotion = {
  one: pop(1.15, "3.25px 8px"),
  two: pop(1.15, "8px 8px", { delay: 90 }),
  three: pop(1.15, "12.75px 8px", { delay: 230 }),
  links: settle(0.1),
}

function PipelineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PipelineIcon }
