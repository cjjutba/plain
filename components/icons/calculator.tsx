import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "screen", as: "body", d: "M5.75 4h4.5c.47 0 .75 .29 .75 .75v.75c0 .47-.29 .75-.75 .75h-4.5c-.46 0-.75-.29-.75-.75v-.75c0-.46 .29-.75 .75-.75Z", cut: true, stone: true },
  { part: "one", as: "dot", d: "M6.05 9.1a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "two", as: "dot", d: "M8.7 9.1a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "three", as: "dot", d: "M11.35 9.1a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "two", as: "dot", d: "M6.05 11.75a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "three", as: "dot", d: "M8.7 11.75a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
  { part: "one", as: "dot", d: "M11.35 11.75a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
]

/* The keys are pressed one after the other. */
const motion: IconMotion = {
  case: settle(0.4, { delay: 120 }),
  screen: stretch(0.85, "5px 5px", { delay: 210 }),
  one: settle(0.6),
  two: settle(0.6, { delay: 70 }),
  three: settle(0.6, { delay: 140 }),
}

function CalculatorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalculatorIcon }
