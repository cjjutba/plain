import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3 1.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "two", as: "body", d: "M11 1.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "three", as: "body", d: "M11 9.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "four", as: "body", d: "M3 9.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", low: true },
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
