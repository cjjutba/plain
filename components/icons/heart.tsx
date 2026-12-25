import { Icon, beat, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "heart", as: "body", d: "M8 13.9c-3.7-1.8-6.25-4.3-6.25-7.4 0-2.3 1.5-3.9 3.5-3.9 1.2 0 2.1.5 2.75 1.5.65-1 1.55-1.5 2.75-1.5 2 0 3.5 1.6 3.5 3.9 0 3.1-2.55 5.6-6.25 7.4Z" },
  { part: "glint", as: "line", d: "M4.6 6.9c0-.9.35-1.45 1-1.6", cut: true, stone: true },
]

/* It beats twice, the second time softer. */
const motion: IconMotion = {
  heart: beat("8px 9px"),
  glint: beat("8px 9px"),
}

function HeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeartIcon }
