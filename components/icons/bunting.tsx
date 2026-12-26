import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rope", as: "line", d: "M1.25 3.25C5.5 5.6 10.5 5.6 14.75 3.25" },
  { part: "flags", as: "body", d: "M1.9 3.6l3.6 1.2-1 4.6c-.15.6-.6.65-.95.15Z", low: true, joined: true },
  { part: "flags", as: "body", d: "M14.1 3.6l-3.6 1.2 1 4.6c.15.6.6.65.95.15Z", low: true, joined: true },
  { part: "middle", as: "body", d: "M5.9 5h4.2L8.45 10.75c-.2.6-.7.6-.9 0Z", joined: true, stone: true },
]

/* The flags flutter. */
const motion: IconMotion = {
  flags: stretchY(0.88, "8px 4px"),
  middle: stretchY(0.88, "8px 5px"),
}

function BuntingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BuntingIcon }
