import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tag", as: "body", d: "M8.6 1.5H12c1.65 0 2.5.85 2.5 2.5v3.4c0 .75-.25 1.35-.75 1.9l-4.4 4.4c-1.15 1.15-2.65 1.15-3.8 0L2.3 10.45c-1.15-1.15-1.15-2.65 0-3.8l4.4-4.4c.55-.5 1.15-.75 1.9-.75Z" },
  { part: "hole", as: "body", d: "M12 5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
]

/* It swings on its string and dies down. */
const motion: IconMotion = {
  tag: swing(13, "10.7px 5.3px"),
  hole: swing(13, "11px 5px"),
}

function TagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TagIcon }
