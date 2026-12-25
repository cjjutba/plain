import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "knot", as: "line", d: "M5.9 5.9h4.2v4.2H5.9Z" },
  { part: "knot", as: "line", d: "M5.9 5.9H4.1c-1.4 0-2.25-.8-2.25-2.05S2.7 1.85 3.9 1.85s2 .85 2 2.25ZM10.1 5.9h1.8c1.4 0 2.25-.8 2.25-2.05s-.85-2-2.05-2-2 .85-2 2.25ZM5.9 10.1H4.1c-1.4 0-2.25.8-2.25 2.05s.85 2 2.05 2 2-.85 2-2.25Z" },
  { part: "knot", as: "line", d: "M10.1 10.1h1.8c1.4 0 2.25.8 2.25 2.05s-.85 2-2.05 2-2-.85-2-2.25Z", stone: true },
]

/* The four loops turn once round, go a little too far and settle. */
const motion: IconMotion = {
  knot: turn(360, "8px 8px", { duration: 850 }),
}

function CommandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CommandIcon }
