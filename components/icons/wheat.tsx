import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stalk", as: "line", d: "M10.58 5.62l-7.56 7.56" },
  { part: "grains", as: "body", d: "M5.38 10.82c1.01-1.14 1.01-2.49-.1-3.59c-1.07 1.07-1.01 2.49 .1 3.59Z", joined: true },
  { part: "grains", as: "body", d: "M5.38 10.82c1.14-1.01 2.49-1.01 3.59 .1c-1.07 1.07-2.49 1.01-3.59-.1Z", joined: true },
  { part: "grains", as: "body", d: "M7.9 8.3c1.01-1.14 1.01-2.49-.1-3.59c-1.07 1.07-1.01 2.49 .1 3.59Z", joined: true },
  { part: "grains", as: "body", d: "M7.9 8.3c1.14-1.01 2.49-1.01 3.59 .1c-1.07 1.07-2.49 1.01-3.59-.1Z", joined: true },
  { part: "top", as: "body", d: "M10.58 5.62C10.42 3.9 11.76 2.56 13.61 2.59c.03 1.85-1.31 3.19-3.02 3.02Z", joined: true, stone: true },
]

/* It sways in the wind. */
const motion: IconMotion = {
  stalk: swing(7, "2.5px 13.5px"),
  grains: swing(7, "2.5px 13.5px"),
  top: swing(7, "2.5px 13.5px", { delay: 30 }),
}

function WheatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WheatIcon }
