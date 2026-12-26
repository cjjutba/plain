import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "camera", as: "body", d: "M4.53 2.42l7.28 1.81c.9 .22 1.32 .92 1.09 1.82l-.54 2.18c-.22 .9-.92 1.32-1.82 1.09l-7.28-1.81c-.9-.22-1.32-.92-1.09-1.82l.54-2.18c.22-.9 .92-1.32 1.82-1.09Z", low: true, joined: true },
  { part: "lens", as: "line", d: "M10.6 8.4l.35-1.4", cut: true, stone: true },
  { part: "arm", as: "line", d: "M5.5 8.1L4.4 11.25H1.5M1.5 9v4.5" },
]

/* It looks around. */
const motion: IconMotion = {
  camera: swing(8, "5.4px 8px"),
  lens: swing(8, "5.4px 8px"),
  arm: settle(0.1),
}

function CctvIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CctvIcon }
