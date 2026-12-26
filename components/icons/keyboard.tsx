import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M4 3.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "one", as: "dot", d: "M5.15 6.5a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", cut: true },
  { part: "two", as: "dot", d: "M7.5 6.5a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", cut: true },
  { part: "three", as: "dot", d: "M9.85 6.5a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", cut: true },
  { part: "two", as: "dot", d: "M12.15 6.5a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", cut: true },
  { part: "space", as: "line", d: "M5.5 9.75h5", cut: true, stone: true },
]

/* The keys are typed one after the other. */
const motion: IconMotion = {
  case: settle(0.3, { delay: 210 }),
  one: settle(0.7),
  two: settle(0.7, { delay: 60 }),
  three: settle(0.7, { delay: 120 }),
  space: settle(0.7, { delay: 230 }),
}

function KeyboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KeyboardIcon }
