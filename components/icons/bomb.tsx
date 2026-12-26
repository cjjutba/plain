import { Icon, jiggle, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bomb", as: "body", d: "M12 9.25a5.25 5.25 0 1 1 -10.5 0a5.25 5.25 0 1 1 10.5 0Z", low: true, joined: true },
  { part: "shine", as: "line", d: "M4.25 9.25c0-1.4 1-2.5 2.5-2.5", cut: true },
  { part: "fuse", as: "line", d: "M10.5 5.5l1.1-1.1c.6-.6 1.2-.6 1.9 0" },
  { part: "spark", as: "line", d: "M13.75 1.25v.85M15 4.4h-.1M11.6 1.75l.4.5", stone: true },
]

/* The fuse burns down. */
const motion: IconMotion = {
  bomb: jiggle(4, "6.75px 14.5px"),
  shine: jiggle(4, "6.75px 14.5px"),
  fuse: settle(0.2),
  spark: pop(1.3, "13.5px 4px"),
}

function BombIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BombIcon }
