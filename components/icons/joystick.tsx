import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M10.25 3.75a2.25 2.25 0 1 1 -4.5 0a2.25 2.25 0 1 1 4.5 0Z", joined: true, stone: true },
  { part: "stick", as: "line", d: "M8 6.25v3.25" },
  { part: "base", as: "body", d: "M4 9.5h8c1.24 0 2 .76 2 2v1c0 1.24-.76 2-2 2h-8c-1.24 0-2-.76-2-2v-1c0-1.24 .76-2 2-2Z", low: true, joined: true },
  { part: "button", as: "line", d: "M10.75 12h.75", cut: true },
]

/* The stick is pushed over. */
const motion: IconMotion = {
  ball: swing(16, "8px 10px"),
  stick: swing(16, "8px 10px"),
  base: settle(0.2),
  button: settle(0.5, { delay: 80 }),
}

function JoystickIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { JoystickIcon }
