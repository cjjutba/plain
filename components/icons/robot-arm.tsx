import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arm", as: "line", d: "M4.25 11.5V8.55M5.47 6.05L8.03 4.05M10.44 4.1L13 6.25" },
  { part: "joints", as: "body", d: "M5.65 7a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", low: true, joined: true },
  { part: "joints", as: "body", d: "M10.65 3.1a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z", low: true, joined: true },
  { part: "claw", as: "line", d: "M11.75 9V7.5c0-.75.5-1.25 1.25-1.25s1.25.5 1.25 1.25V9", joined: true, stone: true },
  { part: "base", as: "body", d: "M2.5 11.5h3.75c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-3.75c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", low: true, joined: true },
]

/* It picks something up. */
const motion: IconMotion = {
  arm: swing(5, "4.25px 11.5px"),
  joints: swing(5, "4.25px 11.5px"),
  claw: swing(5, "4.25px 11.5px"),
  base: settle(0.1),
}

function RobotArmIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RobotArmIcon }
