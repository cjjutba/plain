import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M7 9.25a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0ZM7 6.5V12" },
  { part: "two", as: "line", d: "M14.5 9.25a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0ZM9 3v9", stone: true },
]

/* The letters sit down. */
const motion: IconMotion = {
  one: hop(0.7, "4.25px 12px"),
  two: hop(0.7, "11.75px 12px", { delay: 70 }),
}

function LowercaseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LowercaseIcon }
