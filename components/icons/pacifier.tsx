import { Icon, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "teat", as: "body", d: "M8 1.25C9.75 1.25 10.75 2.1 10.75 3.4C10.75 4.6 9.75 5 9.75 6.5L8 6.5L6.25 6.5C6.25 5 5.25 4.6 5.25 3.4C5.25 2.1 6.25 1.25 8 1.25Z", low: true },
  { part: "shield", as: "body", d: "M3.5 6.5h9c.93 0 1.5 .57 1.5 1.5v0c0 .93-.57 1.5-1.5 1.5h-9c-.93 0-1.5-.57-1.5-1.5v0c0-.93 .57-1.5 1.5-1.5Z", joined: true, stone: true },
  { part: "ring", as: "body", d: "M10.4 11.9a2.4 2.4 0 1 1 -4.8 0a2.4 2.4 0 1 1 4.8 0Z" },
]

/* It wiggles. */
const wiggling = swing(9)
const motion: IconMotion = {
  teat: wiggling,
  shield: wiggling,
  ring: [wiggling, trail(wiggling, 14, "8px 9.5px")],
}

function PacifierIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PacifierIcon }
