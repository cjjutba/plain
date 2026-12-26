import { Icon, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rod", as: "line", d: "M1.75 14.25L10.75 1.75" },
  { part: "reel", as: "dot", d: "M6.6 11.25a1.2 1.2 0 1 1 -2.4 0a1.2 1.2 0 1 1 2.4 0Z" },
  { part: "hook", as: "line", d: "M10.75 1.75c2.25.5 3.25 1.9 3.25 4.25v4.25a1.75 1.75 0 0 1-3.5 0V9", joined: true, stone: true },
]

/* A fish bites. */
const bending = swing(5, "2px 14px")
const motion: IconMotion = {
  rod: bending,
  reel: bending,
  hook: [bending, trail(bending, 9, "10.75px 1.75px")],
}

function FishingRodIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FishingRodIcon }
