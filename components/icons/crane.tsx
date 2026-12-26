import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mast", as: "line", d: "M4.5 14.5V1.75M2.5 14.5h4.5" },
  { part: "jib", as: "line", d: "M1.75 5h12.75M4.5 1.75L12.5 5", joined: true },
  { part: "rope", as: "line", d: "M11.5 5.25V8.5" },
  { part: "load", as: "body", d: "M10.15 8.75h2.7c.56 0 .9 .34 .9 .9v1.95c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.95c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
]

/* The load is lifted. */
const motion: IconMotion = {
  mast: settle(0.1),
  jib: settle(0.1),
  rope: stretchY(0.714, "11.5px 5px"),
  load: nudge(0, -1),
}

function CraneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CraneIcon }
