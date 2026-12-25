import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M4.5 2.5h1c.62 0 1 .38 1 1v9c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-9c0-.62 .38-1 1-1Z" },
  { part: "right", as: "body", d: "M10.5 2.5h1c.62 0 1 .38 1 1v9c0 .62-.38 1-1 1h-1c-.62 0-1-.38-1-1v-9c0-.62 .38-1 1-1Z", stone: true },
]

/* The bars press down in turn and spring back up. */
const motion: IconMotion = {
  left: stretchY(0.8, "4.6px 13.75px"),
  right: stretchY(0.8, "11.4px 13.75px", { delay: 70 }),
}

function PauseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PauseIcon }
