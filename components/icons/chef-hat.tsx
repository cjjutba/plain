import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "body", d: "M8 1.5C9.6 1.5 10.8 2.2 11.3 3.4C13.2 3.3 14.5 4.7 14.5 6.4C14.5 7.8 13.7 8.9 12.5 9.3L12.5 12.75C12.5 13.9 11.9 14.5 10.75 14.5L8 14.5L5.25 14.5C4.1 14.5 3.5 13.9 3.5 12.75L3.5 9.3C2.3 8.9 1.5 7.8 1.5 6.4C1.5 4.7 2.8 3.3 4.7 3.4C5.2 2.2 6.4 1.5 8 1.5Z", low: true, joined: true },
  { part: "band", as: "line", d: "M3.75 11.5h8.5", cut: true, stone: true },
]

/* The hat puffs up. */
const motion: IconMotion = {
  hat: pop(1.07, "8px 14px"),
  band: pop(1.07, "8px 14px"),
}

function ChefHatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChefHatIcon }
