import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M2.55 6.4l3.75-3.75c.48-.48 1.07-.48 1.56 0l1.63 1.63c.48 .48 .48 1.07 0 1.56l-3.75 3.75c-.48 .48-1.07 .48-1.56 0l-1.63-1.63c-.48-.48-.48-1.07 0-1.56Z", joined: true, stone: true },
  { part: "bands", as: "line", d: "M3.36 5.94l2.83 2.83M5.84 3.46l2.83 2.83", cut: true },
  { part: "handle", as: "line", d: "M8.9 8.1l5.6 5.6" },
  { part: "block", as: "line", d: "M1.5 14.25H8" },
]

/* It comes down once. */
const motion: IconMotion = {
  head: swing(-13, "14px 14px"),
  bands: swing(-13, "14px 14px"),
  handle: swing(-13, "14px 14px"),
  block: settle(0.4, { delay: 210 }),
}

function GavelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GavelIcon }
