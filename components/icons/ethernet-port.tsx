import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plate", as: "body", d: "M4.5 1.5h7c1.86 0 3 1.14 3 3v7c0 1.86-1.14 3-3 3h-7c-1.86 0-3-1.14-3-3v-7c0-1.86 1.14-3 3-3Z", low: true },
  { part: "hole", as: "line", d: "M4 10.75V7.5c0-.3.2-.5.5-.5h1.25V5.25c0-.3.2-.5.5-.5h3.5c.3 0 .5.2.5.5V7h1.25c.3 0 .5.2.5.5v3.25c0 .3-.2.5-.5.5h-7c-.3 0-.5-.2-.5-.5Z", cut: true, joined: true },
  { part: "pins", as: "line", d: "M6.5 9.25v1.75M9.5 9.25v1.75", cut: true, stone: true },
]

/* The lights blink. */
const motion: IconMotion = {
  plate: settle(0.2),
  hole: settle(0.2),
  pins: stretchY(0.4, "8px 11px"),
}

function EthernetPortIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EthernetPortIcon }
