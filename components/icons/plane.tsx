import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M13.17 2.83C13.7 3.36 13.48 4.2 12.76 4.92L10.9 6.78L11.8 11.67C11.86 12.1 11.77 12.45 11.49 12.73L11.18 13.04C10.96 13.25 10.65 13.19 10.49 12.91L8.5 9.18L6.85 10.83L7.04 12.51C7.04 12.76 6.98 12.94 6.79 13.13L6.6 13.32C6.42 13.5 6.17 13.44 6.04 13.19L4.89 11.11L2.81 9.96C2.56 9.83 2.5 9.58 2.68 9.4L2.87 9.21C3.06 9.02 3.24 8.96 3.49 8.96L5.17 9.15L6.82 7.5L3.09 5.51C2.81 5.35 2.75 5.04 2.96 4.82L3.27 4.51C3.55 4.23 3.9 4.14 4.33 4.2L9.22 5.1L11.08 3.24C11.8 2.52 12.64 2.3 13.17 2.83Z", low: true },
  { part: "plane", as: "body", d: "M13.17 2.83C13.7 3.36 13.48 4.2 12.76 4.92L6.54 11.14L4.89 11.11L4.86 9.46L11.08 3.24C11.8 2.52 12.64 2.3 13.17 2.83Z", filled: true },
  { part: "trail", as: "line", d: "M3.4 12.6l-.93 .93", low: true, stone: true },
]

/* It draws back, takes off, leaves a trail and glides home. */
const motion: IconMotion = {
  plane: nudge(1.7, -1.7),
  trail: pop(0.3, "1.75px 14.25px"),
}

function PlaneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlaneIcon }
