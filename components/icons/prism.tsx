import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M7.19 3.55C7.69 2.59 8.31 2.59 8.81 3.55L12.79 11.2C13.29 12.16 12.93 12.75 11.85 12.75L4.15 12.75C3.07 12.75 2.71 12.16 3.21 11.2Z", low: true, joined: true },
  { part: "ray", as: "line", d: "M.75 9.5L4.8 8.2" },
  { part: "light", as: "line", d: "M11.05 7.05l3.95-.55M11.95 9.02l3.25.78", stone: true },
]

/* A ray goes in and the light comes out of the other side. */
const motion: IconMotion = {
  ray: pop(0.75, "4.8px 8.2px"),
  light: pop(1.1, "11.4px 8px", { delay: 150 }),
}

function PrismIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PrismIcon }
