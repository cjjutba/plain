import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M4.5 1.5v13M11.5 1.5v13M1.5 4.5h13M1.5 11.5h13" },
  { part: "mark", as: "body", d: "M5 4.5h6c.31 0 .5 .19 .5 .5v6c0 .31-.19 .5-.5 .5h-6c-.31 0-.5-.19-.5-.5v-6c0-.31 .19-.5 .5-.5Z", joined: true, stone: true },
]

/* The frame is drawn. */
const motion: IconMotion = {
  lines: pop(0.94),
  mark: pop(0.94),
}

function ArtboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArtboardIcon }
