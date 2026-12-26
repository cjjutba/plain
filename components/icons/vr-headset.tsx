import { Icon, drift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strap", as: "line", d: "M4.5 4.5c.75-1.35 1.9-2 3.5-2s2.75.65 3.5 2", low: true },
  { part: "set", as: "body", d: "M4 4.5h8c1.65 0 2.5.85 2.5 2.5v3.25c0 1.65-.85 2.5-2.25 2.5-.9 0-1.55-.35-2.1-1.1l-.75-1c-.35-.5-.8-.75-1.4-.75s-1.05.25-1.4.75l-.75 1c-.55.75-1.2 1.1-2.1 1.1-1.4 0-2.25-.85-2.25-2.5V7C1.5 5.35 2.35 4.5 4 4.5Z", joined: true },
  { part: "light", as: "line", d: "M4.75 7.5h3", cut: true, stone: true },
]

/* It is put on, and looks around. */
const motion: IconMotion = {
  strap: drift(0.5),
  set: drift(0.7),
  light: drift(1.6),
}

function VrHeadsetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VrHeadsetIcon }
