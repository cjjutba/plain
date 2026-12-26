import { Icon, act, hold, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "picture", as: "line", d: "M1.64 11.11L4.75 8.1c.55-.5 1.25-.5 1.8 0L9 10.5l.9-.85c.55-.5 1.25-.5 1.8 0l2.44 2.3", lined: true },
  { part: "picture", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "sun", as: "body", d: "M12 5.5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", cut: true, stone: true },
  { part: "picture", as: "body", d: "M1.5 11.25l3.25-3.15c.55-.5 1.25-.5 1.8 0L9 10.5l.9-.85c.55-.5 1.25-.5 1.8 0l2.65 2.5c-.4.9-1.25 1.35-2.6 1.35h-7.5c-1.6 0-2.5-.7-2.75-2.1Z", over: true, filled: true },
]

/* The sun leans back, climbs over the hill in an arc, stays there for a moment and rolls home. The picture breathes with it. */
const breath = act({ scaleX: 0.03, scaleY: 0.03 })
const motion: IconMotion = {
  picture: breath,
  sun: [breath, hold({ x: -3.4 }), act({ y: -0.6 }, "11px 5.5px", { delay: 60 }), act({ scaleX: 0.12, scaleY: 0.12 }, "11px 5.5px", { delay: 120 })],
}

function ImageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ImageIcon }
