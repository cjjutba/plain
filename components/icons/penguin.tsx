import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "body", as: "body", d: "M8 1.5C10.5 1.5 11.75 3.1 11.75 5.5C11.75 7.5 13 8.7 13 11C13 13.3 11 14 8 14C5 14 3 13.3 3 11C3 8.7 4.25 7.5 4.25 5.5C4.25 3.1 5.5 1.5 8 1.5Z", low: true, joined: true },
  { part: "belly", as: "line", d: "M8 6.5C6 6.5 5.4 8 5.4 10c0 1.9.9 2.9 2.6 2.9s2.6-1 2.6-2.9c0-2-.6-3.5-2.6-3.5Z", cut: true, lined: true, joined: true },
  { part: "eyes", as: "line", d: "M6.6 4.25h.1M9.3 4.25h.1", cut: true },
  { part: "beak", as: "line", d: "M7.6 5.6h.8", cut: true, stone: true },
  { part: "feet", as: "line", d: "M5.25 14.5h1.5M9.25 14.5h1.5" },
]

/* It waddles. */
const motion: IconMotion = {
  body: swing(7, "8px 14.5px"),
  belly: swing(7, "8px 14.5px"),
  eyes: swing(7, "8px 14.5px"),
  beak: swing(7, "8px 14.5px"),
  feet: swing(7, "8px 14.5px"),
}

function PenguinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PenguinIcon }
