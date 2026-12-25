import { Icon, beat, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "heart", as: "body", d: "M8 4.25C8.6 3 9.75 2.25 11 2.25C13 2.25 14.5 3.85 14.5 6C14.5 9 12.2 11.5 8.9 13.6C8.6 13.8 8.3 13.9 8 13.9C7.7 13.9 7.4 13.8 7.1 13.6C3.8 11.5 1.5 9 1.5 6C1.5 3.85 3 2.25 5 2.25C6.25 2.25 7.4 3 8 4.25Z" },
  { part: "glint", as: "line", d: "M4.25 6.1c0-1 .6-1.75 1.5-1.8", cut: true, stone: true },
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
