import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "toes", as: "body", d: "M4.9 3C5.8 3 6.4 3.9 6.4 5C6.4 6.1 5.8 7 4.9 7C4 7 3.4 6.1 3.4 5C3.4 3.9 4 3 4.9 3Z", stone: true },
  { part: "toes", as: "body", d: "M11.1 3C12 3 12.6 3.9 12.6 5C12.6 6.1 12 7 11.1 7C10.2 7 9.6 6.1 9.6 5C9.6 3.9 10.2 3 11.1 3Z", stone: true },
  { part: "pad", as: "body", d: "M8 7.75c1.5 0 2.3 1.05 3.1 2 .8.9 1.5 1.4 1.5 2.6 0 1.25-.9 2-2.1 2-1 0-1.5-.4-2.5-.4s-1.5.4-2.5.4c-1.2 0-2.1-.75-2.1-2 0-1.2.7-1.7 1.5-2.6.8-.95 1.6-2 3.1-2Z", low: true },
  { part: "toes", as: "body", d: "M3 8.6a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
  { part: "toes", as: "body", d: "M15 8.6a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
]

/* It leaves a print. */
const motion: IconMotion = {
  toes: pop(0.9),
  pad: pop(0.9, "8px 8px", { delay: 50 }),
}

function PawIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PawIcon }
