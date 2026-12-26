import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shell", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true, joined: true },
  { part: "spiral", as: "line", d: "M14.25 8.75c-.6 2.2-2.6 3.75-5.25 3.75-2.9 0-4.75-1.9-4.75-4.4C4.25 6 5.8 4.5 7.75 4.5c1.75 0 3 1.15 3 2.75 0 1.35-.95 2.25-2.15 2.25-1 0-1.6-.6-1.6-1.4", cut: true, stone: true },
]

/* The shell turns. */
const motion: IconMotion = {
  shell: turn(360, "8px 8px", { duration: 900 }),
  spiral: turn(360, "8px 8px", { duration: 900 }),
}

function FossilIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FossilIcon }
