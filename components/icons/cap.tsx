import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "dot", d: "M7.55 2.4a.8 .8 0 1 1 -1.6 0a.8 .8 0 1 1 1.6 0Z" },
  { part: "cap", as: "body", d: "M6.75 3.25c3.3 0 5.25 2.35 5.25 6.25H1.5c0-3.9 1.95-6.25 5.25-6.25Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M6.75 3.5c-1.6 1.45-2.25 3.3-2.25 5.75", cut: true },
  { part: "peak", as: "body", d: "M1.5 9.5h10.25c1.75 0 2.75.9 2.75 2.1 0 .6-.4.8-1 .6C11.75 11.7 9.9 11.5 8 11.5H3c-1 0-1.5-.5-1.5-1.5Z", joined: true, stone: true },
]

/* It is tipped. */
const motion: IconMotion = {
  button: swing(-9, "2px 11px"),
  cap: swing(-9, "2px 11px"),
  seam: swing(-9, "2px 11px"),
  peak: swing(-9, "2px 11px"),
}

function CapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CapIcon }
