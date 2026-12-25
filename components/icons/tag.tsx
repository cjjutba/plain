import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tag", as: "body", d: "M7.7 2h3.9C13.2 2 14 2.8 14 4.4v3.9c0 .85-.3 1.55-.9 2.15l-2.6 2.6c-1.45 1.45-3.4 1.45-4.85 0l-2.7-2.7c-1.45-1.45-1.45-3.4 0-4.85l2.6-2.6C6.15 2.3 6.85 2 7.7 2Z" },
  { part: "hole", as: "dot", d: "M9.32 5.3a1.38 1.38 0 1 0 2.76 0a1.38 1.38 0 1 0 -2.76 0Z", cut: true, stone: true },
]

/* It swings on its string and dies down. */
const motion: IconMotion = {
  tag: swing(13, "10.7px 5.3px"),
}

function TagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TagIcon }
