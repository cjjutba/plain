import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3.1 3h2.2c.99 0 1.6 .61 1.6 1.6v3.55c0 .99-.61 1.6-1.6 1.6h-2.2c-.99 0-1.6-.61-1.6-1.6v-3.55c0-.99 .61-1.6 1.6-1.6Z", low: true, joined: true },
  { part: "two", as: "body", d: "M10.7 3h2.2c.99 0 1.6 .61 1.6 1.6v3.55c0 .99-.61 1.6-1.6 1.6h-2.2c-.99 0-1.6-.61-1.6-1.6v-3.55c0-.99 .61-1.6 1.6-1.6Z", joined: true, stone: true },
  { part: "stand", as: "line", d: "M4.2 9.75V13M11.8 9.75V13M2.6 13h3.2M10.2 13h3.2" },
]

/* The second one comes on. */
const motion: IconMotion = {
  one: pop(1.07, "4.2px 9.75px"),
  two: pop(1.07, "11.8px 9.75px", { delay: 120 }),
}

function DualMonitorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DualMonitorIcon }
