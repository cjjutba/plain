import { Icon, blink, stretch, swing, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "line", d: "M2.75 9.9C2 9.7 1.5 9.1 1.5 8.4s.5-1.3 1.25-1.5M13.25 9.9c.75-.2 1.25-.8 1.25-1.5s-.5-1.3-1.25-1.5" },
  { part: "head", as: "body", d: "M13.5 8.5a5.5 5.5 0 1 1 -11 0a5.5 5.5 0 1 1 11 0Z", low: true, joined: true },
  { part: "curl", as: "line", d: "M8 2.9c0-1.05.55-1.65 1.6-1.65", stone: true },
  { part: "eyes", as: "line", d: "M6 7.75h.1M9.9 7.75h.1", cut: true },
  { part: "mouth", as: "line", d: "M6.5 10.4c.85.8 2.15.8 3 0", cut: true },
]

/* The baby giggles. */
const giggling = swing(6)
const motion: IconMotion = {
  ears: giggling,
  head: giggling,
  curl: [giggling, twist(-14, "8px 2.9px")],
  eyes: [giggling, blink("8px 7.75px")],
  mouth: [giggling, stretch(1.25, "8px 10.5px")],
}

function BabyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BabyIcon }
