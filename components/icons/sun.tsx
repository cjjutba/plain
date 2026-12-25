import { Icon, pop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sun", as: "body", d: "M11 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z" },
  { part: "rays", as: "line", d: "M8 1.25V2.5M8 13.5v1.25M1.25 8H2.5M13.5 8h1.25M3.25 3.25l.85.85M11.9 11.9l.85.85M3.25 12.75l.85-.85M11.9 4.1l.85-.85", low: true, stone: true },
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
