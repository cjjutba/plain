import { Icon, lean, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "flame", as: "body", d: "M8.2 1.75c.2-.45.7-.45 1.05-.1C11.9 4.2 13 6.6 13 9c0 3.35-2.1 5.5-5 5.5S3 12.4 3 9.4c0-1.75.65-3.2 1.75-4.45.35-.4.85-.25 1 .25.15.6.4 1.05.8 1.4C7.6 5.4 8.25 3.65 8.2 1.75Z", low: true },
  { part: "core", as: "body", d: "M8 8.75c1.25 1 1.9 2 1.9 3.1 0 1.6-.8 2.65-1.9 2.65s-1.9-1.05-1.9-2.65c0-1.1.65-2.1 1.9-3.1Z", cut: true, joined: true, stone: true },
]

/* The flame flickers. */
const motion: IconMotion = {
  flame: lean(-7, "8px 14.5px"),
  core: stretchY(1.18, "8px 14.5px", { delay: 60 }),
}

function FlameIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlameIcon }
