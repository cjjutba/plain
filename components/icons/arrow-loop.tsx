import { Icon, nudge, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M1.5 12.5H8c2.6 0 4.25-2.1 4.25-4.75C12.25 5.15 10.6 3.5 8.5 3.5S4.75 5 4.75 7.25c0 3 2.25 5.25 5.5 5.25h3.5" },
  { part: "head", as: "line", d: "M12.1 10.1L14.05 12.05Q14.66 12.5 14.05 12.95L12.1 14.9", joined: true, stone: true },
]

/* It darts out of the loop, and the line whips after its head. */
const darting = nudge(1, 0)
const motion: IconMotion = {
  mark: [darting, twist(-4, "13.9px 12.5px", { delay: 50 })],
  head: darting,
}

function ArrowLoopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowLoopIcon }
