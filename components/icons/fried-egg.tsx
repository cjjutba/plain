import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "white", as: "body", d: "M6.2 1.9c1.85-.8 3.2.35 4.55 1.35 1.5 1.1 3.75 1.65 3.75 4.25 0 2.35-1.7 2.65-2.65 4.15-.95 1.55-2 2.85-4.1 2.85-2.45 0-2.75-1.7-4.05-2.95C2.5 10.35 1.5 9.55 1.5 7.75c0-1.9 1.25-2.5 2-3.6.7-1 1.2-1.7 2.7-2.25Z", low: true },
  { part: "yolk", as: "body", d: "M10.4 7.75a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z", cut: true, stone: true },
]

/* The yolk wobbles. */
const motion: IconMotion = {
  white: pop(1.04),
  yolk: pop(1.12, "8px 7.75px", { delay: 60 }),
}

function FriedEggIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FriedEggIcon }
