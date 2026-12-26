import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stone", as: "body", d: "M8 1.25L9.75 3.5L10.75 11.75L8 11.75L5.25 11.75L6.25 3.5L8 1.25Z", low: true, joined: true },
  { part: "line", as: "line", d: "M6.4 3.75h3.2", cut: true },
  { part: "base", as: "body", d: "M4.3 11.75h7.4c.5 0 .8 .3 .8 .8v1.15c0 .5-.3 .8-.8 .8h-7.4c-.5 0-.8-.3-.8-.8v-1.15c0-.5 .3-.8 .8-.8Z", joined: true, stone: true },
]

/* It stands tall. */
const motion: IconMotion = {
  stone: stretchY(0.85, "8px 11.75px"),
  line: stretchY(0.85, "8px 11.75px"),
  base: settle(0.2),
}

function ObeliskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ObeliskIcon }
