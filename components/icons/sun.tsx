import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sun", as: "body", d: "M8 4.9c-1.81 0-3.1 1.29-3.1 3.1s1.29 3.1 3.1 3.1 3.1-1.29 3.1-3.1-1.29-3.1-3.1-3.1Z", stone: true },
  { part: "rays", as: "line", d: "M8 1.4v1M8 13.6v1M1.4 8h1M13.6 8h1M3.35 3.35l.7.7M11.95 11.95l.7.7M3.35 12.65l.7-.7M11.95 4.05l.7-.7" },
]

/* The rays turn on by two, run a little past and rock into place while the middle glows. */
const motion: IconMotion = {
  rays: turn(90, "8px 8px", { duration: 700 }),
  sun: pop(0.75),
}

function SunIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SunIcon }
