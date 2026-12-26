import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "machine", as: "body", d: "M3.5 2.5h5.5c1.24 0 2 .76 2 2v7c0 1.24-.76 2-2 2h-5.5c-1.24 0-2-.76-2-2v-7c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "reels", as: "line", d: "M1.75 5.5h9M1.75 10.5h9M4.67 5.75v4.5M7.83 5.75v4.5", cut: true },
  { part: "lever", as: "line", d: "M11 9h1.75c.65 0 1-.35 1-1V5.15" },
  { part: "knob", as: "body", d: "M14.9 4a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", joined: true, stone: true },
]

/* The lever is pulled. */
const motion: IconMotion = {
  machine: settle(0.3, { delay: 210 }),
  reels: settle(0.3, { delay: 210 }),
  lever: stretchY(0.7, "13px 9px"),
  knob: nudge(0, 1.15),
}

function SlotMachineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SlotMachineIcon }
