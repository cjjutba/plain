import { Icon, jiggle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "face", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "eyes", as: "line", d: "M5.75 6v.9M10.25 6v.9", cut: true },
  { part: "mouth", as: "line", d: "M5 9.5h6", cut: true, joined: true },
  { part: "tongue", as: "line", d: "M7.5 9.75v1.1a1.25 1.25 0 0 0 2.5 0v-1.1", cut: true, stone: true },
]

/* It sticks out its tongue. */
const motion: IconMotion = {
  face: jiggle(6),
  eyes: jiggle(6),
  mouth: jiggle(6),
  tongue: stretchY(0.4, "8.75px 9.5px"),
}

function TongueOutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TongueOutIcon }
