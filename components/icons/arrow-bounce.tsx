import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M1.5 7.5C2.25 4.75 5 4.75 5.75 9.5 6.75 3 12 2 13.4 9.75" },
  { part: "head", as: "line", d: "M10.6 8.9l2.9 1.75 1.5-3", joined: true, stone: true },
  { part: "floor", as: "line", d: "M1.5 13.5h13" },
]

/* It bounces on. */
const motion: IconMotion = {
  mark: hop(1, "8px 12px"),
  head: hop(1, "8px 12px"),
  floor: settle(0.1),
}

function ArrowBounceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowBounceIcon }
