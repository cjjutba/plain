import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hook", as: "line", d: "M8 2.8V1.25" },
  { part: "ball", as: "body", d: "M12.9 9.6a4.9 4.9 0 1 1 -9.8 0a4.9 4.9 0 1 1 9.8 0Z", low: true, joined: true },
  { part: "pattern", as: "line", d: "M3.4 9l1.5 1.35L6.45 9 8 10.35 9.55 9l1.55 1.35L12.6 9", cut: true },
  { part: "cap", as: "body", d: "M6.85 2.75h2.3c.37 0 .6 .23 .6 .6v.8c0 .37-.23 .6-.6 .6h-2.3c-.37 0-.6-.23-.6-.6v-.8c0-.37 .23-.6 .6-.6Z", joined: true, stone: true },
]

/* It swings on the branch. */
const motion: IconMotion = {
  hook: swing(9, "8px 1.25px"),
  cap: swing(9, "8px 1.25px"),
  ball: swing(9, "8px 1.25px"),
  pattern: swing(9, "8px 1.25px"),
}

function OrnamentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OrnamentIcon }
