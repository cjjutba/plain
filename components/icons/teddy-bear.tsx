import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ears", as: "body", d: "M5.9 3.1a1.8 1.8 0 1 1 -3.6 0a1.8 1.8 0 1 1 3.6 0Z", low: true },
  { part: "ears", as: "body", d: "M13.7 3.1a1.8 1.8 0 1 1 -3.6 0a1.8 1.8 0 1 1 3.6 0Z", low: true },
  { part: "body", as: "body", d: "M4.5 9.25c-1.75.2-2.75 1-2.75 2.1 0 1.2 1.1 1.7 2.5 1.4.2 1.2 1.5 1.75 3.75 1.75s3.55-.55 3.75-1.75c1.4.3 2.5-.2 2.5-1.4 0-1.1-1-1.9-2.75-2.1Z", low: true },
  { part: "head", as: "body", d: "M6.95 2.5h2.1c1.98 0 3.2 1.22 3.2 3.2v.35c0 1.98-1.22 3.2-3.2 3.2h-2.1c-1.98 0-3.2-1.22-3.2-3.2v-.35c0-1.98 1.22-3.2 3.2-3.2Z", over: true, low: true },
  { part: "eyes", as: "line", d: "M6.25 5h.1M9.65 5h.1", cut: true },
  { part: "nose", as: "line", d: "M7.5 7h1", cut: true, stone: true },
]

/* It gives a hug. */
const motion: IconMotion = {
  ears: swing(5, "8px 9px"),
  body: settle(0.4),
  head: swing(5, "8px 9px"),
  eyes: swing(5, "8px 9px"),
  nose: swing(5, "8px 9px"),
}

function TeddyBearIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TeddyBearIcon }
