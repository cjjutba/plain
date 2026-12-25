import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M3 1.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "two", as: "body", d: "M11 1.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "three", as: "body", d: "M3 9.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "mark", as: "line", d: "M12 9.5v5M9.5 12h5", stone: true },
]

/* One more tile. */
const motion: IconMotion = {
  one: settle(0.2),
  two: settle(0.2),
  three: settle(0.2),
  mark: turn(90, "12px 12px"),
}

function GridPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GridPlusIcon }
