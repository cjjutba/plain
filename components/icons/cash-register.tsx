import { Icon, settle, stretchY, wave, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M3.9 1.5h4.2c.56 0 .9 .34 .9 .9v1.2c0 .56-.34 .9-.9 .9h-4.2c-.56 0-.9-.34-.9-.9v-1.2c0-.56 .34-.9 .9-.9Z", low: true, joined: true },
  { part: "pole", as: "line", d: "M6 4.5v2" },
  { part: "body", as: "body", d: "M4.1 6.5h7.8c.75 0 1.15.3 1.35 1l1.15 4.25H1.6L2.75 7.5c.2-.7.6-1 1.35-1Z", low: true, joined: true },
  { part: "keys", as: "line", d: "M5 9.1h.1M8 9.1h.1M11 9.1h.1", cut: true },
  { part: "drawer", as: "body", d: "M2.4 11.75h11.2c.56 0 .9 .34 .9 .9v.95c0 .56-.34 .9-.9 .9h-11.2c-.56 0-.9-.34-.9-.9v-.95c0-.56 .34-.9 .9-.9Z", joined: true, stone: true },
]

/* The drawer slides open. */
const motion: IconMotion = {
  screen: settle(0.3),
  pole: settle(0.2),
  body: settle(0.2),
  keys: wave(0.5),
  drawer: [settle(0.2), stretchY(1.22, "8px 11.75px")],
}

function CashRegisterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CashRegisterIcon }
