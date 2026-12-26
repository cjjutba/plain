import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "envelope", as: "body", d: "M4.25 3h7.5c1.71 0 2.75 1.05 2.75 2.75v4.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-4.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "flap", as: "line", d: "M2.35 4.6l4.3 3.1c.85.6 1.85.6 2.7 0l4.3-3.1", lined: true, stone: true },
  { part: "flap", as: "body", d: "M4 3h8c1.15 0 1.6 1 .75 1.7L9.5 7.4c-.95.75-2.05.75-3 0L3.25 4.7C2.4 4 2.85 3 4 3Z", over: true, filled: true },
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
