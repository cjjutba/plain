import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M5 11.5a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", low: true },
  { part: "two", as: "body", d: "M8 10.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", over: true, low: true },
  { part: "three", as: "body", d: "M10.9 11.4a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", over: true, low: true },
  { part: "feelers", as: "line", d: "M11 5.6L10.25 3.5M13.2 5.6l.9-2" },
  { part: "head", as: "body", d: "M14.75 8.25a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", over: true, stone: true },
  { part: "eyes", as: "line", d: "M11.1 8v.1M13 8v.1", cut: true },
]

/* It inches along. */
const motion: IconMotion = {
  one: nudge(0.8, 0),
  two: nudge(0, -0.9, { delay: 60 }),
  three: nudge(0, -0.6, { delay: 120 }),
  feelers: nudge(0.5, -0.3, { delay: 160 }),
  head: nudge(0.5, -0.3, { delay: 160 }),
  eyes: nudge(0.5, -0.3, { delay: 160 }),
}

function CaterpillarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CaterpillarIcon }
