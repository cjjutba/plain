import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3.7 1.9h1.4c1.08 0 1.8 .72 1.8 1.8v1.2c0 1.26-.74 2-2 2h-1c-1.26 0-2-.74-2-2v-1.2c0-1.08 .72-1.8 1.8-1.8Z" },
  { part: "two", as: "body", d: "M10.9 1.9h1.4c1.08 0 1.8 .72 1.8 1.8v1.2c0 1.26-.74 2-2 2h-1c-1.26 0-2-.74-2-2v-1.2c0-1.08 .72-1.8 1.8-1.8Z" },
  { part: "three", as: "body", d: "M11.6 9.1c-1.46 0-2.5 1.04-2.5 2.5s1.04 2.5 2.5 2.5 2.5-1.04 2.5-2.5-1.04-2.5-2.5-2.5Z", stone: true },
  { part: "four", as: "body", d: "M3.7 9.1h1.4c1.08 0 1.8 .72 1.8 1.8v1.2c0 1.26-.74 2-2 2h-1c-1.26 0-2-.74-2-2v-1.2c0-1.08 .72-1.8 1.8-1.8Z" },
]

/* The tiles pop one after the other, round the clock. */
const motion: IconMotion = {
  one: pop(0.75, "4.4px 4.4px"),
  two: pop(0.75, "11.6px 4.4px", { delay: 60 }),
  three: pop(0.75, "11.6px 11.6px", { delay: 120 }),
  four: pop(0.75, "4.4px 11.6px", { delay: 180 }),
}

function GridIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GridIcon }
