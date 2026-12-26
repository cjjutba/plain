import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "slot", as: "line", d: "M1.5 9h2.6c.5 0 .9.2 1.15.65l.2.35c.55 1 1.4 1.5 2.55 1.5s2-.5 2.55-1.5l.2-.35c.25-.45.65-.65 1.15-.65h2.6", lined: true, stone: true },
  { part: "slot", as: "body", d: "M1.5 9h2.6c.5 0 .9.2 1.15.65l.2.35c.55 1 1.4 1.5 2.55 1.5s2-.5 2.55-1.5l.2-.35c.25-.45.65-.65 1.15-.65h2.6v1.75c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75Z", over: true, filled: true },
]

/* Something lands in the tray: it dips under the weight and springs back. */
const motion: IconMotion = {
  tray: settle(0.6),
  slot: nudge(0, 1.1, { delay: 40 }),
}

function InboxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { InboxIcon }
