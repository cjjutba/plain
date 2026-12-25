import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tail", as: "line", d: "M10.7 5.1v3.8c0 1.2.6 1.9 1.6 1.9 1.2 0 1.95-1 1.95-2.8C14.25 4.1 12 1.75 8 1.75S1.75 4.1 1.75 8 4 14.25 8 14.25c1.25 0 2.35-.25 3.25-.75" },
  { part: "letter", as: "line", d: "M7.9 5.25c-1.61 0-2.75 1.14-2.75 2.75s1.14 2.75 2.75 2.75 2.75-1.14 2.75-2.75-1.14-2.75-2.75-2.75Z", stone: true },
]

/* The tail winds back and whips once round the letter, which ducks out of its way. */
const motion: IconMotion = {
  tail: turn(360, "8px 8px", { duration: 800 }),
  letter: pop(0.7),
}

function AtSignIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AtSignIcon }
