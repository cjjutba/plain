import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "small", as: "body", d: "M6 4v4.75H2.9C3.05 6.6 4.2 4.9 6 4Z", low: true },
  { part: "sail", as: "body", d: "M8 1.5c3.2 1.3 5.1 3.9 5.1 7.25H8Z", stone: true },
  { part: "hull", as: "body", d: "M1.9 11h12.2c.35 0 .5.2.4.55-.55 1.9-1.95 2.95-4.25 2.95h-4.5c-2.3 0-3.7-1.05-4.25-2.95-.1-.35.05-.55.4-.55Z", low: true },
]

/* It rocks on the waves. */
const motion: IconMotion = {
  small: swing(8, "8px 14.5px"),
  sail: swing(8, "8px 14.5px"),
  hull: swing(8, "8px 14.5px"),
}

function SailboatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SailboatIcon }
