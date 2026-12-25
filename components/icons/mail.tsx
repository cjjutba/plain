import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "envelope", as: "body", d: "M4.75 3h6.5c1.8 0 3 1.2 3 3v2.5c0 2.99-1.76 4.75-4.75 4.75h-3c-2.99 0-4.75-1.76-4.75-4.75v-2.5c0-1.8 1.2-3 3-3Z" },
  { part: "flap", as: "line", d: "M4.75 6.25c1.9 2.3 4.6 2.3 6.5 0", cut: true, stone: true },
]

/* The envelope hops and its flap lifts and snaps shut. */
const motion: IconMotion = {
  envelope: hop(1.2, "8px 13.25px"),
  flap: hop(1.9, "8px 13.25px"),
}

function MailIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailIcon }
